// Motor detail: the dimensions a housing and shaft are designed around, drawn to scale, with the maker's drawing and CAD
// (owner 2026-12-23). Data: r.dims from actuators/motor_dims.py, format in motors/DIMENSIONS.md. Loaded before panels.js.
"use strict";
const DIM_ROWS = [["stator_OD_mm", "Stator outer diameter"], ["stator_ID_mm", "Stator inner diameter"], ["rotor_OD_mm", "Rotor outer diameter"], ["rotor_ID_mm", "Rotor inner diameter"],
  ["mag_gap_mm", "Gap between them, one side"], ["air_gap_mm", "Air gap, as the maker states it"], ["stack_L_mm", "Iron length"], ["stator_L_mm", "Stator length with windings"], ["rotor_L_mm", "Rotor length"],
  ["winding_OD_mm", "Windings, outer diameter"], ["winding_ID_mm", "Windings, inner diameter"], ["axial_offset_mm", "Rotor offset along the shaft"], ["concentricity_mm", "Concentricity needed"]];
const DIM_G = [["stator_mass_g", "Stator mass", "g"], ["rotor_mass_g", "Rotor mass", "g"], ["rotor_inertia_kgm2", "Rotor inertia", "kg·m²"]];
const ACCESS = { open: "download", form: "asks for your details", login: "needs an account", rfq: "on request" };

