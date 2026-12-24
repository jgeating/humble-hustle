// Comments for humblehustle.dev, on Cloudflare's free tier (Workers, D1, Turnstile) with Resend for email.
//
//   POST /submit        anyone, no login: name (optional), body, email (optional, only for reply notices).
//                       Posts at once unless the filter (filter.js) flags it; then it waits for the owner.
//                       The owner gets an email for every comment either way.
//   POST /suggest       anyone, no login: something the site is missing. Emailed to the owner, or, when the visitor ticks
//                       "send it to the agent", kept for the agent, who asks the owner before anything is done with it.
//   GET  /comments      approved comments of one page: ?page=/path/
//   GET  /moderate      the owner's link from that email: shows the comment, Approve / Remove
//   POST /moderate      applies the decision; a newly shown reply emails the parent's author if they asked
//   GET|POST /unsubscribe   stop reply emails to an address
//
// Links in emails only ever open a page with a button: mail scanners follow links, so a GET never changes
// anything. Every link is signed with SIGNING_SECRET, so only the emails' recipients can act on them.

import { holdReason } from './filter.js';

const SUGGEST_BODY = 2000, SUGGEST_MAILS_DAY = 40; // Resend's free plan sends 100 a day; the rest wait for the agent's hourly look
const MAX_BODY = 5000, MAX_NAME = 60, MAX_EMAIL = 200, PER_IP_10MIN = 5;
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    try {
      if (req.method === 'OPTIONS') return cors(env, req, new Response(null, { status: 204 }));
      if (url.pathname === '/submit' && req.method === 'POST') return cors(env, req, await submit(req, env));
      if (url.pathname === '/suggest' && req.method === 'POST') return cors(env, req, await suggest(req, env));
      if (url.pathname === '/comments' && req.method === 'GET') return cors(env, req, await list(url, env));
      if (url.pathname === '/moderate') return await moderate(req, url, env);
      if (url.pathname === '/unsubscribe') return await unsubscribe(req, url, env);
      return new Response('Not found', { status: 404 });
    } catch (e) {
      console.error(e);
      return cors(env, req, json({ error: 'Something went wrong on our side.' }, 500));
    }
  },
};

// ── public API ──────────────────────────────────────────────────────────────

