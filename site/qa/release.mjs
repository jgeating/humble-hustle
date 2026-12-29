// Publish the site: moves the `live` branch, which is what humblehustle.dev is built from (pages.yml).
// Any agent may run this, at any time; nobody has to be asked or awake. Rules: qa/RULES.md.
//
//   npm run release                       what is on origin/main
//   npm run release -- pick <sha> [...]   your own local commits: put on top of origin/main and released
//   npm run release -- publish <id>       after a fresh reviewer wrote PASS in the release folder
//   npm run release -- log                recent releases
//   npm run release -- rollback           put the release before this one back
//   --owner-said="<his words>"            needed only to add, remove, rename or release a page
//
// Data only (JSON and pictures under libraries/): live as soon as the gate passes. Anything else a reader
// can see: the tool writes a review folder with before/after pictures and stops for `publish`. Your commits reach
// main only when they go live, so a change sent back never holds up anyone else's.
import { execFileSync, spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { chmodSync, copyFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, renameSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const ENV = { ...process.env, HH_RELEASE: '1' }; // lets the pre-push hook know this push is a release
const run = (cmd, args, o = {}) => (execFileSync(cmd, args, { cwd: here, env: ENV, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 28, ...o }) || '').trim();
const git = (...a) => run('git', a);
const ok = (...a) => { try { git(...a); return true; } catch { return false; } };
const stop = (msg, code = 1) => { console.error(`\n${msg}`); process.exit(code); };

const carry = process.argv.find((a) => a.startsWith('--carry='))?.slice(8); // set by publish when another release went live after the review
const args = process.argv.slice(2), owner = args.find((a) => a.startsWith('--owner-said='))?.slice(13).trim();
const [cmd = 'prepare', ...rest] = args.filter((a) => !a.startsWith('--'));
const common = resolve(here, git('rev-parse', '--git-common-dir')), home = dirname(common); // the main checkout, also from a worktree
const releases = join(home, 'site/qa/out/releases');
const short = (s) => s.slice(0, 8);

// the hook travels with the tool: .git/hooks is shared by every worktree of this clone
const hook = join(here, 'pre-push'), hookDst = join(common, 'hooks/pre-push');
if (existsSync(hook) && !existsSync(hookDst)) { mkdirSync(dirname(hookDst), { recursive: true }); copyFileSync(hook, hookDst); chmodSync(hookDst, 0o755); }

git('fetch', '-q', '--tags', 'origin');
const live = git('rev-parse', 'origin/live');
const tags = () => git('for-each-ref', '--sort=-creatordate', '--format=%(refname:short)%09%(*objectname)%09%(contents:subject)', 'refs/tags/release-*').split('\n').filter(Boolean).map((l) => l.split('\t'));

// ── publish one commit ──────────────────────────────────────────────────────
async function goLive(sha, title, body = '', force = false) {
  const onMain = force || ok('merge-base', '--is-ancestor', sha, 'origin/main');
  if (!onMain && !ok('merge-base', '--is-ancestor', 'origin/main', sha)) stop('main has moved on since this was prepared. Run the release again: it goes on top of the new main.');
  const since = Date.now() - 5000;
  const tag = `release-${new Date().toISOString().slice(0, 19).replace(/[-:]/g, '').replace('T', '-')}`;
  git('tag', '-a', tag, sha, '-m', `${title}\n\n${body}`.trim());
  try { git('push', '-q', '--atomic', ...(force ? [`--force-with-lease=refs/heads/live:${live}`] : []), 'origin', ...(onMain ? [] : [`${sha}:refs/heads/main`]), `${sha}:refs/heads/live`, `refs/tags/${tag}`); }
  catch (e) { git('tag', '-d', tag); stop(`The push to live was refused (someone may have just published). Run the release again.\n${e.stderr || e.message}`); }
  console.log(`\nPushed to live: ${short(sha)} (${tag}). Deploying, about 2 minutes…`);
  for (let i = 0; i < 60; i++) {
    await new Promise((r) => setTimeout(r, 10000));
    let d; try { d = JSON.parse(run('gh', ['run', 'list', '--workflow', 'pages.yml', '--branch', 'live', '--limit', '5', '--json', 'headSha,status,conclusion,url,createdAt'])); } catch { continue; }
    const r = d.find((x) => x.headSha === sha && Date.parse(x.createdAt) >= since);
    if (r?.status !== 'completed') continue;
    if (r.conclusion === 'success') {
      console.log(`LIVE: https://humblehustle.dev  (${title})\nTo undo it: npm run release -- rollback`);
      console.log('The lab picks this up by itself, within about 30 minutes.'); // it watches the live branch and builds without GitHub minutes (2026-12-22)
      return;
    }
    if (r.conclusion === 'cancelled') stop('A newer release replaced this one before it finished; that one includes it. Check: npm run release -- log', 0);
    stop(`The deploy failed and the site is unchanged: ${r.url}`);
  }
  stop('No finished deploy after 10 minutes. Check: gh run list --workflow pages.yml --branch live');
}

if (cmd === 'log') { tags().slice(0, 20).forEach(([t, s, m]) => console.log(`${s === live ? '→' : ' '} ${t}  ${short(s)}  ${m}`)); process.exit(0); }

if (cmd === 'rollback') {
  const prev = tags().find(([, s]) => s !== live && ok('merge-base', '--is-ancestor', s, live));
  if (!prev) stop('There is no earlier release to go back to.');
  console.log(`Going back to ${prev[0]}: ${prev[2]}`);
  await goLive(prev[1], `rollback to ${prev[0]}`, `from ${live}`, true);
  console.log('main still has the change: fix it there before the next release.');
  process.exit(0);
}

if (cmd === 'publish') {
  const id = rest[0], dir = join(releases, id || '-');
  if (!id || !existsSync(join(dir, 'state.json'))) stop('Usage: npm run release -- publish <id>   (the id the release printed)');
  const st = JSON.parse(readFileSync(join(dir, 'state.json'), 'utf8')), vf = join(dir, 'VERDICT.md');
  if (!existsSync(vf)) stop(`No verdict yet. Give a fresh subagent this one line:\n  Read ${join(dir, 'REVIEW.md')} and do what it says.`);
  const verdict = readFileSync(vf, 'utf8').trim();
  if (!/^[\s*_#`]*PASS\b/.test(verdict)) // the first word, bold or not
    stop(`The reviewer did not pass it. Fix, commit, and run the release again:\n\n${verdict}`);

  if (st.base !== live || !(ok('merge-base', '--is-ancestor', 'origin/main', st.sha) || ok('merge-base', '--is-ancestor', st.sha, 'origin/main'))) {
    if (!st.hashes) stop('Someone published since this was reviewed. Run the release again.');
    console.log('Other work has landed since this review. Putting yours on top of it, to see whether the reviewed pages come out the same…');
    try { execFileSync('node', [fileURLToPath(import.meta.url), 'pick', ...st.commits, `--carry=${id}`, ...(owner ? [`--owner-said=${owner}`] : [])], { cwd: here, stdio: 'inherit' }); } catch { process.exit(1); }
    process.exit(0);
  }
  const said = owner || st.owner;
  if (st.ownerNeeds.length && !said) stop(`Only the owner releases, adds, removes or renames a page (${st.ownerNeeds.join('; ')}).\nIf he said so, add --owner-said="<his words>". If not, ask him.`);
  const old = verdict.match(/already live[\s\S]*/i)?.[0];
  if (old) console.log(`\nThe reviewer also found faults that were there before. Send these to the site manager session:\n${old}`);
  await goLive(st.sha, st.title, [`Pages: ${st.pages.join(', ') || 'shared files'}`, said && `Owner: ${said}`, '', verdict].filter((x) => x !== undefined && x !== false).join('\n'));
  process.exit(0);
}
if (!['prepare', 'pick'].includes(cmd)) stop(`Unknown command "${cmd}". See the top of site/qa/release.mjs.`);
if (cmd === 'pick' && !rest.length) stop('Usage: npm run release -- pick <sha> [...]');

// ── prepare: build the candidate and the live version side by side ──────────
const tmp = realpathSync(mkdtempSync(join(tmpdir(), 'hh-release-')));
const trees = [];
const clean = () => { for (const t of trees.splice(0)) ok('worktree', 'remove', '--force', t); rmSync(tmp, { recursive: true, force: true }); };
process.on('exit', clean); for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => process.exit(130));

function tree(name, sha) {
  const t = join(tmp, name); git('worktree', 'add', '-q', '--detach', t, sha); trees.push(t); return t;
}
function build(t) {
  const site = join(t, 'site'), lock = (d) => { try { return readFileSync(join(d, 'package-lock.json'), 'utf8'); } catch { return ''; } };
  if (existsSync(join(home, 'site/node_modules')) && lock(site) === lock(join(home, 'site'))) symlinkSync(join(home, 'site/node_modules'), join(site, 'node_modules'));
  else run('npm', ['ci', '--no-audit', '--no-fund'], { cwd: site });
  try { run('npm', ['run', 'build'], { cwd: site }); } catch (e) { stop(`The build failed:\n${(e.stdout + e.stderr).slice(-3000)}`); }
  return join(site, 'dist');
}
const gate = (t) => new Promise((done) => {
  const p = spawn('npm', ['run', 'qa', '--', '--shots'], { cwd: join(t, 'site'), env: ENV }); let out = '';
  p.stdout.on('data', (d) => (out += d)); p.stderr.on('data', (d) => (out += d)); p.on('close', (code) => done({ code, out }));
});
const files = (dir) => { const m = new Map(); const walk = (d) => { for (const f of readdirSync(d, { withFileTypes: true })) { const p = join(d, f.name); f.isDirectory() ? walk(p) : m.set(relative(dir, p), createHash('sha1').update(readFileSync(p)).digest('hex')); } }; walk(dir); return m; };
const pagesOf = (dist, m) => new Set([...m.keys()].filter((f) => f.endsWith('index.html') && readFileSync(join(dist, f), 'utf8').includes('id="sidebar"')).map((f) => '/' + f.slice(0, -10)));
const released = (t) => readFileSync(join(t, 'site/src/nav.ts'), 'utf8').match(/RELEASED = new Set\(\[([^\]]*)\]/)?.[1].replace(/\s+/g, '') ?? '';

const cand = tree('after', 'origin/main'), inCand = (...a) => run('git', a, { cwd: cand });
if (cmd === 'pick') {
  const want = rest.map((s) => git('rev-parse', '--verify', `${s}^{commit}`)), tip = want.at(-1);
  // already sitting on origin/main: take them as they are, so your branch and main stay the same
  if (ok('merge-base', '--is-ancestor', 'origin/main', tip) && git('rev-list', '--count', `origin/main..${tip}`) === String(want.length)) inCand('checkout', '-q', '--detach', tip);
  else try { inCand('cherry-pick', '--empty=drop', ...want); }
  catch (e) { stop(`Those commits do not go cleanly on origin/main, and nothing was pushed. Rebase them on origin/main first.\n${(e.stderr || e.message).slice(0, 800)}`); }
}
const sha = inCand('rev-parse', 'HEAD');
if (sha === live) stop('Nothing to release: live is already at this commit. (Commits must be on origin/main, or use pick.)', 0);
if (!ok('merge-base', '--is-ancestor', live, sha)) stop('origin/live is not part of origin/main. Merge it into main first.');
const commits = git('log', '--format=%h %s', `${live}..${sha}`).split('\n');
console.log(`Releasing ${short(sha)}. Since the last release:\n${commits.map((c) => '  ' + c.slice(0, 150)).join('\n')}\n\nBuilding and running the gate, about a minute…`);

const before = tree('before', live), distA = build(cand), distB = build(before), A = files(distA), B = files(distB);
const changed = [...new Set([...A.keys(), ...B.keys()])].filter((f) => A.get(f) !== B.get(f)).sort();
// data, pictures, and the working notes (.md) that are copied along but that no page shows
const dataOnly = changed.every((f) => /^libraries\/.*\.(json|webp|png|jpe?g|csv|md)$/.test(f));
const [g] = await Promise.all([gate(cand), dataOnly ? null : gate(before)]);
if (g.code) stop(`${g.out.slice(g.out.indexOf('FAIL') < 0 ? -3000 : g.out.indexOf('FAIL'))}\nNothing was published${cmd === 'pick' ? ' or pushed' : ''}.`);
console.log('Gate: PASS.');

git('update-ref', `refs/review/${short(sha)}`, sha); // keeps the commits until they are published
if (carry) { // the review stands if readers get exactly the files that were reviewed, and nothing else
  const st = JSON.parse(readFileSync(join(releases, carry, 'state.json'), 'utf8')), same = changed.length === Object.keys(st.hashes).length && changed.every((f) => (A.get(f) || '') === st.hashes[f]);
  if (same) {
    if (st.ownerNeeds.length && !(owner || st.owner)) stop('This one still needs --owner-said="<his words>".');
    console.log('Same pages as reviewed.'); clean();
    await goLive(sha, st.title, `Pages: ${st.pages.join(', ')}\nReviewed as ${carry}\n\n${readFileSync(join(releases, carry, 'VERDICT.md'), 'utf8').trim()}`); process.exit(0);
  }
  console.log('More differs from the live site than what was reviewed, so this one needs another look.');
}
const title = commits[0].replace(/^\S+ /, '').slice(0, 100) + (commits.length > 1 ? ` (+${commits.length - 1} more)` : '');
if (!changed.length || dataOnly) {
  console.log(changed.length ? `Data only: ${changed.length} files under libraries/. No review needed.` : 'No published file changed.');
  clean(); await goLive(sha, title, changed.length ? `Data only, ${changed.length} files` : 'No published file changed'); process.exit(0);
}

// ── a reader will see a difference: write the review folder ─────────────────
const pA = pagesOf(distA, A), pB = pagesOf(distB, B);
const added = [...pA].filter((p) => !pB.has(p)), removed = [...pB].filter((p) => !pA.has(p));
const ownerNeeds = [...added.map((p) => `new page ${p}`), ...removed.map((p) => `removed page ${p}`)];
if (released(cand) !== released(before)) ownerNeeds.push(`RELEASED in nav.ts: ${released(before)} → ${released(cand)}`);
const id = short(sha), dir = join(releases, id);
rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
const move = (a, b) => { try { renameSync(a, b); } catch { cpSync(a, b, { recursive: true }); } };
for (const [t, n] of [[cand, 'after'], [before, 'before']]) if (existsSync(join(t, 'site/qa/out'))) move(join(t, 'site/qa/out'), join(dir, n));
const pic = (n, f) => { try { return createHash('sha1').update(readFileSync(join(dir, n, f))).digest('hex'); } catch { return ''; } };
const name = (p) => p.replace(/\W+/g, '_');
const frameOf = (p) => { const m = readFileSync(join(distA, p, 'index.html'), 'utf8').match(/<iframe[^>]*\bsrc="([^"]+)"/); return m && decodeURIComponent(new URL(m[1], 'http://x' + p).pathname).replace(/[^/]*$/, '').slice(1); };
// a page that only points at a new name of the shared styles has not changed itself: its picture decides
const bare = (d, f) => { try { return readFileSync(join(d, f), 'utf8').replace(/\/_astro\/[^"' )]+/g, '').replace(/(\.(?:js|css))\?[^"' )]+/g, '$1'); } catch { return null; } };
const seen = changed.filter((f) => !f.endsWith('.md') && !(f.endsWith('index.html') && bare(distA, f) === bare(distB, f))); // each file belongs to the page whose address or frame it sits in; the rest is shared by all pages
const owners = (f) => [...pA].filter((p) => f === p.slice(1) + 'index.html' || (p.split('/').length > 3 && f.startsWith(p.slice(1))) /* its own folder, e.g. libraries/fans/data/ */ || (frameOf(p) && f.startsWith(frameOf(p))));
// a shared file that a few pages name belongs to those pages; one that nearly all load is judged by whose picture changed
const naming = new Map(), users = (f) => { if (!naming.has(f)) { const u = [...pA].filter((p) => readFileSync(join(distA, p, 'index.html'), 'utf8').includes('/' + f)); naming.set(f, u.length <= 15 ? u : []); } return naming.get(f); };
const renamed = changed.some((f) => f.endsWith('index.html') && !seen.includes(f)), unowned = seen.filter((f) => !owners(f).length), shared = unowned.filter((f) => !users(f).length), differs = (p) => ['desktop', 'wide', 'light'].some((v) => pic('after', `${name(p)}_${v}.png`) !== pic('before', `${name(p)}_${v}.png`));
const pages = [...new Set([...seen.flatMap(owners), ...unowned.flatMap(users), ...(shared.length || renamed ? [...pA].filter(differs) : [])])].sort();
const shots = readdirSync(join(dir, 'after')).filter((f) => pages.some((p) => ['desktop', 'wide', 'light'].some((v) => f === `${name(p)}_${v}.png`)) && pic('after', f) !== pic('before', f)).sort();
move(distA, join(dir, 'site'));
writeFileSync(join(dir, 'changes.diff'), run('git', ['diff', '--stat', '--patch', live, sha, '--', 'site', 'libraries', 'pcba', 'cad', ':!*.json', ':!site/qa', ':!*.py'], { cwd: cand }).slice(0, 400000));
for (const f of ['DECISIONS.md', 'qa/RULES.md']) copyFileSync(join(cand, 'site', f), join(dir, f.split('/').pop()));
writeFileSync(join(dir, 'state.json'), JSON.stringify({ sha, base: live, title, pages, ownerNeeds, owner, commits: git('rev-list', '--reverse', `${live}..${sha}`).split('\n'), hashes: Object.fromEntries(changed.map((f) => [f, A.get(f) || ''])) }, null, 1));
// sent back before, from the same live version? then this pass checks the fixes and what changed since, not everything again
const prior = readdirSync(releases).filter((d) => d !== id && existsSync(join(releases, d, 'VERDICT.md'))).map((d) => ({ d, st: JSON.parse(readFileSync(join(releases, d, 'state.json'), 'utf8')), t: statSync(join(releases, d, 'VERDICT.md')).mtimeMs }))
  .filter((x) => x.st.base === live && ok('merge-base', '--is-ancestor', x.st.sha, sha)).sort((a, b) => b.t - a.t)[0];
if (prior) writeFileSync(join(dir, 'since.diff'), run('git', ['diff', '--stat', '--patch', prior.st.sha, sha, '--', 'site', 'libraries', 'pcba', 'cad', ':!*.json', ':!site/qa', ':!*.py'], { cwd: cand }).slice(0, 400000));
writeFileSync(join(dir, 'REVIEW.md'), `# Review before release ${id}
${prior ? `
**Second pass.** An earlier version was reviewed: read \`${join(releases, prior.d, 'VERDICT.md')}\`. Check that each FIX item in it is fixed, and judge what changed since (\`since.diff\`). Everything else on these pages was judged then: a new remark about it goes under "Already live", not FIX, unless it is false, private or broken.
` : ''}
You are the reader, not the author. Judge only what is on the page; do not ask the author to explain it.

**Commits:** ${commits.map((c) => c.slice(0, 160)).join('; ')}
**Pages to judge:** ${pages.join(', ') || 'none directly; shared files changed, so sample three pages'}
${ownerNeeds.length ? `**Needs the owner's own words:** ${ownerNeeds.join('; ')}\n` : ''}
1. Read \`DECISIONS.md\` (what the owner settled) and \`RULES.md\` in this folder.
2. Look at the pictures in \`after/\` against \`before/\` (desktop, wide = 2560 px, light). These changed: ${shots.join(', ') || 'none'}.
3. Open the built pages if you have a browser (\`python3 -u -m http.server 0 -d site\` from this folder prints a free port; stop it afterwards) and use what changed: tabs, filters, a record. Otherwise read \`changes.diff\`.
4. Answer each question for what this release changes or adds, and for anything it breaks. One "no" is a FIX.
   A fault that is the same in \`before/\` does not hold the release: list it under "Already live".
   - Is every bar, tab, heading and label needed? Would a reader miss it if it were deleted?
   - Is each name said once? No title above a page that has its own, no menu inside a menu.
   - Does the first screen show the thing the page is for, not an introduction to it?
   - Is every sentence short, plain and about the subject? No filler, no talk about how the site or the agents work.
   - Does it look and behave like its sibling pages: same names for the same things, same controls in the same places?
   - Does it read well on a desktop, 1280 to 2560 px wide, in light and dark? Nothing clipped, overlapping or too faint? Desktop comes first; the phone is a bonus view (owner, 2026-12-22). If the release touches phone styles, glance at 390 px and check that the desktop did not change; a phone fault goes in the notes and does not hold the release.
   - Is everything on it something the owner released? No private project names or detail, no personal data.
   - Does it keep every line of DECISIONS.md?
5. Write \`${join(dir, 'VERDICT.md')}\`. First word **PASS** or **FIX**. Then one line per page: what you saw. For FIX: what is wrong and what it should be. Then "Already live": faults that were there before, worst first, for the site manager. Change nothing else and do not publish.
`);
// keep the newest four, and any younger than a day that still waits for its review or for publishing
const waiting = (d) => { try { const st = JSON.parse(readFileSync(join(d, 'state.json'), 'utf8')), v = join(d, 'VERDICT.md');
  return Date.now() - statSync(join(d, 'state.json')).mtimeMs < 864e5 && !ok('merge-base', '--is-ancestor', st.sha, live) && (!existsSync(v) || /^[\s*_#`]*PASS\b/.test(readFileSync(v, 'utf8').trim())); } catch { return false; } };
for (const old of readdirSync(releases).map((d) => join(releases, d)).sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs).slice(4)) if (!waiting(old)) rmSync(old, { recursive: true, force: true });
console.log(`
Readers will see a change on: ${pages.join(', ') || 'shared files'}
Not live yet. Two steps, no one to wait for:
  1. Give a fresh subagent (not the one that made the change) this line:
       Read ${join(dir, 'REVIEW.md')} and do what it says.
  2. When it says PASS:  npm run release -- publish ${id}${ownerNeeds.length && !owner ? ` --owner-said="<the owner's words>"\n     (needed because: ${ownerNeeds.join('; ')})` : ''}`);
