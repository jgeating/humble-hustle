// Runs inside Onshape's page and talks to Onshape's own model of the open tab: what exists, what is visible, and
// one message to show or hide a list. The feature tree on screen is never touched. Everything here depends on
// Onshape's internals, so if Onshape changes, this is the file to fix (tutorial_shots.py is the test).
(() => {
  const HIDDEN = 1, VISIBLE = 2; // Onshape's values for features; bodies use 0 and 1
  const FEATURE = { newSketch: 'sketch', defaultPlane: 'plane', cPlane: 'plane', mateConnector: 'connector', origin: 'origin',
    importDerived: 'derived', helix: 'curve', mate: 'mate', widthMate: 'mate', geometryMate: 'mate', tangentMate: 'mate',
    mateGroup: 'mate', assemblyOrigin: 'origin' };
  const IN_ASSEMBLY = Object.keys(FEATURE).filter(t => /mate|assemblyOrigin/i.test(t));
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const elementId = () => (location.pathname.match(/\/e\/([0-9a-f]{24})/) || [])[1];

  // Onshape's parts talk over one event line. Find it once by following who listens to whom.
  let bus = null;
  function findBus() {
    if (bus) return bus;
    const injector = angular.element(document.body).injector() || angular.element(document).injector();
    const page = injector.get('OnshapeShortcutHandlerService').ElementLoadService.elementSwitcher.documentController;
    const queue = [page, page.activeElementController], seen = new Set();
    while (queue.length) {
      const x = queue.shift();
      if (!x || typeof x !== 'object' || seen.has(x)) continue;
      seen.add(x);
      if (x._events && Object.keys(x._events).some(k => k.startsWith('command:hideAllConstruction'))) return (bus = x);
      for (const links of [x._listeningTo, x._listeners]) {
        for (const l of Object.values(links || {})) queue.push(l.obj || l.listener || l.context || l);
      }
    }
    return null;
  }
  const listeners = event => (findBus()?._events[event] || []).map(e => e.context).filter(Boolean);

  function partStudio(id) {
    const main = listeners('command:hideAllConstructionInPartStudio').find(c => c.partStudioElementModel?.getElementId() === id);
    if (!main) return null;
    const features = main.featureListController, model = main.partStudioElementModel;
    const bodies = listeners('command:togglePartVisibility').find(c => c.partStudioElementModel === model)?.partVisibilityController;

    function read() {
      let map = {};
      features.fullFeatureDataTreeObservable.subscribe(t => { map = t?.featureVisibility || {}; }).unsubscribe();
      const nodes = model.nodes.filter(n => n.get('canBeHidden') && n.get('isComputed') && !n.get('isFolder'));
      const known = new Map(nodes.map(n => [n.get('featureId'), n]));
      const items = nodes.map(n => ({ id: 'f:' + n.get('featureId'), kind: FEATURE[n.get('featureType')] || (/curve|spline/i.test(n.get('featureType')) ? 'curve' : 'other'),
        name: n.get('name'), visible: n.get('visibility') === VISIBLE }));
      // items inside a Derived feature show up in the map once they have been shown or hidden on their own
      for (const [fid, v] of Object.entries(map)) {
        const owner = !known.has(fid) && fid.includes('.') && known.get(fid.split('.')[0]);
        if (owner) items.push({ id: 'f:' + fid, kind: 'inside', name: `an item in ${owner.get('name')}`, visible: v === VISIBLE && owner.get('visibility') === VISIBLE });
      }
      const body = (list, kind) => (list || []).forEach(b => items.push({ id: 'b:' + b.id, kind, name: b.name, visible: !b.isHidden }));
      if (bodies) {
        body(bodies.getAllHideableSurfaces(), 'surface');
        body(bodies.getAllHideableWires(), 'curve');
        body(bodies.getAllHideableParts(), 'part');
        body(bodies.getAllHideableComposites(), 'part');
      }
      return items;
    }
    function send(items, show) {
      const f = items.filter(i => i.id.startsWith('f:')).map(i => ({ featureId: i.id.slice(2), name: i.name, getName: () => i.name, get: k => (k === 'name' ? i.name : undefined) }));
      const b = items.filter(i => i.id.startsWith('b:')).map(i => i.id.slice(2));
      if (f.length) features.togglePartStudioNodeVisibility(f, show ? HIDDEN : VISIBLE, false); // takes the state to leave
      if (b.length) bodies.sendHideShowMsg(b, show ? 1 : 0, bodies.elementConnection || main.elementConnection);
    }
    return { read, send, hideAll: () => findBus().trigger('command:hideAllConstructionInPartStudio') };
  }

  function assembly(id) {
    const tree = listeners('command:toggleAssemblyNodeVisibility').find(c => c.assemblyModel?.get('elementId') === id);
    if (!tree) return null;
    const model = tree.assemblyModel;
    const shown = () => (tree.viewer || listeners('command:hideAllConstructionInAssembly')[0].viewer)
      .getModelViewManagers().getManager().getDisplayedAssembly();
    const raw = new Map();
    function read() {
      raw.clear();
      const items = [];
      const add = (item, source) => { raw.set(item.id, source); items.push(item); };
      for (const o of Object.values(shown()?.occurrences || {})) {
        const at = o.occurrenceData?.occurrence;
        if (!at?.path?.length) continue;
        const kind = o.sketchFeatureId ? 'sketch' : 'part';
        const node = model.definition.assemblyTree.pathToNodes.get(at.path.join('.'));
        add({ id: 'o:' + at.path.join('/'), kind, name: node?.displayName || kind, visible: !o.isHidden }, at);
      }
      for (const type of IN_ASSEMBLY) {
        for (const f of model.getAllFeaturesOfTypes([type])) {
          add({ id: `m:${f.occurrence.path.join('/')}|${f.featureId}`, kind: FEATURE[type],
            name: model.definition.assemblyTree.pathToNodes.get([...f.occurrence.path, 'mateList', f.featureId].join('.'))?.displayName || type, visible: f.visible }, f);
        }
      }
      return items;
    }
    function send(items, show) {
      const v = show ? VISIBLE : HIDDEN, msg = tree.createHideShowMsg([], v);
      const o = items.filter(i => i.id.startsWith('o:')).map(i => raw.get(i.id)), m = items.filter(i => i.id.startsWith('m:')).map(i => raw.get(i.id));
      if (o.length) msg.occurrenceVisibilityCalls.push(tree.createHideShowMsgFromOccurrences(o, v));
      if (m.length) msg.featureOccurrenceVisibilityCalls.push(tree.createFeatureHideShowMsg(m, v));
      msg.editDescription = `${show ? 'Show' : 'Hide'} ${items.length} item${items.length === 1 ? '' : 's'}`;
      tree.elementConnection.callAndPromise(msg);
    }
    return { read, send, hideAll: () => findBus().trigger('command:hideAllConstructionInAssembly') };
  }

  const open = () => partStudio(elementId()) || assembly(elementId());

  async function settle(view, wrong) {
    const end = performance.now() + 4000;
    let left = view.read().filter(wrong);
    while (left.length && performance.now() < end) { await sleep(15); left = view.read().filter(wrong); }
    return left.length;
  }
  const jobs = {
    read: view => view.read(),
    // show or hide the items with these ids; answers how many would not change
    async set(view, { ids, show }) {
      const want = new Set(ids), wrong = i => want.has(i.id) && i.visible !== show;
      const todo = view.read().filter(wrong);
      if (todo.length) view.send(todo, show);
      return settle(view, wrong);
    },
    async hideAll(view) {
      const wrong = i => i.kind !== 'part' && i.visible;
      view.hideAll();
      const surfaces = view.read().filter(i => i.id.startsWith('b:') && wrong(i));
      if (surfaces.length) view.send(surfaces, false);
      const end = performance.now() + 600;
      while (view.read().some(wrong) && performance.now() < end) await sleep(15);
      const rest = view.read().filter(wrong); // points and custom features, should Onshape's command skip any
      if (rest.length) view.send(rest, false);
      return settle(view, wrong);
    },
  };

  document.addEventListener('viewsets:ask', async e => {
    const { n, job, data } = JSON.parse(e.detail);
    let answer;
    try {
      const view = open();
      answer = view ? { result: await jobs[job](view, data || {}) } : { error: 'NOTAB' };
    } catch (err) { answer = { error: String(err?.stack || err) }; }
    document.dispatchEvent(new CustomEvent('viewsets:answer', { detail: JSON.stringify({ n, ...answer }) }));
  });
})();
