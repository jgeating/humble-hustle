// Linked parts: records in other libraries that a record uses, is used in, includes, is part of or pairs with.
// Data: <page>/related.json, {record id: [{lib, id, name, vendor, rel, joints?, note?, source?, page}]}, written by
// common/relations.py. Each link opens that record on its own page: <page>#id=<id> (the site's frame passes the
// #address to the page inside it, so /libraries/actuators/#id=x lands on x). Shared by every explorer (sync.py).
(() => {
  const dir = location.pathname.replace(/[^/]*$/, ""); // this page's own folder, also under a <base> (the motor page)
  let REL = {};
  const ready = fetch(dir + "related.json").then((r) => (r.ok ? r.json() : {})).then((j) => (REL = j || {})).catch(() => {});
  const RL = { uses: "Uses", used_in: "Used in", includes: "Includes", part_of: "Part of", pairs_with: "Pairs with" };
  const LIB = { actuators: "actuator", motors: "motor", arms: "robot arm", robots: "robot system", grippers: "gripper", encoders: "encoder", collectors: "data collection device",
    fans: "fan", extrusions: "extrusion", gearboxes: "gearbox", linear_transmissions: "linear transmission",
    hub_motors: "hub motor", controllers: "motor controller", tires: "tire", flying: "flying machine", gears: "gear", printers: "3D printer" };
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const of = (id) => (id && REL[id]) || [];
  const href = (x) => `${x.page}#id=${encodeURIComponent(x.id)}`;
  window.linkedReady = ready;
  window.linkedOf = of;
  /** "Linked parts" for a record's detail pane, grouped by how they relate; "" when it has none. */
  window.linkedHTML = (id) => {
    const L = of(id); if (!L.length) return "";
    const by = {}; L.forEach((x) => (by[x.rel] = by[x.rel] || []).push(x));
    return `<details open class="linked" data-k="linked"><summary>Linked parts <em>${L.length}</em></summary>${Object.entries(by).map(([rel, xs]) =>
      `<div class="lk-h">${esc(RL[rel] || rel.replace(/_/g, " "))}</div><ul class="lk">${xs.map((x) => `<li>${x.id
        ? `<a href="${esc(href(x))}" target="_top">${esc(x.name)}</a>` : `<span title="not in its library yet">${esc(x.name)}</span>`}
        <small>${esc([x.vendor, LIB[x.lib] || x.lib, x.joints ? "on " + x.joints : "", x.note].filter(Boolean).join(" · "))}</small></li>`).join("")}</ul>`).join("")}</details>`;
  };
  /** A short line for hover cards and card strips: "Linked: 4 actuators". */
  window.linkedTip = (id) => {
    const L = of(id); if (!L.length) return "";
    const libs = [...new Set(L.map((x) => LIB[x.lib] || x.lib))];
    return `<span class="lk-tip">🔗 ${L.length} linked ${esc(libs.length === 1 ? libs[0] + (L.length > 1 ? "s" : "") : "parts")}</span>`;
  };
  /** The record an address asks for (#id=<id>), or null. */
  window.linkedTarget = () => { const m = location.hash.match(/^#id=([^&]+)/); return m ? decodeURIComponent(m[1]) : null; };
  // the look, once for every page (each page keeps its own colour variables)
  const st = document.createElement("style");
  st.textContent = `details.linked .lk-h{font-size:12px;color:var(--muted,#6b7672);margin:8px 0 2px}
    details.linked ul.lk{list-style:none;margin:0;padding:0} details.linked ul.lk li{padding:3px 0;line-height:1.35}
    details.linked ul.lk a{font-weight:600;color:var(--accent,#0e7c74);text-decoration:none} details.linked ul.lk a:hover{text-decoration:underline} details.linked ul.lk small{display:block;color:var(--muted,#6b7672)}
    .lk-tip{display:inline-block;font-size:11.5px;color:var(--accent,#0e7c74);margin-top:2px;white-space:normal}`;
  document.head.appendChild(st);
})();
