// The owner's extras on public pages (owner, 2026-12-21: "it should know when I'm logged in, and the public page should
// show extra"). The proof is the owner's lab sign-in: this asks the lab (behind Cloudflare Access) for /owner/me.json with
// that sign-in, and only from a browser a lab page has marked (cookie hh_lab, not secret: it only says "ask"). Readers'
// browsers are never marked, so they send nothing; nothing private is in this page.
// A page with extras waits on window.hhOwner, a promise of { get(file) } that resolves only for the owner.
(() => {
  if (location.hostname !== 'humblehustle.dev') { window.hhOwner = Promise.reject(new Error('not the public site')); window.hhOwner.catch(() => {}); return; }
  // ask only a browser the lab has marked (hh_lab, set by lab pages): a reader's browser never sends anything to the lab
  const marked = /(?:^|; )hh_lab=1(?:;|$)/.test(document.cookie);
  const unmark = () => { document.cookie = 'hh_lab=; Domain=humblehustle.dev; Path=/; Max-Age=0; Secure; SameSite=Lax'; };
  if (!marked) { window.hhOwner = Promise.reject(new Error('not marked')); window.hhOwner.catch(() => {}); return; }
  const LAB = 'https://lab.humblehustle.dev/owner/';
  const get = (f) => fetch(LAB + f, { credentials: 'include', cache: 'no-store' }).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))));
  window.hhOwner = get('me.json').then((m) => { if (!m || m.owner !== true) throw new Error('no'); document.documentElement.dataset.owner = '1'; return { get }; });
  // His private pages among the public ones, in the sidebar and on the cards (owner, 2026-12-22): the lab draws them (its
  // /owner/nav/ page), this only puts each where it belongs. Kept for the tab so the menu does not jump on every page.
  const KEY = 'hh-owner-nav', keep = (v) => { try { v == null ? sessionStorage.removeItem(KEY) : sessionStorage.setItem(KEY, v); } catch {} };
  const kept = () => { try { return sessionStorage.getItem(KEY); } catch { return null; } };
  const ready = new Promise((r) => (document.readyState === 'loading' ? addEventListener('DOMContentLoaded', r) : r()));
  const draw = (html) => {
    document.querySelectorAll('[data-owner-nav]').forEach((e) => e.remove());
    if (!html) return;
    const t = document.createElement('template'); t.innerHTML = html;
    const own = (e) => { e.dataset.ownerNav = ''; return e; };
    const nav = document.querySelector('.sb-nav > ul'); if (!nav) return;
    t.content.querySelectorAll('[data-kids] > li').forEach((li) => { // after the last page of its group, or at the end under its own heading
      const ul = nav.querySelector(`[data-sec="${li.dataset.into}"] .kids`), g = li.dataset.group; if (!ul) return;
      const head = [...ul.querySelectorAll('.kid-group')].find((h) => h.textContent.trim() === g);
      if (g && !head) { const h = own(document.createElement('li')); h.className = 'kid-group'; h.textContent = g; ul.append(h, own(li)); return; }
      let at = head; while (at && at.nextElementSibling && !at.nextElementSibling.matches('.kid-group')) at = at.nextElementSibling;
      at ? at.after(own(li)) : ul.append(own(li));
    });
    t.content.querySelectorAll('[data-sections] > li').forEach((li) => nav.append(own(li)));
    t.content.querySelectorAll('[data-cards] > li').forEach((li) => {
      const all = [...document.querySelectorAll(`ul.cards[data-into="${li.dataset.into}"]`)]; if (!all.length) return;
      let ul = all.find((u) => u.dataset.group === li.dataset.group);
      if (!ul) { const h = own(document.createElement('h2')); h.className = 'h-label'; h.textContent = li.dataset.group;
        ul = own(document.createElement('ul')); ul.className = 'cards'; Object.assign(ul.dataset, { into: li.dataset.into, group: li.dataset.group }); all[all.length - 1].after(h, ul); }
      ul.append(own(li));
    });
    document.dispatchEvent(new Event('hh:nav'));
  };
  const first = kept(); if (first) ready.then(() => draw(first));
  window.hhOwner.then(() => fetch(LAB + 'nav/', { credentials: 'include', cache: 'no-store' })).then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
    .then((html) => { if (html === first) return; keep(html); return ready.then(() => draw(html)); }, () => { keep(null); ready.then(() => draw('')); });
  window.hhOwner.catch(unmark); // signed out of the lab: stop asking until a lab page marks this browser again
  window.hhOwner.catch(() => {});
})();
