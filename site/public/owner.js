// The owner's extras on public pages (owner, 2026-12-21: "it should know when I'm logged in, and the public page should
// show extra"). The proof is the owner's lab sign-in: this asks the lab (behind Cloudflare Access) for /owner/me.json with
// that sign-in. Readers have none, so the request fails and nothing changes for them; nothing private is in this page.
// A page with extras waits on window.hhOwner, a promise of { get(file) } that resolves only for the owner.
(() => {
  if (location.hostname !== 'humblehustle.dev') { window.hhOwner = Promise.reject(new Error('not the public site')); window.hhOwner.catch(() => {}); return; }
  const LAB = 'https://lab.humblehustle.dev/owner/';
  const get = (f) => fetch(LAB + f, { credentials: 'include', cache: 'no-store' }).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))));
  window.hhOwner = get('me.json').then((m) => { if (!m || m.owner !== true) throw new Error('no'); document.documentElement.dataset.owner = '1'; return { get }; });
  window.hhOwner.catch(() => {});
})();
