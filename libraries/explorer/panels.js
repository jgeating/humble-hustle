// Detail panel, "Build one" and "Sources" tabs, page render. Loaded after app.js.
"use strict";
const tile = (l, v, u, big, e) => v == null ? "" : `<div class="tile${big ? " big" : ""}${e ? " est" : ""}"${e ? ` title="estimated ±${e.err_pct}%: ${esc(e.how)}"` : ""}><div class="l">${l}${e ? " ≈" : ""}</div><div class="x">${fmt(v)}<small>${u}</small></div></div>`;
const FSORT = {}; // tab|key -> every value, low to high: where one product stands among all of them
function fomHTML(r) { // the three figures of merit, always in this order, each with where it stands
  const tab = tabOf(r), F = TAB[tab].F, need = { FoM1: ["Km", "mass", "diameter"], FoM2: ["Km", "inertia"], FoM3: ["Km", "mass", "diameter", "inertia"] }, have = { Km: tab === "motors" ? r.Km : r.derived.Km_out, mass: r.mass_g, diameter: r.OD_mm, inertia: tab === "motors" ? r.J_rotor_kgm2 : r.derived.J_at_out };
  return `<div class="foms"><div class="fomh">Figures of merit</div>${FOMS.map((k) => { const v = F[k][2](r), id = tab + k, all = FSORT[id] || (FSORT[id] = TAB[tab].data().map((x) => F[k][2](x)).filter((x) => x != null).sort((a, b) => a - b)); let lo = 0; while (v != null && lo < all.length && all[lo] < v) lo++;
    const p = v == null ? null : Math.round((100 * lo) / Math.max(1, all.length - 1)), miss = need[k].filter((x) => have[x] == null);
    return `<div class="fom" data-var="${k}" tabindex="0"><span class="l">${F[k][0]}</span>${v == null ? `<span class="fx">–</span><small>${miss.length ? "needs " + (miss.length > 1 ? miss.slice(0, -1).join(", ") + " and " : "") + miss.at(-1) : "its numbers do not fit together"}</small>` : `<b class="fx">${fmt(v)}</b><i><i style="width:${Math.min(100, p)}%"></i></i><small>better than ${Math.min(99, p)} % of ${all.length.toLocaleString("en-US")}</small>`}</div>`; }).join("")}</div>`;
}
const etile = (r, k, big) => { const F = TAB[tabOf(r)].F; return tile(F[k][3], F[k][2](r), F[k][1], big, isEst(r, k) ? r.est[k] : null).replace('class="l"', `class="l" data-var="${k}"`); };
const CONF_CLS = { confirmed: "good", likely: "good", suspected: "warn", ruled_out: "", unknown: "" };
const link = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`;
const PK = { maker: "Maker page", maker_doc: "Maker datasheet", distributor: "Distributor page", doc: "Document" };
const goBtn = (u, t) => u ? `<a class="go" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ↗</a>` : "";
const shopRow = (x) => `<div class="shop"><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.host)}</a><span>${x.usd ? "$" + fmt(x.usd) : ""}</span></div>`;
// a source's own name for a number, as a reader would say it: the field's label where there is one ("seller_T_peak_Nm" -> "Seller:
// peak torque"), else its words ("stall_current_at_12p0v" -> "Stall current at 12.0 V"). unit = the unit already shown after the value.
const _TOK = { noload: "no-load", avg: "average", LL: "line to line", temp: "temperature", max: "max", min: "min", emf: "EMF" };
const _Q = { OD: ["outer diameter", /^mm|^in$/], ID: ["inner diameter", /^mm|^in$/], I: ["current", /^m?A\b/], T: ["torque", /N·m|kgf|oz|lb/], R: ["resistance", /^m?Ω/], J: ["inertia", /kg|g·|gm|gcm|lb/], L: ["length", /^mm|^in$/] }; // a lone letter is a quantity only when the unit says so; otherwise it is the maker's own code
const _LEAD = { I: /^/, J: /^/, T: /^(peak|rated|max|avg|instant|motor|robot|start|stall|momentary|locked)$/ }; // first in the name: "I_peak_duration", "J_out_basis", "T_peak_duration"
const _ODD = { L_R_at_temperature: "Inductance and resistance quoted at", L_tolerance: "Inductance tolerance", R_tolerance: "Resistance tolerance", L_basis: "Inductance basis", R_basis: "Resistance basis", T_housing_dims: "Housing size, T version", mass_T_joint: "Mass, T-joint version",
  input_inertia_feedback_OD_OE: "Input inertia, feedback option OD/OE", bus_voltage_code_L: "Bus voltage, code L", bus_voltage_code_T: "Bus voltage, code T" };
const _unit = (u) => String(u || "").trim().replace(/N[ .*]?m\b/, "N·m").replace(/^Arms\b/, "A rms").replace(/^(m?)ohms?\b/i, "$1Ω").replace(/kg[ .·]?m(2|²)/, "kg·m²");
const _TU = { v: "V", V: "V", A: "A", W: "W", C: "°C", Nm: "N·m", rpm: "rpm", krpm: "krpm", mm: "mm", ms: "ms", s: "s", min: "min", h: "h", Hz: "Hz", kHz: "kHz", pct: "%", kg: "kg", g: "g", mH: "mH", uH: "µH", deg: "degrees", Arms: "A rms", ohm: "Ω", kgm2: "kg·m²", mA: "mA", "rad/s": "rad/s" };
const specName = (key, F, unit) => { key = String(key);
  const low = (t) => /^[A-Z][a-z]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t, up = (t) => t && t[0].toUpperCase() + t.slice(1);
  const own = (k) => (F[k] && k.includes("_") ? F[k][0] : null);
  if (_ODD[key]) return _ODD[key]; if (own(key)) return own(key);
  let w = key.replace(/(^|_)v(\d+)_(\d+)(?=_)/, "$1v$2.$3").replace(/(\d+)_(\d)(?=[vV](_|$))/, "$1.$2").replace(/(\d)rad_s(?=_|$)/, "$1rad/s").split("_"); // "4_8V" is 4.8 V
  for (let i = 1; i < w.length - 1; i++) { const l = own(w.slice(i).join("_")); if (l) return up(w.slice(0, i).map((x) => (_Q[x] ? x : _TOK[x] || x)).join(" ")) + ": " + low(l); }
  const u0 = _unit(unit), same = (x) => _TU[x] && (u0 === _TU[x] || u0.startsWith(_TU[x] + " ") || u0.startsWith(_TU[x] + ",")); // the unit already stands after the value
  if (same("rpm") && w.includes("rpm") && !/speed|velocity/.test(key)) w[w.indexOf("rpm")] = "speed";
  w = w.filter((x, i) => !i || !same(x));
  const wound = (i) => /^(winding|option|dimension|type|version|variant|code)$/i.test(w[i - 1] || ""); // "winding_2P" is the maker's code, not 2 of anything
  return up(w.map((x, i) => { const m = !wound(i) && x.match(/^(\d+)(?:p(\d+))?(\.\d+)?([A-Za-z/]+)$/), u = m && _TU[m[4]];
    if (u) return `${i === w.length - 1 && (u === "V" || u === "°C") && !/^(at|to|from|and|under|over|x)$/.test(w[i - 1] || "at") ? "at " : ""}${m[1]}${m[2] ? "." + m[2] : m[3] || ""} ${u}`;
    return x === "L" && /H$/.test(u0) ? "inductance" : _Q[x] ? (_Q[x][1].test(u0) || (!i && _LEAD[x] && _LEAD[x].test(w[1] || "")) ? _Q[x][0] : x) : _TOK[x] || x; }).join(" ")); };
// how each estimated number was made, written out (a phone has no hover)
const estWhy = (e, told) => esc((told ? String(e.how).split(/\. (?=Km_motor from)/)[0] : String(e.how)).replace(/\bT_rated\b/g, "rated torque").replace(/\bKm_out\b/g, "Km at the output").replace(/\bKm_motor\b/g, "Km of the motor").replace(/√R_LL/g, "√R line to line").replace(/ \(RMS \d+ %\)/, "").replace(/\b\d(?:\.\d+)?e\+\d+\b/g, (x) => (+x).toLocaleString("en-US")));
const estHTML = (r, F) => { const L = Object.keys(r.est || {}).filter((k) => F[k] && isEst(r, k)); return L.length ? `<div class="esth"><b>≈ Estimated, not published</b>${L.map((k) => `<p><b>${F[k][0]}</b>, ${r.est[k].err_pct > 80 ? "rough, could be off by a factor of two" : `give or take ${r.est[k].err_pct} %`}: ${estWhy(r.est[k], L.includes("Km_motor"))}.</p>`).join("")}</div>` : ""; };
// doubts are sentences written at build time (actuators/reader.py); the ones that call a number wrong are red
const BAD_DOUBT = /disagree|implausible|don't fit|do not fit|contradict/i;
const ROUTE = { rfq: "quote only", official_store: "maker's shop", distributor: "distributor", manufacturer_store: "maker's shop", manufacturer_list: "maker's price list", direct_web: "maker's website", diy_bom: "parts list, build it yourself", bom_estimate: "estimated from a parts list", aliexpress: "AliExpress", taobao: "Taobao", forum_quote: "a price quoted on a forum" };
const srcList = (r) => (r.sources || []).filter((s, i, a) => s.url && a.findIndex((x) => x.url === s.url) === i);
function buyHTML(r) { // maker shop and distributors listed apart (owner 2026-11-26)
  const L = r.links || {}, m = L.maker_buy || [], d = L.distributors || [];
  if (!m.length && !d.length) return "";
  return `<details open><summary>Where to buy <span class="muted">${m.length + d.length}</span></summary><div>
    ${m.length ? `<div class="shoph">Maker</div>${m.map(shopRow).join("")}` : ""}${d.length ? `<div class="shoph">Distributors</div>${d.map(shopRow).join("")}` : ""}</div></details>`;
}

function detail(r) { // one detail view for actuators and motors; per-tab parts come from TAB (fields.js)
  const el = $("detail");
  if (!r) { if (GRP.on && S.grp && GRP.panel()) return; el.innerHTML = groupPanel(); bindGroupPanel(); return; }
  const part = (isAct(r) || (S.mshard && isMotor(r))) && !S.full.has(r); // detail shard not here yet: draw what we have, redraw when it lands
  if (part) loadDetail(r).then(() => S.sel === r && TAB[S.tab] && detail(r)).catch(() => { const n = $("dLoad"); if (n) n.textContent = "details failed to load"; });
  const t = TAB[tabOf(r)], F = t.F, d = r.derived, doubts = r.doubts || [], ty = t.type.key(r), L = r.links || {};
  const rel = (r.lineage || []).filter((l) => l.confidence !== "ruled_out"), [evl, evc] = t.evidence(r);
  const all = Object.entries(F).filter(([k]) => k !== "n_fields" && k !== "km_agree" && k !== "km_off" && k !== "n_curves").map(([k, f]) => [f[0], f[2](r), f[1], isEst(r, k) ? r.est[k] : null]).filter((x) => x[1] != null)
    .map(([l, v, u, e]) => `<dt>${l}</dt><dd${e ? ` class="est" title="estimated ±${e.err_pct}%: ${esc(e.how)}"` : ""}>${e ? "≈ " : ""}${fmt(v, 4)} ${u}</dd>`).join("");
  el.innerHTML = `${detailBar(r)}${(window.photosHTML && photosHTML(r, "../actuators/")) || `<div class="hero">${imgOf(r) ? `<img src="${imgOf(r)}" alt="">` : `<div class="none">no picture</div>`}</div>`}
   <div><h2>${esc(r.name)}</h2><div class="sub">${esc(r.vendor)}${r.vendor_local ? " · " + esc(r.vendor_local) : ""}${r.made_in ? " · made in " + esc(madeKey(r)) : r.country ? " · company from " + esc(brandCC(r) ? ccName(brandCC(r)) : r.country) : ""}</div></div>
   <div class="pills"><span class="pill"${r.class_basis ? ` title="${esc(r.class_basis)}"` : ""}><span class="dot" style="background:var(${t.type.col(ty)})"></span>${esc(t.type.txt(ty))}${r.ratio ? " " + fmt(r.ratio) + ":1" : ""}</span>
     <span class="pill ${BUY_CLS[d.sourceability]}" title="${BUY_TIP[d.sourceability]}">${BUY[d.sourceability]}</span>
     <span class="pill ${drvOf(r)[1]}" title="${drvOf(r)[2]}">${drvOf(r)[0]}</span>${isAct(r) && d.driver ? `<span class="pill ${fwOf(r)[1]}" title="${esc((r.fw && r.fw.note) || fwOf(r)[2])}">${fwOf(r)[0]}</span>` : ""}${isAct(r) && d.sense ? `<span class="pill ${SENSE_TXT[d.sense][1]}" title="${SENSE_TXT[d.sense][2]}">${SENSE_TXT[d.sense][0]}</span>` : ""}<span class="pill ${holOf(r)[1]}" title="${holOf(r)[2]}">${holOf(r)[0]}</span>${isAct(r) ? `<span class="pill ${encOf(r)[1]}" title="${encOf(r)[2]}">${encOf(r)[0]}</span>` : ""}
     <span class="pill ${r.tier === "T4" ? "good" : "warn"}" title="${r.tier === "T4" ? "Two independent sources agree on its main numbers" : "Its numbers have not been matched against a second, independent source"}">${r.tier === "T4" ? "Two sources agree" : "Single source"}</span>
     ${isMotor(r) ? `<span class="pill ${evc.slice(2)}" title="How many separate ways to Km agree within 10 %; see Ways to Km under All specs">Km: ${esc(evl)}</span>` : ""}
     ${rel.length ? `<span class="pill" title="clone / white-label / shared parts">${rel.length} related</span>` : ""}</div>
   ${fitRow(r)}${window.TESTED && isAct(r) ? TESTED.html(r.id) : ""}${fomHTML(r)}<div class="tiles">${t.tiles.map(([k, big]) => etile(r, k, big)).join("")}</div>${estHTML(r, F)}
   ${part ? `<p class="hint" id="dLoad">Loading links, sources and specs…</p>` : ""}${goBtn(L.product, PK[L.product_kind] || "Product page")}
   ${curveHTML(r)}${propHTML(r)}${isMotor(r) ? dimsHTML(r) : ""}${buyHTML(r)}${window.linkedHTML ? linkedHTML(r.id) : ""}${window.progressHTML ? progressHTML(r) : ""}${riskHTML(r)}${coHTML(r)}${makerHTML(r)}${isMotor(r) ? tqHTML(r) : relHTML(r, rel)}
   <details><summary>All specs <span class="muted">${d.n_fields}</span></summary><div><dl class="kv">${all}${fwRow(r)}${kmRow(r)}${textSpecs(r, F)}</dl>${r.notes ? `<p class="muted">${esc(r.notes)}</p>` : ""}</div></details>
   ${doubts.length ? `<details><summary>Doubts <span class="pill ${doubts.some((x) => BAD_DOUBT.test(x)) ? "bad" : "warn"}">${doubts.length}</span></summary><ul class="doubts">${doubts.map((x) => `<li${BAD_DOUBT.test(x) ? ' class="bad"' : ""}>${esc(x)}</li>`).join("")}</ul></details>` : ""}
   <details><summary>Datasheets and sources <span class="muted">${srcList(r).length}</span></summary><div>${srcList(r).map((s) => `<div class="shop">${link(s.url, s.title || s.url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0])}<span class="muted">${esc(s.kind || "")}</span></div>`).join("")}</div></details>
   ${isMotor(r) ? `<button class="go" id="dBuild" title="motor + gearbox → predicted actuator">Build an actuator with this motor</button>` : ""}`;
  bindDetailBar(r);
  document.querySelectorAll(".rel.tq[data-mid]").forEach((x) => x.dataset.mid && (x.onclick = () => select(S.M.find((m) => m.id === x.dataset.mid))));
  if ($("dBuild")) $("dBuild").onclick = () => { S.buildMotor = r.id; location.hash = "#link"; };
}
function tqHTML(r) { // owner rule: every motor next to the nearest TQ ILM
  const q = r.tq_ref || {}; if (!q.name || /TQ/.test(r.vendor)) return "";
  const o = S.M.find((m) => m.name === q.name);
  return `<details open><summary>Next to TQ <span class="pill ${q.beats ? "good" : ""}">${q.beats ? "beats best" : "nearest OD"}</span></summary><div>
    <div class="rel tq" data-mid="${o ? esc(o.id) : ""}">${o ? thumb(o) : ""}<div>${esc(q.name)}<br><span class="muted">${esc((q.note || "").replace(/FoM1/g, "Thermal FOM"))}</span></div></div></div></details>`;
}
const curveHTML = (r) => ((r.ts_curve || []).length && window.tsCurveHTML ? `<details open><summary>Torque against speed</summary><div>${tsCurveHTML(r, isMotor(r) ? "shaft" : "output")}</div></details>` : "");
function propHTML(r) { // the maker's own propeller test, with the heat worked out from it (merit.km_test)
  const p = r.prop_test; if (!p || !(p.rows || []).length) return "";
  const n = (v, d = 3) => (typeof v === "number" ? fmt(v, d) : "–"), heat = ([, V, I, T, w]) => ([V, I, T, w].every((x) => typeof x === "number") ? V * I - (T * w) / 9.549 : null);
  return `<details><summary>Propeller test <span class="muted">${esc([p.prop, p.voltage_note].filter(Boolean).join(", "))}</span></summary><div><div style="overflow-x:auto"><table class="pt"><thead><tr><th>N·m</th><th>rpm</th><th>V</th><th>A</th><th title="electrical power in, less shaft power out: motor and speed controller together">Heat, W</th></tr></thead><tbody>${p.rows.map((x) => `<tr><td>${n(x[3])}</td><td>${n(x[4], 4)}</td><td>${n(x[1])}</td><td>${n(x[2])}</td><td>${n(heat(x))}</td></tr>`).join("")}</tbody></table></div><p class="muted">From the maker's data sheet. Heat is power in less power out, speed controller included.${p.note ? " " + esc(p.note) : ""}</p></div></details>`;
}
const kmRow = (r) => (r.km_ways && window.kmWaysHead ? `<dt>Ways to Km</dt><dd>${kmWaysHead(r.km_ways)}</dd><dd style="grid-column:1/-1">${kmWaysList(r.km_ways)}</dd>` : "");
const fitRow = (r) => (isAct(r) && r.fit && S.meta.fits ? `<p class="fitw${r.derived.fit === "yes" ? " ok" : ""}"><b>${esc((S.meta.fits[fitOf(r)] || [""])[0])}.</b> ${esc(r.fit.why)}${r.fit.url ? ` ${link(r.fit.url, "Source ↗")}` : ""}${r.fit.by ? " <small class=\"muted\">Sorted by rule, not read yet.</small>" : ""}</p>` : "");
const fwRow = (r) => { const d = r.derived; if (!isAct(r) || !d.driver) return ""; const w = r.fw; // the answer, the reason and where it stands
  return `<dt>Field weakening</dt><dd>${d.fw == null ? "not stated" : d.fw ? "yes" : "no"}${w ? `<br><small class="muted">${esc(w.note)}</small> ${link(w.url, "Source ↗")}` : ""}</dd>`; };