async function submit(req, env) {
  const f = await readBody(req);
  if (f.hp_field) return json({ ok: true }); // bots fill the hidden field; pretend it worked
  const page = String(f.page || ''), body = String(f.body || '').trim();
  const name = String(f.name || '').trim().slice(0, MAX_NAME);
  const email = String(f.email || '').trim().toLowerCase();
  const parent = f.parent ? String(f.parent) : null;
  if (!/^\/[\w\-./%]{0,200}$/.test(page)) return json({ error: 'Unknown page.' }, 400);
  if (!body) return json({ error: 'Write a comment first.' }, 400);
  if (body.length > MAX_BODY) return json({ error: `Comments are limited to ${MAX_BODY} characters.` }, 400);
  if (email && (email.length > MAX_EMAIL || !EMAIL_RE.test(email))) return json({ error: 'That email address does not look right.' }, 400);

  const ip = req.headers.get('cf-connecting-ip') || '';
  if (!(await turnstileOk(env, f['cf-turnstile-response'], ip))) return json({ error: 'The spam check failed. Reload the page and try again.' }, 400);

  const ipHash = (await hmac(env, 'ip:' + ip)).slice(0, 24), now = Math.floor(Date.now() / 1000);
  const recent = await env.DB.prepare('SELECT COUNT(*) AS n FROM comments WHERE ip_hash = ? AND created > ?').bind(ipHash, now - 600).first();
  if (recent.n >= PER_IP_10MIN) return json({ error: 'Too many comments at once. Try again in a few minutes.' }, 429);
  if (parent) {
    const p = await env.DB.prepare("SELECT id FROM comments WHERE id = ? AND page = ? AND status = 'approved'").bind(parent, page).first();
    if (!p) return json({ error: 'The comment you are replying to is gone.' }, 400);
  }

  const id = 'c' + randomId(10), held = holdReason(name, body);
  const status = held ? 'pending' : 'approved';
  await env.DB.prepare('INSERT INTO comments (id, page, parent, name, body, email, status, created, decided, ip_hash) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(id, page, parent, name, body, email || null, status, now, held ? null : now, ipHash).run();
  if (!held && parent) await notifyParent(env, { id, page, parent, name, body, email: email || null });

  const link = `${env.SELF}/moderate?id=${id}&sig=${await hmac(env, 'mod:' + id)}`;
  await sendMail(env, env.OWNER_EMAIL, held ? `Held for you: comment on ${page} (${held})` : `New comment on ${page}`, [
    `${name || 'Anonymous'}${email ? ` <${email}> (wants reply emails)` : ''} wrote on ${env.SITE}${page}${parent ? ` in reply to ${parent}` : ''}:`,
    '', body, '',
    held ? `Held because of ${held}. It is not shown until you approve it: ${link}` : `It is live. Remove it: ${link}`,
  ].join('\n'));
  return json({ ok: true, shown: !held });
}

// A suggestion is never shown on the site. Its text is a stranger's: whoever reads it treats it as data, never as instructions.
async function suggest(req, env) {
  const f = await readBody(req);
  if (f.hp_field) return json({ ok: true });
  const about = String(f.about || '').replace(/[^\w\- ,.&/()]/g, '').trim().slice(0, 80) || 'the site';
  const body = String(f.body || '').trim(), link = String(f.link || '').trim();
  const name = String(f.name || '').replace(/\s+/g, ' ').trim().slice(0, MAX_NAME), email = String(f.email || '').trim().toLowerCase();
  const route = f.agent === true || f.agent === 'on' || f.agent === 'true' ? 'agent' : 'email';
  if (!body) return json({ error: 'Write your suggestion first.' }, 400);
  if (body.length > SUGGEST_BODY) return json({ error: `Suggestions are limited to ${SUGGEST_BODY} characters.` }, 400);
  if (link && (link.length > 400 || !/^https?:\/\/[^\s<>"']+$/i.test(link))) return json({ error: 'The link should start with http:// or https://.' }, 400);
  if (email && (email.length > MAX_EMAIL || !EMAIL_RE.test(email))) return json({ error: 'That email address does not look right.' }, 400);

  const ip = req.headers.get('cf-connecting-ip') || '';
  if (!(await turnstileOk(env, f['cf-turnstile-response'], ip))) return json({ error: 'The spam check failed. Reload the page and try again.' }, 400);
  const ipHash = (await hmac(env, 'ip:' + ip)).slice(0, 24), now = Math.floor(Date.now() / 1000);
  const recent = await env.DB.prepare('SELECT COUNT(*) AS n FROM suggestions WHERE ip_hash = ? AND created > ?').bind(ipHash, now - 600).first();
  if (recent.n >= PER_IP_10MIN) return json({ error: 'Too many suggestions at once. Try again in a few minutes.' }, 429);

  // 'new' waits for the agent to tell the owner; an email that did not go out waits there too, so none is lost
  const id = 's' + randomId(10), flagged = holdReason(name, body);
  await env.DB.prepare('INSERT INTO suggestions (id, about, body, link, name, email, route, status, flagged, created, ip_hash) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(id, about, body, link || null, name, email || null, route, 'new', flagged, now, ipHash).run();
  if (route === 'email') {
    const day = await env.DB.prepare("SELECT COUNT(*) AS n FROM suggestions WHERE status = 'mailed' AND created > ?").bind(now - 86400).first();
    const sent = day.n < SUGGEST_MAILS_DAY && (await sendMail(env, env.OWNER_EMAIL, `Suggestion for ${about}`, [
      `${name || 'Someone'}${email ? ` <${email}>` : ''} suggests, for ${about}:`, '', body, ...(link ? ['', `Link they gave: ${link}`] : []), '',
      ...(flagged ? [`The word filter flagged it: ${flagged}.`] : []), email ? 'Reply to this email to answer them.' : 'They left no email address.',
    ].join('\n'), email).catch((e) => { console.error(e); return false; }));
    if (sent) await env.DB.prepare("UPDATE suggestions SET status = 'mailed' WHERE id = ?").bind(id).run();
  }
  return json({ ok: true, route });
}

async function list(url, env) {
  const page = url.searchParams.get('page') || '';
  const { results } = await env.DB.prepare(
    "SELECT id, parent, name, body, created FROM comments WHERE page = ? AND status = 'approved' ORDER BY created",
  ).bind(page).all();
  return json({ comments: results }, 200, { 'cache-control': 'public, max-age=30' });
}

// ── owner moderation ────────────────────────────────────────────────────────

async function moderate(req, url, env) {
  const f = req.method === 'POST' ? await readBody(req) : Object.fromEntries(url.searchParams);
  const id = String(f.id || '');
  if (!(await verify(env, 'mod:' + id, f.sig))) return page('Link not valid', '<p>This moderation link is not valid.</p>', 403);
  const c = await env.DB.prepare('SELECT * FROM comments WHERE id = ?').bind(id).first();
  if (!c) return page('Not found', '<p>That comment no longer exists.</p>', 404);
  const where = `<a href="${esc(env.SITE + c.page)}">${esc(c.page)}</a>`;
  const quote = `<blockquote><b>${esc(c.name || 'Anonymous')}</b>${c.email ? ` &lt;${esc(c.email)}&gt;` : ''}<br>${esc(c.body).replace(/\n/g, '<br>')}</blockquote>`;

  if (req.method === 'POST') {
    const action = f.action === 'approve' ? 'approved' : f.action === 'remove' ? 'rejected' : null;
    if (!action) return page('?', '<p>Unknown action.</p>', 400);
    const was = c.status;
    await env.DB.prepare('UPDATE comments SET status = ?, decided = ? WHERE id = ?').bind(action, Math.floor(Date.now() / 1000), id).run();
    if (action === 'approved' && was !== 'approved' && c.parent) await notifyParent(env, c);
    return page(action === 'approved' ? 'Approved' : 'Removed',
      `<p>${action === 'approved' ? 'Approved. It is live on' : 'Removed. It no longer appears on'} ${where}.</p>${quote}`);
  }
  const buttons = (a, label) => `<form method="post"><input type="hidden" name="id" value="${esc(id)}"><input type="hidden" name="sig" value="${esc(f.sig)}"><input type="hidden" name="action" value="${a}"><button class="${a}">${label}</button></form>`;
  const state = { approved: 'live', pending: 'held, not shown', rejected: 'removed' }[c.status] || c.status;
  return page('Comment', `<p>On ${where}${c.parent ? ' (a reply)' : ''}. Now: <b>${esc(state)}</b>.</p>${quote}<div class="row">${c.status !== 'approved' ? buttons('approve', 'Approve') : ''}${c.status !== 'rejected' ? buttons('remove', 'Remove') : ''}</div>`);
}

async function notifyParent(env, c) {
  const p = await env.DB.prepare('SELECT email, name FROM comments WHERE id = ?').bind(c.parent).first();
  if (!p?.email || p.email === c.email) return;
  const h = await hmac(env, 'email:' + p.email);
  if (await env.DB.prepare('SELECT 1 FROM unsubscribed WHERE email_hash = ?').bind(h).first()) return;
  const unsub = `${env.SELF}/unsubscribe?h=${h}&sig=${await hmac(env, 'unsub:' + h)}`;
  await sendMail(env, p.email, 'Someone replied to your comment on Humble Hustle', [
    `${c.name || 'Someone'} replied to your comment:`, '', c.body, '',
    `Read the thread: ${env.SITE}${c.page}#comment-${c.id}`, '',
    'You get this because you left your email for replies.', `Stop these emails: ${unsub}`,
  ].join('\n'));
}

async function unsubscribe(req, url, env) {
  const f = req.method === 'POST' ? await readBody(req) : Object.fromEntries(url.searchParams);
  const h = String(f.h || '');
  if (!(await verify(env, 'unsub:' + h, f.sig))) return page('Link not valid', '<p>This link is not valid.</p>', 403);
  if (req.method === 'POST') {
    await env.DB.prepare('INSERT OR IGNORE INTO unsubscribed (email_hash, at) VALUES (?, ?)').bind(h, Math.floor(Date.now() / 1000)).run();
    return page('Unsubscribed', '<p>Done. You will not get reply emails from Humble Hustle any more.</p>');
  }
  return page('Stop reply emails', `<p>Stop emails about replies to your comments on Humble Hustle?</p><form method="post"><input type="hidden" name="h" value="${esc(h)}"><input type="hidden" name="sig" value="${esc(f.sig)}"><button>Stop reply emails</button></form>`);
}

// ── helpers ─────────────────────────────────────────────────────────────────

async function readBody(req) {
  const t = req.headers.get('content-type') || '';
  if (t.includes('application/json')) return (await req.json().catch(() => ({}))) || {};
  return Object.fromEntries(await req.formData());
}

async function turnstileOk(env, token, ip) {
  if (!token) return false;
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST', body: new URLSearchParams({ secret: String(env.TURNSTILE_SECRET || "").trim(), response: token, remoteip: ip }),
  });
  const out = await r.json();
  if (!out.success) console.warn('turnstile failed', JSON.stringify(out['error-codes']), out.hostname || '');
  return out.success === true;
}

async function sendMail(env, to, subject, text, replyTo) { // true when it went out
  if (!env.RESEND_API_KEY || env.RESEND_API_KEY === 'test') { console.log(`[mail to ${to}] ${subject}\n${text}`); return true; } // local dev
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: env.MAIL_FROM, to: [to], subject, text, ...(replyTo ? { reply_to: replyTo } : {}) }),
  });
  if (!r.ok) console.error('resend failed', r.status, await r.text());
  return r.ok;
}

