// Products measured here: marks them and links each to its report on the Test Data page. The list is test_data/explorer/tests.json
// (test_data/build_test_data.py). Without that file nothing changes on this page.
(() => {
  const E = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const by = new Map(), root = location.pathname.replace(/libraries\/(motors\/)?explorer\/.*$/, ""), href = (t) => `${root}libraries/test-data/#id=${encodeURIComponent(t.id)}`;
  const ready = fetch("../test_data/explorer/tests.json").then((r) => (r.ok ? r.json() : { tests: [] })).then((j) => j.tests.forEach((t) => t.lib === "actuators" && !by.has(t.part) && by.set(t.part, t))).catch(() => {});
  const of = (id) => by.get(id);
  window.TESTED = { ready, of, all: () => [...by.values()],
    /** the block in an opened product: what was measured beside the data sheet, all of it a link to the report */
    html: (id) => { const t = of(id); return t ? `<a class="tested" href="${E(href(t))}" target="_top"><b>We tested this one <span>See the report ›</span></b><table><tr><th></th><th>Measured</th><th>Data sheet</th></tr>${t.key.map((k) => `<tr><td>${E(k.k)}</td><td>${E(k.m)}</td><td>${E(k.d || "not given")}</td></tr>`).join("")}</table></a>` : ""; },
    tip: (id) => (of(id) ? `<div class="tst-t">Tested here: open it for the measurements</div>` : ""),
    badge: (id) => (of(id) ? `<i class="tst-b">Tested</i>` : ""),
    /** one line above the filters */
    line: () => { const L = [...by.values()]; return L.length ? `<a class="tst-l" href="${root}libraries/test-data/${L.length === 1 ? "#id=" + encodeURIComponent(L[0].id) : ""}" target="_top">${L.length === 1 ? `We tested the ${E(L[0].maker)} ${E(L[0].model)}: see the data ›` : `We tested ${L.length} of these: see the data ›`}</a>` : ""; } };
  const st = document.createElement("style");
  st.textContent = `.tested{display:block;color:inherit;text-decoration:none;border:1.5px solid var(--accent);border-radius:10px;padding:9px 11px;margin:10px 0}.tested:hover{background:var(--hover)}.tested b{display:flex;justify-content:space-between;gap:8px;font-size:13px}.tested b span{color:var(--accent)}
    .tested table{width:100%;table-layout:fixed;font-size:12px;margin-top:5px;border-collapse:collapse}.tested th{font-weight:500;color:var(--muted);text-align:left;padding:2px 6px 2px 0}.tested td,.tested th{white-space:normal!important;overflow-wrap:anywhere}.tested td{padding:3px 6px 3px 0;border-top:1px solid var(--line);vertical-align:top}.tested td:nth-child(2){font-weight:600}.tested td:nth-child(3){color:var(--muted)}
    .tst-t{color:var(--accent);font-weight:600;font-size:11.5px;margin-top:3px}.tst-b{font-style:normal;font-weight:700;font-size:10.5px;color:var(--panel);background:var(--accent);border-radius:5px;padding:1px 6px;margin-left:6px;vertical-align:middle}.tst-l{display:block;font-size:12.5px;font-weight:600;color:var(--accent);text-decoration:none;padding:6px 2px 8px}.tst-l:hover{text-decoration:underline}`;
  document.head.appendChild(st);
})();