function textSpecs(r, F) { // non-plotted facts: bases, comms, IP, extra numbers, price breaks
  const bd = r.backdrivable == null ? null : (r.backdrivable ? "yes" : "no") + (r.backdrivable_cond ? ` (maker: “${r.backdrivable_cond}”)` : "");
  const t = [["Gear class", r.class_basis], ["Efficiency is", r.efficiency_cond], ["Backdrive torque is", r.T_backdrive_cond], ["Backdrivable", bd], ["Kt basis", r.Kt_basis], ["Resistance is", r.R_ohm == null ? null : r.R_basis_how === "terminal" ? "between the two terminals" : r.R_basis_how === "assumed" ? "line to line, assumed: the maker does not say" : { LL: "line to line", phase: "one phase" }[r.R_basis] || r.R_basis], ["Current basis", r.I_basis], ["Comms", r.comm], ["IP rating", r.ip_rating], ["Brake", r.brake == null ? null : r.brake === "none" || !r.brake ? "no" : r.brake === true ? "yes" : String(r.brake).replace(/_/g, " ")],
    ["Integration", (r.integration || []).map((x) => ({ encoder_motor: "motor encoder", encoder_output: "output encoder", can: "CAN" })[x] || String(x).replace(/_/g, " ")).join(", ")], ["Motor inside", r.motor_ref && r.motor_ref.motor_id], ["Price route", ROUTE[r.price_route] || r.price_route],
    ["Form factor", r.form_factor], ["Series", r.series], ["Topology", r.topology_full], ["Category", r.category], ["Status", r.status], ["Buying", r.buy_note],
    ["Lead time", r.lead_time],
    ["Price (orig.)", r.price_orig && r.price_currency_orig && r.price_currency_orig !== "USD" ? `${r.price_currency_orig} ${fmt(r.price_orig)}` : null]];
  return t.filter(([, v]) => v).map(([l, v]) => `<dt>${l}</dt><dd>${esc(v)}</dd>`).join("") +
    (r.specs_extra || []).map((e) => `<dt>${esc(specName(e.key, F, e.unit))}</dt><dd title="${esc(e.basis || "")}">${typeof e.value === "number" ? fmt(e.value, 4) : esc(e.value)} ${esc(e.unit || "")}</dd>`).join("") +
    (r.price_breaks || []).map((b) => `<dt>Price at ${esc(b.qty)}+</dt><dd>$${fmt(b.usd)}</dd>`).join("");
}
const _big = (v) => { const [k, u] = v >= 999.5e9 ? [1e12, " trillion"] : v >= 999.5e6 ? [1e9, " billion"] : [1e6, " million"]; return "$" + +(v / k).toPrecision(v / k >= 100 ? 3 : 2) + u; };
function coHTML(r) { // the company's size and money (common/renown.py), as on the other library pages
  const c = r.co && ((isMotor(r) ? S.meta.companies_motors : S.meta.companies) || {})[r.co]; if (!c) return "";
  const f = [c.units && `${c.units.toLocaleString("en-US")} ${c.units_what || "units"} shipped`, c.listed && "listed company", c.employees && `${c.employees.toLocaleString("en-US")} people`, ...(c.money || []).map(([l, v]) => `${_big(v)} ${l}`), c.founded && `founded ${c.founded}`].filter(Boolean).join(" · ");
  return `<details><summary>${esc(r.co)}, the company</summary><div>${c.why ? esc(c.why.replace(/\.?$/, ".")) + " " : ""}${f ? esc(f[0].toUpperCase() + f.slice(1)) + "." : ""}${c.url ? " " + link(c.url, "Source ↗") : ""}</div></details>`;
}
function riskHTML(r) { // what the supply chain risk adds up (actuators/supply_risk.py), largest cause first
  const x = isAct(r) && riskOf(r), w = r.risk_why; if (!x) return "";
  return `<details open><summary>Supply chain risk <span class="pill ${x[2]}">${r.derived.risk} of 100, ${x[1].toLowerCase()}</span></summary><div>${w ? `<dl class="kv">${w.map(([l, p, max, why, url]) => `<dt>${esc(l)}</dt><dd>${p} of ${max}</dd><dd style="grid-column:1/-1;text-align:left;font-weight:400"><small class="muted">${esc(why)}</small>${url ? " " + link(url, "Source ↗") : ""}</dd>`).join("")}</dl>` : ""}<p class="muted">${esc((S.meta.risk || {}).what || "")}</p></div></details>`;
}
function makerHTML(r) {
  const m = r.maker;
  if (!m) return "";
  return `<details><summary>Who makes it ${m.confidence ? `<span class="pill ${CONF_CLS[m.confidence] || ""}">${esc(m.confidence)}</span>` : ""}</summary><div><dl class="kv"><dt>Company</dt><dd>${esc(m.legal_entity_local || m.legal_entity || "—")}</dd><dt>HQ</dt><dd>${esc(m.hq || "—")}</dd><dt>Made in</dt><dd>${esc(r.made_in || "not stated")}</dd>${m.role ? `<dt>Role</dt><dd>${esc(m.role.replace(/_/g, " "))}</dd>` : ""}${r.price_route ? `<dt>Route</dt><dd>${esc(r.price_route)}</dd>` : ""}</dl></div></details>`;
}
function relHTML(r, rel) {
  const twins = S.twins[r.id] || (S.meta.clone_candidates || []).filter((p) => p.a === r.id || p.b === r.id);
  const item = (id, extra) => { const o = byId(id); return `<div class="rel" data-rid="${esc(id)}">${o ? thumb(o) : ""}<div>${esc(nameOf(id))}<br><span class="muted">${extra}</span></div></div>`; };
  if (rel.length) return `<details open><summary>Related</summary><div>${rel.map((l) => (l.members || []).filter((x) => x !== r.id).slice(0, 4).map((x) => item(x, `${esc(l.relation.replace(/_/g, " "))} · ${esc(l.confidence)}`)).join("")).join("")}</div></details>`;
  if (twins.length) return `<details><summary>Spec twins <span class="pill warn">unverified</span></summary><div>${twins.map((p) => item(p.a === r.id ? p.b : p.a, "same " + p.match.join(", "))).join("")}</div></details>`;
  return "";
}
function summary() {
  const D = TAB[S.tab].data(), n = (f) => D.filter(f).length, km = TAB[S.tab].F[TAB[S.tab].kmKey][2];
  return `<div class="tiles">${tile(S.tab === "motors" ? "Motors" : "Actuators", D.length, "", 1)}${tile("Buy by card", n((r) => r.derived.sourceability === 3), "", 1)}${tile("With price", n((r) => r.price_usd), "")}${tile("With Km", n((r) => km(r) != null), "")}${S.tab === "actuators" ? tile("Two sources", n((r) => r.tier === "T4"), "") + tile("In clone groups", n((r) => r.lineage_group), "") : tile("Km cross-checked", n((r) => (r.km_check || {}).cls === "good"), "") + tile("Hollow", n((r) => r.derived.hollow), "")}${tile("Factory known", n((r) => r.made_in), "")}${tile("Numbers / row", D.length ? D.map((r) => r.derived.n_fields).sort((a, b) => a - b)[D.length >> 1] : null, "median")}</div><p class="hint">Hover a point · click for details</p>`;
}

