// The open company, in the right pane: its two sales figures, who it sells to and buys from, factories, and where each thing was read.
// data/co/<id>.json = {files: [{by, date, ok, d: the research file}], a: actuator figures with their kind, h: the leading one, others: links other files give}
"use strict";
const PANEL = (() => {
  const { $, E, N, one, range, money, more, when, count, chip, kind, cc, lazy, FLAG, COUNT } = PAGE;
  const mine = (a, m, low) => money({ lo: m.ov ? a.low_usd : low(a, m), hi: a.high_usd, ov: m.ov }), total = (r) => (r.over ? more(r.usd) : r.low && r.high ? range(r.low, r.high) : one(r.usd)), plan = (on) => (on ? ` <span class="chip un">${FLAG.plan}</span>` : "");
  const CERT = ["Confirmed", "Press report", "A company's own claim", "Rumour", "Not confirmed"], CK = ["confirmed", "press", "claim", "rumour", "unsure"]; // unsure: the file calls it confirmed, its own words do not
  const AGENT = { claude: "Claude", chatgpt: "ChatGPT", gemini: "Gemini" };
  const web = (u) => (/^https?:\/\//.test(u || "") ? u : ""), host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return "source"; } };
  const src = (u, t) => (web(u) ? `<a class="src" href="${E(u)}" target="_blank" rel="noopener" title="${E(u)}">${E(t || host(u))} ↗</a>` : `<span class="mute sm">no link given</span>`);
  const txt = (s) => E(typeof s === "object" && s ? Object.values(s).filter((x) => typeof x === "string" || typeof x === "number").join(", ") : s).replace(/https?:\/\/[^\s<]+/g, (u) => `<a class="src" href="${u}" target="_blank" rel="noopener">source ↗</a>`);
  const cert = (i) => `<span class="cf c${i}">${CERT[i]}</span>`;
  const sec = (t, n, body, open) => (body ? `<details class="sec"${open ? " open" : ""}><summary>${t}${n ? ` <em>${n}</em>` : ""}</summary><div>${body}</div></details>` : "");
  const li = (head, rest, right = "") => `<div class="li"><div class="h">${head}${right ? `<span class="rt">${right}</span>` : ""}</div>${rest.filter(Boolean).map((x) => `<p>${x}</p>`).join("")}</div>`;
  let pick = 0, cur = "", seq = 0, led = null;
  // ---------- the two figures ----------
  const pct = (x) => x > 0 && x < 0.0005 ? "less than 0.1%" : `${+(x * 100).toFixed(x < 0.1 ? 1 : 0)}%`;
  function share(a) { if (a.share_low == null || a.share_high == null) return ""; return a.share_low <= 0 && a.share_high > 0 ? `at most ${pct(a.share_high)}`.replace("at most less", "less") : a.share_high - a.share_low < 0.005 ? pct(a.share_high) : `${pct(a.share_low)} to ${pct(a.share_high)}`; }
  function of(a, m, d, w) { // a share is only worth reading beside the total it is a share of
    const t = share(a), r = (d.revenue || [])[m.sb]; if (!t || !(a.high_usd > 0)) return "";
    if (!r) return `<p>${t} of ${w ? "another total than the one beside it" : "a total that is not published"}: see how it was ${a.basis === "estimate" ? "estimated" : "worked out"}</p>`;
    return w && w.i === m.sb ? `<p>${t} of the whole-company sales ${w.p ? "shown, which are only a part" : "shown"}</p>` : `<p>${t} of ${total(r)}${r.plan ? `, ${FLAG.plan}` : ""}: ${E(r.of)}, ${when(r.year, r.to, r.undated)}</p>`;
  }
  const said = (a, m) => (m.say ? `<p><b>${m.ends ? "The two ends count different things:" : "Mind:"}</b> ${E(m.say)}</p>` : "") + (a.note ? `<p>${E(a.note)}</p>` : "");
  function actuators(d, A, h, w, main) {
    const L = d.actuator_revenue || [], low = (a, m) => (m.f === "cap" ? 0 : a.low_usd || 0), full = (a, m) => `<div class="big">${a.high_usd > 0 ? mine(a, m, low) : "no figure found"}</div><p>${a.high_usd > 0 ? `${when(a.year, m.to)} ${chip(m.b, !(low(a, m) > 0))}` : `We found no published sales of its actuators on their own${a.year ? ` for ${E(a.year)}` : ""}. It may still sell some.`} <span class="chip kind" title="${E(kind(m.k)[1])}">${E(kind(m.k)[0])}</span></p><p><b>Covers:</b> ${E(a.covers)}</p>${said(a, m)}${of(a, m, d, w)}<p>${src(a.url)}</p><details class="how"><summary>${a.basis === "estimate" ? "How this was estimated" : "How this was worked out"}</summary>${E(a.method)}</details>`;
    const i = h ?? L.findIndex((a, j) => !["wide", "own", "part"].includes(A[j].f)), rest = L.map((a, j) => [a, A[j]]).filter((x, j) => j !== i); // the first that is a figure for its actuators
    const note = main != null && main !== i ? `<p class="sm"><b>Shown because of the kind ticked on the left.</b> The company's main figure is ${mine(L[main], A[main], low)}, ${E(kind(A[main].k)[0])}.</p>` : "";
    const mark = (m) => (FLAG[m.f] ? ` <span class="chip un">${FLAG[m.f]}</span>` : "");
    return [i < 0 ? `<div class="big">not known</div><p class="mute">${L.length ? "Only figures that count something else or a part: see “Other actuator figures” below." : "No published figure, and nothing to base an estimate on."}</p>` : full(L[i], A[i]) + (FLAG[A[i].f] ? `<p>${mark(A[i])}</p>` : "") + note, rest.map(([a, m]) => `<div class="li"><div class="h"><b>${a.high_usd > 0 ? mine(a, m, low) : "no figure found"}</b> ${when(a.year, m.to)} ${chip(m.b, a.high_usd > 0 && !(low(a, m) > 0))} <span class="chip kind">${E(kind(m.k)[0])}</span>${mark(m)}</div><p>${E(a.covers)}</p>${said(a, m)}<p>${src(a.url)}</p><details class="how"><summary>${a.basis === "estimate" ? "How this was estimated" : "How this was worked out"}</summary>${E(a.method)}</details></div>`).join("")];
  }
  const sum = (r) => `<b>${total(r)}</b> <span class="mute">${E(r.local || "")}</span>`;
  function whole(d, w) {
    const L = d.revenue || []; if (!L.length || !w) return [`<div class="big">not known</div><p class="mute">The company does not publish its sales, as far as we found.</p>`, ""];
    const r = L[w.i] || L[0];
    return [`<div class="big" style="font-weight:600">${total(r)}</div><p>${when(r.year, r.to, r.undated)} ${chip(r.basis)}${plan(r.plan)} ${r.scope === "group" ? `<span class="chip">whole group</span>` : ""}${w.p ? ` <span class="chip un">only a part of ${w.p === 2 ? "a year" : "it"}</span>` : ""}</p>${w.x ? `<p><b>The company that makes these actuators is not in this figure,</b> so do not set one against the other.</p>` : ""}${r.of ? `<p><b>Of:</b> ${E(r.of)}</p>` : ""}<p class="mute">${E(r.local || "")}</p>${r.note ? `<p>${E(r.note)}</p>` : ""}<p>${src(r.url)}</p>`,
      L.filter((x) => x !== r).map((x) => li(`${sum(x)} ${when(x.year, x.to, x.undated)} ${chip(x.basis)}${plan(x.plan)}`, [E(x.of), E(x.note), src(x.url)])).join("")];
  }
  // ---------- units, kept apart ----------
  function units(d) { return [["sold", "Sold"], ["made", "Made"], ["capacity", "Could make (capacity, not sales)"]].map(([k, l]) => { const L = (d.units || []).filter((u) => u.kind === k); return L.length ? `<p class="sub">${l}</p>${L.map((u) => li(`<b>${count({ n: u.n, ov: u.over })}</b> ${E(u.year || "")} ${chip(u.basis)}${u.old && !u.f ? ` <span class="chip un">old count</span>` : ""}${u.f ? ` <span class="chip un">${COUNT[u.f]}</span>` : ""}`, [E(u.what), E(u.note), src(u.url)])).join("")}` : ""; }).join(""); }
  // ---------- who sells to whom ----------
  const party = (x) => (x.refs || [["", x.name]]).map(([r, n]) => (r[0] === "@" && PAGE.BY[r.slice(1)] ? `<a class="go" href="${E(PAGE.hash({ id: r.slice(1) }))}" data-co="${E(r.slice(1))}">${E(n)}</a>` : `<b>${E(n)}</b>`)).join(", ") + (x.refs && x.refs.length === 1 && x.refs[0][1] !== x.name ? ` <span class="mute sm">written as “${E(x.name)}”</span>` : "");
  const deals = (L, what) => L.map((x) => li(party(x), [x.no ? `<b>Not a sale:</b> ${E(x.no)}` : "", x.deny ? `<span class="deny"><b>Denied:</b> ${E(x.deny)}</span>` : "", x.refs && x.refs.length > 1 ? `<span class="mute">One line names ${x.refs.length} firms; what follows is said of all of them together.</span>` : "", x[what] || x.note ? E(x[what]) : `<span class="mute">What was ${what === "buys" ? "sold" : "bought"} is not said.</span>`, E(x.note), `${x.no ? "" : cert(CK.indexOf(x.certainty))} ${x.year ? E(x.year) + " " : ""}${src(x.url)}`], [x.value ? E(x.value) : "", x.share ? `${pct(x.share)} of sales` : ""].filter(Boolean).join(", "))).join("");
  const sales = (L) => L.filter((x) => !x.no), apart = (L, what) => { const no = L.filter((x) => x.no); return no.length ? `<p class="sub">Not a sale: not counted, and not in the diagram</p>${deals(no, what)}` : ""; };
  function others(L, id, sell) { // what other companies' files say about this one
    return L.filter((e) => e[sell ? 0 : 1] === "@" + id).map((e) => { const o = PAGE.BY[e[8]]; return li(`<a class="go" href="${E(PAGE.hash({ id: o.id }))}" data-co="${E(o.id)}">${E(o.n)}</a>`, [e[13] ? `<span class="deny"><b>Denied:</b> ${E(e[13])}</span>` : "", E(e[2]), e[12] > 1 ? `<span class="mute">Said of ${e[12]} firms together.</span>` : "", E(e[11]), `${cert(e[3])} ${E(e[4] || "")} ${src(e[7])} <span class="mute sm">from that company's file${e[10] ? "" : ", which is unchecked"}</span>`]); }).join("");
  }
  // ---------- factories ----------
  const made = (L) => L.map((m) => `${N(m.n)} ${E(m.unit || "")}${m.year ? ` (${E(m.year)})` : ""} ${web(m.url) ? src(m.url) : ""}`).join("<br>");
  function factory(f) {
    const C = (s) => (f.capacity || []).filter((c) => c.status === s), list = (a) => (Array.isArray(a) ? a : a ? [a] : []).map(txt).join("; ");
    const mach = (f.machines || []).map((m) => (typeof m === "string" ? txt(m) : `${m.count ? `${N(m.count)} × ` : ""}${E([m.maker, m.model].filter(Boolean).join(" "))}${m.maker || m.model ? ", " : ""}${E(m.what)} ${web(m.url) ? src(m.url, "↗").replace("↗ ↗", "↗") : ""}`)).join("<br>");
    const use = f.utilisation == null ? "" : typeof f.utilisation === "number" ? `${pct(f.utilisation)} of capacity` : txt(f.utilisation);
    const kv = [["Place", E([f.address || f.city, cc(f.country)].filter(Boolean).join(", "))], ["Dedicated to", f.dedicated_to ? txt(f.dedicated_to) + (web(f.dedicated_to_url) ? " " + src(f.dedicated_to_url) : "") : ""], ["Really made", made(f.made_a_year || [])], ["Can make now", made(C("installed"))], ["Planned, or not reached yet", made(C("planned"))], ["How busy", use],
      ["Floor area", f.floor_m2 ? `${N(Math.round(f.floor_m2))} m²` : ""], ["Area", f.area_m2 ? `${N(Math.round(f.area_m2))} m², the source does not say if floor or land` : ""], ["Land", f.land_m2 ? `${N(Math.round(f.land_m2))} m²` : ""], ["Staff", f.staff ? N(f.staff) : ""], ["Opened", E(f.opened || "")], ["Building", f.owned === true ? "owned" : f.owned === false ? "rented" : ""], ["Makes", list(f.makes)], ["Made in-house", list(f.in_house)], ["Bought in", list(f.bought_in)], ["Machines", mach], ["Test equipment", list(f.test_equipment)], ["Certificates", list(f.certificates)], ["Investment", f.investment ? txt(f.investment) : ""], ["Note", f.note ? txt(f.note) : ""]].filter((x) => x[1]);
    return `<div class="fac" data-fac="${E(f.name || "")}"><h4>${E(f.name || f.city || "Site, name not given")}</h4><dl class="kv">${kv.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl><p class="sm" style="margin:4px 0 0">${chip(f.basis)} ${src(f.url)}</p></div>`;
  }
  // ---------- the whole pane ----------
  function draw(j, r) {
    const f = j.files[pick] || j.files[0], d = f.d, lead = f === j.files[0], A = lead ? j.a : f.a, W = lead ? r.w : f.w, [a, a2] = actuators(d, A, lead ? lit(r) : null, W, lead ? j.h : null), [w, w2] = whole(d, W);
    const oc = others(j.others, r.id, true), os = others(j.others, r.id, false), C = d.customers || [], P = d.suppliers || [], B = d.business || [];
    const files = j.files.length > 1 ? `<div class="note"><b>Two files cover this company.</b> Both are kept; the page's figures come from the first. ${j.files.map((x, i) => `<button type="button" data-file="${i}" aria-pressed="${x === f}">${E(AGENT[x.by] || x.by)}, ${x.ok ? "checked" : "unchecked"}${j.files.filter((y) => y.by === x.by).length > 1 ? ` (${i + 1})` : ""}</button>`).join(" ")}</div>` : "";
    return `<div class="pbar"><button type="button" data-dia>See who it sells to</button><button type="button" data-shut aria-label="Close this company">Close</button></div><h2>${E(r.n)}</h2><p class="mute" style="margin:2px 0 8px">${E([r.ln !== r.n && r.ln, cc(r.c), r.p && `${r.p.ov ? "over " : ""}${N(r.p.n)} people${r.p.g ? ` in the whole group${r.p.g === "whole group" ? "" : ` (${r.p.g})`}` : ""}`].filter(Boolean).join(" · "))}${r.p && r.p.url ? " " + src(r.p.url) : ""}</p>
      ${f.ok ? "" : `<div class="note"><b>Not checked yet.</b> ${E(AGENT[f.by] || f.by)} collected this on ${E(f.date)}; nobody has compared it with its sources${f.stale ? " since it was changed" : ""}.</div>`}${r.o ? `<div class="note"><b>Do not add these sales to the other company's.</b> ${r.o.map(([o, inn, as]) => `${inn ? `They are also inside ${as ? `${E(as)}, the figure shown for` : "those of"}` : "They include those of"} <a class="go" href="${E(PAGE.hash({ id: o }))}" data-co="${E(o)}">${E(PAGE.BY[o].n)}</a>.`).join(" ")}</div>` : ""}${r.up && lead ? `<div class="note"><b>The actuator figure is larger than the whole company's.</b> One of the two is wrong, or covers only a part.</div>` : ""}${files}<p style="font-size:14px">${E(d.summary)}</p>${r.mk && j.market ? `<p class="mk${r.mk === "no" ? "" : " ok"}"><b>${E((PAGE.D.meta.markets[r.mk] || [""])[0])}.</b> ${E(j.market.why)}${j.market.url ? " " + src(j.market.url) : ""}</p>` : ""}
      <div class="two"><div class="tile act"><h3>Actuator sales a year</h3>${a}</div><div class="tile who"><h3>Whole-company sales a year</h3>${w}</div></div>
      ${sec("Other actuator figures", (a2.match(/class="li"/g) || []).length, a2)}${sec("Other whole-company figures", (d.revenue || []).length - 1, w2)}${sec("Units", (d.units || []).length, units(d), true)}
      ${sec("Who buys from it", sales(C).length || "", deals(sales(C), "buys") + (oc ? `<p class="sub">Named as its customers' supplier in other files</p>${oc}` : "") + apart(C, "buys"), true)}${sec("Who supplies it", sales(P).length || "", deals(sales(P), "sells") + (os ? `<p class="sub">Named as a customer in its suppliers' files</p>${os}` : "") + apart(P, "sells"), true)}
      ${sec("Factories", (d.factories || []).length, (d.factories || []).map(factory).join(""), true)}
      ${sec("Business facts", B.length, B.map((b) => li(`<span>${E(b.fact)}</span>`, [`${b.year ? E(b.year) + " " : ""}${src(b.url)}`])).join(""))}
      ${sec("Products", (d.products || []).length, (d.products || []).map((p) => li(`<b>${E(p.family)}</b>`, [E(p.models), p.price ? `Price: ${E(p.price)}` : "", E(p.note), src(p.url)])).join(""))}
      ${sec("What users say", "opinions, not facts", (d.opinions || []).map((o) => li(`<span>“${E(o.says)}”</span>`, [E(o.topic), txt(o.note || ""), `Opinion${o.where ? `, ${E(o.where)}` : ""} ${src(o.url)}`])).join(""))}
      ${sec("Shop pages", (d.shops || []).length, (d.shops || []).map((s) => li(`<b>${E(s.site)}</b> ${E(s.name || "")}`, [E(s.facts), E(s.note), src(s.url)])).join(""))}
      ${sec("Documents read", (d.documents || []).length, (d.documents || []).map((x) => li(`<span>${E(x.title)}</span>`, [E(x.note), `${x.read === false ? "found, not read " : ""}${src(x.url)}`])).join(""))}
      ${sec("Looked for and not found", (d.searched || []).length, (d.searched || []).map((s) => li(E(s.looked_for), [])).join(""))}
      ${sec("Researcher's notes", "", d.notes ? `<p>${txt(d.notes)}</p>` : "")}<p class="mute sm">Collected by ${E(AGENT[f.by] || f.by)} on ${E(f.date)}. Sales in other currencies are converted to US dollars. A year is the one the business year ends in.</p>`;
  }
  const intro = () => `<div class="intro"><h2>How to read this</h2><ul><li><b>Actuator sales</b> and <b>whole-company sales</b> are always two figures. A car-parts giant can sell $40B and almost no actuators.</li><li>An <span class="chip est">estimated</span> figure is a range. Open the company to see how it was worked out.</li><li>The figures cover <b>different things</b>: whole robot joints, bare gears, motors with drives. Pick a kind on the left before comparing.</li><li>A range marked <span class="chip est">ends count different things</span> was added up from published parts. Its low end is the narrow count.</li><li><b>The year</b> is the one the business year ends in: April 2025 to March 2026 is 2026.</li><li><span class="chip un">a target or forecast</span> was announced, not sold. It never stands in front of real sales of a full year.</li><li><span class="chip un">unchecked</span> means nobody has compared the file with its sources yet.</li></ul>
    <p>Click a company to see its customers, suppliers and factories, each with its source.</p></div>`;
  const lit = (r) => { const a = PAGE.fig(r); return a ? r.a.indexOf(a) : r.h ?? null; }; // the figure its row shows: with a kind ticked, the one of that kind
  function sync() { if (cur && led !== lit(PAGE.BY[cur])) show(cur, pick); }
  async function show(id, file = 0) {
    const el = $("#pane"), me = ++seq; if (!id) { cur = ""; el.innerHTML = intro(); return; }
    const r = PAGE.BY[id]; if (cur !== id) { el.innerHTML = `<h2>${E(r.n)}</h2><p class="mute">Loading…</p>`; }
    let j; try { j = await lazy(`data/co/${encodeURIComponent(id)}.json`); } catch (e) { if (me === seq) el.innerHTML = `<h2>${E(r.n)}</h2><p>This company's file could not be loaded. ${E(e.message)}</p>`; return; }
    if (me !== seq) return; pick = file; led = lit(r); el.innerHTML = draw(j, r); if (cur !== id) $("#right").scrollTop = 0; cur = id;
  }
  const close = () => { $("#right").classList.remove("up"); PAGE.go({ id: "" }); };
  $("#pane").addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if ("shut" in t.dataset) close(); else if ("dia" in t.dataset) { PAGE.go({ view: "links", who: "" }); $("#right").classList.remove("up"); } else if (t.dataset.file) show(cur, +t.dataset.file); });
  // a row of the factories table opens the company at that site
  async function site(id, name) { PAGE.open(id); await show(id); const f = [...document.querySelectorAll("#pane .fac")].find((x) => x.dataset.fac === name); if (f) { f.closest("details").open = true; f.scrollIntoView({ block: "start" }); f.classList.add("at"); } }
  return { show, sync, close, src, cert, CERT, site, host };
})();