// Front view and section, one scale, shaft horizontal. Hatched stator iron, solid rotor, light end windings.
function dimsSVG(d) {
  const so = d.stator_OD_mm, si = d.stator_ID_mm, ro = d.rotor_OD_mm, ri = d.rotor_ID_mm; if (!(so && si && ro && ri)) return "";
  if (ro >= si && ri <= so) return `<p class="muted">The rotor has steel on both sides of the winding, so its two diameters enclose the stator. No drawing: the maker's numbers do not say where the slot between the two rings sits.</p>`;
  const D = Math.max(so, ro), Ls = d.stator_L_mm || d.stack_L_mm, Li = d.stack_L_mm || null, Lr = d.rotor_L_mm || Li || Ls; if (!Ls) return "";
  const L = Math.max(Ls, Lr), H = 150, k = Math.min(H / D, 150 / L), R = D / 2 * k, cy = 14 + R, x0 = R + 6, sx = x0 + R + 34 + Math.max(0, 26 - L * k / 2), W = sx + L * k / 2 + Math.max(L * k / 2 + 8, 30), c = (x) => +x.toFixed(2);
  const ring = (o, i, f) => `<path fill-rule="evenodd" d="M${c(x0 - o * k / 2)} ${cy}a${c(o * k / 2)} ${c(o * k / 2)} 0 1 0 ${c(o * k)} 0a${c(o * k / 2)} ${c(o * k / 2)} 0 1 0 ${c(-o * k)} 0ZM${c(x0 - i * k / 2)} ${cy}a${c(i * k / 2)} ${c(i * k / 2)} 0 1 0 ${c(i * k)} 0a${c(i * k / 2)} ${c(i * k / 2)} 0 1 0 ${c(-i * k)} 0Z" ${f}/>`;
  const st = 'fill="url(#dh)" stroke="var(--c-qdd)"', rt = 'fill="color-mix(in srgb, var(--c-cyc) 55%, transparent)" stroke="var(--c-cyc)"', wd = 'fill="color-mix(in srgb, var(--c-qdd) 14%, transparent)" stroke="var(--c-qdd)" stroke-dasharray="3 2"';
  const cx = sx + L * k / 2, bar = (o, i, l, f) => [-1, 1].map((s) => `<rect x="${c(cx - l * k / 2)}" y="${c(s < 0 ? cy - o * k / 2 : cy + i * k / 2)}" width="${c(l * k)}" height="${c((o - i) / 2 * k)}" ${f}/>`).join("");
  const ends = Li && Ls > Li ? bar(d.winding_OD_mm || so, d.winding_ID_mm || si, Ls, wd) : "";
  return `<svg class="dsvg" viewBox="0 0 ${c(W)} ${c(2 * R + 42)}" role="img" aria-label="Front view and section of the stator and rotor, to scale"><defs><pattern id="dh" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="var(--panel)"/><path d="M0 0V5" stroke="var(--c-qdd)" stroke-width="1.6"/></pattern></defs>
    ${ring(so, si, st)}${ring(ro, ri, rt)}${ends}${bar(so, si, Li || Ls, st)}${bar(ro, ri, Lr, rt)}
    <path d="M${c(sx - 8)} ${cy}H${c(W)}" stroke="var(--muted)" stroke-dasharray="9 3 2 3" stroke-width=".8"/>
    <text x="${c(x0)}" y="${c(2 * R + 32)}" text-anchor="middle">Ø${fmt(D, 4)}</text><text x="${c(cx)}" y="${c(2 * R + 32)}" text-anchor="middle">${fmt(L, 4)} mm</text></svg>
    <p class="muted dkey"><i style="background:var(--c-qdd)"></i>stator <i style="background:var(--c-cyc)"></i>rotor${ends ? " · dashed: end windings" + (d.winding_OD_mm || d.winding_ID_mm ? "" : ", drawn as tall as the iron because the maker gives no size") : ""} · to scale, drawn from the numbers below, rotor centred</p>`;
}
function dimsHTML(r) {
  const d = r.dims; if (!d) return "";
  const src = (k) => { const u = (d.src || {})[k], h = { drawing: "read off the drawing", cad: "measured in the CAD file" }[(d.how || {})[k]]; return u ? ` <a href="${esc(u)}" target="_blank" rel="noopener" title="${esc(h || "source")}">↗</a>` : ""; };
  // a tolerance belongs to the diameter it names: on an outer-rotor motor the stator is held by its bore and the rotor by its outside
  const outer = d.rotor_OD_mm > d.stator_OD_mm, fits = {}, loose = [];
  for (const [k, od, id, l] of [["stator_fit", "stator_OD_mm", "stator_ID_mm", "Stator fit"], ["rotor_fit", "rotor_OD_mm", "rotor_ID_mm", "Rotor fit"]]) { const t = d[k]; if (!t) continue;
    const at = !outer ? (k === "stator_fit" ? od : id) : /^OD\b/.test(t) ? od : /^ID\b/.test(t) ? id : null; if (at && d[at] != null) fits[at] = t; else loose.push([l, t]); }
  const row = ([k, l]) => d[k] == null ? "" : `<dt>${l}</dt><dd>${fmt(d[k], 5)} mm${src(k)}${fits[k] ? `<br><span class="muted">${esc(fits[k])}</span>` : ""}</dd>`;
  const txt = [...loose, ["Mounting", d.mounting], ["Leads", d.leads], ["Position sensor", d.sensor]].filter((x) => x[1]).map(([l, v]) => `<p class="dtx"><b>${l}:</b> ${esc(v)}</p>`).join("");
  const body = DIM_ROWS.map(row).join("") + DIM_G.map(([k, l, u]) => d[k] == null ? "" : `<dt>${l}</dt><dd>${fmt(d[k], 4)} ${u}${src(k)}</dd>`).join("");
  const cad = (d.cad || []).filter((c) => c.url && c.access !== "none"), F = { step: "STEP", stp: "STEP", iges: "IGES", igs: "IGES", dxf: "DXF", dwg: "DWG", sldprt: "SolidWorks", zip: "CAD zip" };
  const btn = cad.map((c) => `<a class="go" href="${esc(c.access === "open" ? c.url : c.page || c.url)}" target="_blank" rel="noopener" title="${esc(c.covers || "")}">${esc(F[String(c.format || "").toLowerCase()] || "CAD")} model, ${ACCESS[c.access] || ""} ↗${cad.length > 1 && c.covers ? `<small>${esc(c.covers)}</small>` : ""}</a>`).join("")
    + (d.drawing || []).map((c) => `<a class="go" href="${esc(c.url)}${c.pdf_page && /\.pdf/i.test(c.url) ? "#page=" + c.pdf_page : ""}" target="_blank" rel="noopener">Maker's drawing${c.pdf_page ? ", page " + esc(c.pdf_page) : ""} ↗${d.drawing.length > 1 && c.what ? `<small>${esc(c.what)}</small>` : ""}</a>`).join("");
  const own = { OD_mm: Math.max(d.stator_OD_mm || 0, d.rotor_OD_mm || 0), L_mm: Math.max(d.stator_L_mm || 0, d.rotor_L_mm || 0), bore_mm: d.rotor_ID_mm };
  const dis = Object.keys(own).filter((k) => (d.flags || []).includes("differs_from_file:" + k) && own[k] && r[k] && Math.abs(own[k] - r[k]) > 0.02 * r[k]);
  const say = { OD_mm: "outer diameter", L_mm: "length", bore_mm: "bore" }, note = [dis.filter((k) => k !== "bore_mm"), dis.filter((k) => k === "bore_mm")].map((g, i) => g.length ? `The ${g.map((k) => say[k]).join(" and ")} further up ${g.length > 1 ? "come" : "comes"} from the data sheet and ${g.length > 1 ? "differ" : "differs"} from these numbers; allow for the ${i ? "smaller" : "larger"} one.` : "").filter(Boolean).join(" ");
  return `<details open class="dims"><summary>Dimensions and CAD</summary><div>${dimsSVG(d)}${btn}${body ? `<dl class="kv">${body}</dl>` : ""}${txt}
    ${cad.length ? "" : `<p class="muted">No CAD file found on the maker's site.</p>`}${note ? `<p class="muted">${esc(note)}</p>` : ""}</div></details>`;
}