// ---------- Build one (motor + gearbox -> predicted actuator) ----------
// a picture clicked in the table, the detail or a related row: that record's full-size photos (mobile.js opens them)
window.picsFor = (img) => {
  const gi = img.closest("[data-gi]"); if (gi && S.gal) { const r = S.gal.rs[+gi.dataset.gi]; return r ? loadDetail(r).then((x) => (Array.isArray(x.photos) ? x.photos.map((p) => ({ ...p, url: photoURL("../actuators/", p.src) })) : null)) : null; }
  const row = img.closest("tr[data-id], [data-rid]"), rel = img.closest("[data-mid]");
  const rid = row && (row.dataset.id || row.dataset.rid), r = row ? byId(rid) || S.M.find((m) => m.id === rid) : rel && rel.dataset.mid ? S.M.find((m) => m.id === rel.dataset.mid) : img.closest(".hero") ? S.sel : null;
  return r ? loadDetail(r).then((x) => (Array.isArray(x.photos) ? x.photos.map((p) => ({ ...p, url: photoURL("../actuators/", p.src) })) : null)) : null;
};
const motorsForBuild = () => S.M.filter((m) => MF.Km[2](m) || m.T_peak_Nm).sort((a, b) => (a.vendor + a.name).localeCompare(b.vendor + b.name));
function linkHTML() {
  const ms = motorsForBuild(), inp = (id, l, v, st) => `<label>${l}<input class="in" id="${id}" type="number" value="${v}" step="${st}" min="0"></label>`;
  return `<div class="page"><h2>Motor + gearbox → actuator</h2><div class="build"><div>
    <label>Motor<select class="in" id="sm">${ms.map((m, i) => `<option value="${i}">${esc(m.vendor)} ${esc(m.name)}</option>`).join("")}</select></label>
    ${inp("sn", "Ratio N", 15, 0.5)}${inp("se", "Gear efficiency η", 0.85, 0.01)}${inp("sg", "Gearbox mass g", 250, 10)}${inp("sc", "Gearbox cost $", 0, 10)}</div>
    <div><div class="tiles" id="sout"></div><p class="hint" style="text-align:left;margin-top:10px">Shows on the Actuators chart as a dashed ◇</p></div></div>
    <details><summary>How it is computed</summary><div class="muted">T_out = T_motor · N · η. Km_out = Km · N · η (same copper loss; gear friction as a constant torque fraction). η, gearbox mass and cost are your inputs, not data. Motors are the Gemini base (T5).</div></details>
    <details><summary>Linking motors and actuators: proposal, open</summary><div class="muted"><ol style="margin:4px 0;padding-left:18px"><li>Actuators ÷ N appear on the Motors chart (hollow rings).</li><li>The motor inside is named only on evidence: vendor statement, same frame, teardown.</li><li>Any motor × N × η → predicted actuator (this calculator).</li><li>Compare within gear type, never across.</li></ol></div></details></div>`;
}
function bindLink() {
  const ms = motorsForBuild(), pick = ms.findIndex((m) => (S.buildMotor ? m.id === S.buildMotor : /70x18/.test(m.name))); if (pick >= 0) $("sm").value = pick;
  const upd = () => { const m = ms[+$("sm").value], N = +$("sn").value, e = +$("se").value, gm = +$("sg").value, gc = +$("sc").value;
    const Km = MF.Km[2](m), T = m.T_peak_Nm ? m.T_peak_Nm * N * e : null, mass = m.mass_g ? m.mass_g + gm : null, price = m.price_usd ? m.price_usd + gc : null;
    S.ghost = { id: "ghost", name: `${m.name} × ${N}:1`, vendor: m.vendor, ratio: N, OD_mm: m.OD_mm, mass_g: mass, T_peak_Nm: T, T_rated_Nm: m.T_rated_Nm ? m.T_rated_Nm * N * e : null, price_usd: price,
      derived: { Tpk_per_kg: T && mass ? T / (mass / 1000) : null, usd_per_Nm: T && price ? price / T : null, Km_out: Km ? Km * N * e : null, T_motor_side_Nm: m.T_peak_Nm } };
    const g = S.ghost, W = g.derived.Km_out && g.T_rated_Nm ? (g.T_rated_Nm / g.derived.Km_out) ** 2 : null;
    $("sout").innerHTML = tile("Peak", T, "N·m", 1) + tile("Mass", mass, "g", 1) + tile("Density", g.derived.Tpk_per_kg, "N·m/kg") + tile("Km out", g.derived.Km_out, "N·m/√W") +
      tile("Price", price, "$") + tile("Cost", g.derived.usd_per_Nm, "$/N·m") + tile("Loss at rated", W, "W"); };
  ["sm", "sn", "se", "sg", "sc"].forEach((id) => $(id).addEventListener("input", upd)); upd();
}