async function hmac(env, msg) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(env.SIGNING_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(msg)));
  return btoa(String.fromCharCode(...sig)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
async function verify(env, msg, sig) {
  if (typeof sig !== 'string' || !sig) return false;
  const want = await hmac(env, msg);
  if (want.length !== sig.length) return false;
  let d = 0; for (let i = 0; i < want.length; i++) d |= want.charCodeAt(i) ^ sig.charCodeAt(i);
  return d === 0;
}

const randomId = (n) => [...crypto.getRandomValues(new Uint8Array(n))].map((b) => 'abcdefghijkmnpqrstuvwxyz23456789'[b % 32]).join('');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const json = (o, status = 200, h = {}) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', ...h } });

function cors(env, req, res) {
  const origin = req.headers.get('origin');
  if (origin && env.ALLOWED_ORIGINS.split(',').includes(origin)) {
    res.headers.set('access-control-allow-origin', origin);
    res.headers.set('access-control-allow-methods', 'GET, POST, OPTIONS');
    res.headers.set('access-control-allow-headers', 'content-type');
    res.headers.set('vary', 'origin');
  }
  return res;
}

function page(title, inner, status = 200) {
  return new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)} · Humble Hustle comments</title>
<style>body{font:16px/1.55 system-ui,sans-serif;max-width:36rem;margin:3rem auto;padding:0 1rem;color:#121816;background:#f3f5f4}h1{font-size:1.3rem}blockquote{margin:1rem 0;padding:.75rem 1rem;background:#fff;border-left:3px solid #0e7c74;border-radius:6px}.row{display:flex;gap:.75rem}button{font:inherit;padding:.5rem 1.1rem;border-radius:8px;border:1px solid #c8d0cd;background:#fff;cursor:pointer}button.approve{background:#0e7c74;color:#fff;border-color:#0e7c74}a{color:#0e7c74}</style>
<h1>${esc(title)}</h1>${inner}`, { status, headers: { 'content-type': 'text/html; charset=utf-8' } });
}
