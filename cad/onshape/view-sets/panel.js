// Keys, the short message, and the small settings panel (Option+0).
(() => {
  const host = document.createElement('div');
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>
    * { box-sizing: border-box; font: 13px/1.35 system-ui, sans-serif; }
    #msg { position: fixed; left: 50%; bottom: 70px; transform: translateX(-50%); background: #1d2733; color: #fff;
      padding: 9px 16px; border-radius: 6px; z-index: 99999; opacity: 0; transition: opacity .15s; pointer-events: none; }
    #msg.on { opacity: .95; }
    #panel { position: fixed; right: 60px; top: 90px; width: 330px; max-height: 75vh; overflow: auto; background: #fff; color: #1d2733;
      border: 1px solid #b8c0ca; border-radius: 8px; box-shadow: 0 6px 24px #0003; z-index: 99998; padding: 12px; }
    #panel[hidden] { display: none; }
    header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
    header b { font-size: 15px; } header + p { margin: 0 0 8px; color: #5a6675; } .slot { border-top: 1px solid #e3e7ec; padding: 7px 0; }
    .line { display: flex; align-items: center; gap: 6px; } .line b { width: 16px; } .what { flex: 1; color: #5a6675; }
    button { border: 1px solid #b8c0ca; background: #f6f8fa; color: #1d2733; border-radius: 5px; padding: 5px 9px; cursor: pointer; }
    button:hover { background: #e6ecf3; } summary { cursor: pointer; color: #5a6675; margin: 5px 0 0 22px; }
    .rules { display: grid; grid-template-columns: 1fr 1fr; gap: 5px 8px; margin: 6px 0 2px 22px; } .rules label { display: flex; gap: 6px; }
  </style><div id="msg" role="status"></div><div id="panel" hidden></div>`;
  document.documentElement.append(host);
  const msg = root.getElementById('msg'), panel = root.getElementById('panel');
  let timer;
  function say(text) {
    if (!text) return;
    msg.textContent = text; msg.classList.add('on');
    clearTimeout(timer); timer = setTimeout(() => msg.classList.remove('on'), text.length > 60 ? 6000 : 1800);
  }
  async function act(work) {
    try { say(await work()); }
    catch (e) {
      const old = e.message === 'RELOAD' || /context invalidated/i.test(e.message);
      if (e.message === 'NOTAB') { say('Open a Part Studio or an assembly, and give it a moment to load.'); return; }
      if (!old) console.error('[View Sets]', e);
      say(old ? 'View Sets was updated. Reload this Onshape tab to use it.' : 'View Sets hit an error, probably because Onshape changed. Your model is not affected.');
    }
    if (!panel.hidden) draw();
  }

  async function draw() {
    const [types, saved] = [await Sets.types(), await Sets.saved()];
    const open = new Set([...panel.querySelectorAll('details[open]')].map(d => d.dataset.n));
    panel.innerHTML = '<header><b>View sets</b><button data-do="close">Close</button></header>'
      + '<p>Option + number turns a set on or off.</p>'
      + '<div class="slot"><div class="line"><b>1</b><span class="what">Hide all but solids</span><button data-do="toggle" data-n="1">Hide</button></div></div>';
    for (let n = 2; n <= 9; n++) {
      const kinds = types[n] || [], has = saved[n], byType = kinds.length;
      const div = document.createElement('div');
      div.className = 'slot';
      div.innerHTML = `<div class="line"><b>${n}</b><span class="what">${has ? 'Saved in this tab' : byType ? 'By type, every tab' : 'Empty'}</span>
        <button data-do="toggle" data-n="${n}">On / off</button><button data-do="save" data-n="${n}">Save</button>
        ${has ? `<button data-do="clear" data-n="${n}">Clear</button>` : ''}</div>
        <details data-n="${n}" ${open.has(String(n)) ? 'open' : ''}><summary>Set by type</summary><div class="rules">
        ${Object.entries(Sets.KINDS).map(([k, label]) => `<label><input type="checkbox" data-n="${n}" data-kind="${k}" ${kinds.includes(k) ? 'checked' : ''}>${label}</label>`).join('')}
        </div></details>`;
      panel.append(div);
    }
  }
  panel.addEventListener('click', e => {
    const b = e.target.closest('button[data-do]');
    if (!b) return;
    const n = b.dataset.n;
    if (b.dataset.do === 'close') panel.hidden = true;
    else act(() => Sets[b.dataset.do](n));
  });
  panel.addEventListener('change', e => act(() => Sets.setType(e.target.dataset.n, e.target.dataset.kind, e.target.checked)));

  window.addEventListener('keydown', e => {
    if (e.ctrlKey === e.altKey || e.metaKey || e.repeat || !/^Digit\d$/.test(e.code)) return;
    if (!/^\/documents\/[^/]+\/.+\/e\//.test(location.pathname)) return;
    const t = e.composedPath()[0];
    if (e.altKey && t && (t.isContentEditable || (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) && t.type !== 'checkbox'))) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const n = e.code.slice(5);
    if (n === '0') { panel.hidden = !panel.hidden; if (!panel.hidden) draw(); return; }
    act(() => (e.shiftKey ? Sets.save(n) : Sets.toggle(n)));
  }, true);
})();