// ---------- Sources ----------
function sourcesHTML() {
  const motors = SHOWN[0] === "motors", vend = {}; (motors ? S.M : S.A).forEach((r) => (vend[r.vendor] = (vend[r.vendor] || 0) + 1));
  let L = (S.more.lineage_links || []).map((l) => ({ ...l })); // de-duplicated by the builder (explorer_data.py), same key as below
  if (!S.more.lineage_links) S.A.forEach((r) => (r.lineage || []).forEach((l) => { const k = JSON.stringify(l.members) + l.relation; if (!L.some((x) => x.k === k)) L.push({ ...l, k }); }));
  const order = { confirmed: 0, likely: 1, suspected: 2, unknown: 3, ruled_out: 4 }; L.sort((a, b) => (order[a.confidence] ?? 5) - (order[b.confidence] ?? 5));
  const mem = (id) => { const o = byId(id); return `<div class="rel" data-rid="${esc(id)}">${o ? thumb(o) : ""}<span>${esc(nameOf(id))}</span></div>`; };
  // who the records come from, and which brands sell the same machine. How the search was run stays in COVERAGE.md.
  return `<div class="page"><div class="twocol"><div><h2>Makers and sellers</h2><p class="muted">Open a record to see its datasheets and sources.</p>
  <table><thead><tr><th>Name</th><th class="n">Records</th></tr></thead><tbody>${Object.entries(vend).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([v, n]) => `<tr><td>${esc(v)}</td><td class="n">${n.toLocaleString("en-US")}</td></tr>`).join("")}</tbody></table></div>
  ${motors ? "" : `<div><h2>Clones and white labels</h2><table><tbody>${L.map((l) => `<tr><td><span class="pill ${CONF_CLS[l.confidence] || ""}">${esc(l.relation.replace(/_/g, " "))} · ${esc(l.confidence)}</span>${l.made_in ? `<div class="muted" style="margin-top:3px">${esc(l.made_in)}</div>` : ""}</td><td>${(l.members || []).map(mem).join("")}</td></tr>`).join("")}</tbody></table></div>`}</div></div>`;
}
function render(keep) {
  const chartTab = !!TAB[S.tab];
  panes();
  $("filters").hidden = !chartTab; $("side").hidden = !chartTab;
  $("main").style.gridTemplateColumns = chartTab ? "" : "minmax(0,1fr)";
  const c = $("center");
  if (chartTab) {
    c.style.display = "";
    if (!$("svg")) c.innerHTML = `<div class="lvl" id="lvl"></div><div class="fitnil" id="fitnil" role="status" hidden></div><div class="card chart" id="chart"><svg id="svg" role="img" aria-label="scatter plot"></svg><div class="legend" id="legend"></div><div class="tip" id="tip" hidden></div></div><div class="card" id="tablepane"><table id="tbl"></table></div><div class="card" id="agal"></div>`;
    c.dataset.view = S.view || "plot"; // which of the three views fills the centre (route() sets S.view)
    rail(); detail(keep ? S.sel : null); draw();
    return;
  }
  c.style.display = "block";
  if (S.tab === "sources" && !S.more) { // drops and lineage come in a second file, fetched the first time this tab opens
    c.innerHTML = loadingHTML(null, "Loading sources…");
    loadMore().then(() => S.tab === "sources" && render(), (e) => { c.innerHTML = `<div class="card page">sources failed to load: ${esc(e.message)}</div>`; });
    return;
  }
  c.innerHTML = `<div class="card" style="height:100%">${S.tab === "link" ? linkHTML() : sourcesHTML()}</div>`;
  if (S.tab === "link") bindLink();
  FIND && FIND.paint();
}
load().catch((e) => { $("stamp").textContent = "data failed to load: " + e.message; });
