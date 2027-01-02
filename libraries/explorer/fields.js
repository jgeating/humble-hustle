// Shared state, helpers, field tables and the per-tab config. Owner 2026-11-28: "The actuator and motor tabs
// should parallel each other more ... expand each of them to have all the capabilities of each other, and
// reuse code". Both tabs run one code path (app.js, sidebar.js, panels.js); everything that differs is here.
// Load order: colorscale, fields, app, sidebar, panels.
"use strict";
const $ = (id) => document.getElementById(id);
const S = { tab: "actuators", sel: null, sort: null, ghost: null, A: [], M: [], meta: {}, img: { by_id: {}, img: {} }, byId: new Map(), idx: new Map(), midx: new Map(), full: new WeakSet(), twins: {}, more: null, cs: null, pts: [], thr: { thr: null, held: false }, useEst: true };
// CSS variables are read thousands of times per draw (one per point); cache them, drop the cache when the theme changes
const CSSV = new Map();
const cssv = (v) => { let x = CSSV.get(v); if (x === undefined) CSSV.set(v, (x = getComputedStyle(document.documentElement).getPropertyValue(v).trim())); return x; };
const fmt = (v, d = 3) => v == null || Number.isNaN(v) ? "—" : Math.abs(v) >= 1000 ? Math.round(v).toLocaleString() : Number(v.toPrecision(d)).toString();
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const F_ = (label, unit, get, short) => [label, unit, get, short || label];
const isMotor = (r) => r && r.kind === "motor";
const isAct = (r) => r && !isMotor(r) && !!r.derived;
const tabOf = (r) => (isMotor(r) ? "motors" : "actuators");

// estimates (owner 2026-11-26) live in r.est[field] = {v, how, err_pct}; used only when the record has no own value
const withEst = (r, k, own) => own != null ? own : S.useEst && r.est && r.est[k] ? r.est[k].v : null;
const EST_OWN = { actuators: { Km_out: (r) => r.derived.Km_out, W_at_rated: (r) => r.derived.W_at_rated, Km_motor: (r) => r.derived.Km_motor_side },
                  motors: { Km: (r) => r.Km, W_at_rated: (r) => r.derived.W_at_rated } };
const isEst = (r, k) => { const o = r && r.derived && EST_OWN[tabOf(r)][k]; return !!(o && o(r) == null && S.useEst && r.est && r.est[k]); };

// ---------- types (gear class / motor topology) ----------
// gear class (actuators/gear_class.py, owner 2026-12-16: "No more QDD, instead, break planetary into single and dual stage")
const CLASS_COL = { "planetary, 1 stage": "--c-qdd", "planetary, 2+ stage": "--c-high", "planetary, stages unknown": "--c-pu", "strain-wave": "--c-sw", "cycloid": "--c-cyc",
  "spur": "--c-sp", "gear not stated": "--c-gx", "ratio unknown": "--none" };
const CLASS_TXT = { "planetary, 1 stage": "Planetary, 1 stage", "planetary, 2+ stage": "Planetary, 2+ stage", "planetary, stages unknown": "Planetary, stages not stated", "strain-wave": "Strain wave",
  "cycloid": "Cycloid", "spur": "Spur", "gear not stated": "Gear not stated", "ratio unknown": "Ratio not stated" };
const STAGE_BY = { stated: "stated by the maker", code: "from the model code", ratio: "from the ratio" };
const stageTxt = (r) => { const d = r.derived || {}; return d.stages ? `${d.stages} stage${d.stages > 1 ? "s" : ""} ${STAGE_BY[d.stages_by] || ""}`.trim() : ""; };
const TOPO_COL = { "Radial Frameless Inrunner": "--c-qdd", "Radial Slotless Frameless": "--c-sw", "Radial Frameless Outrunner": "--c-cyc", "Radial Housed DDR Torque": "--c-high",
  "Radial Housed Outrunner": "--warn", "Axial Flux (PCB Stator)": "--c-ref", "Axial Flux (Wound / Iron / Yokeless)": "--c-dd", "Radial Slotless Housed": "--good", "Miniature Coreless / Brushed DC": "--none" };
const TOPO_TXT = { "Radial Frameless Inrunner": "Frameless inrunner", "Radial Slotless Frameless": "Slotless frameless", "Radial Frameless Outrunner": "Frameless outrunner",
  "Radial Housed DDR Torque": "Housed DDR", "Radial Housed Outrunner": "Housed outrunner", "Axial Flux (PCB Stator)": "Axial PCB", "Axial Flux (Wound / Iron / Yokeless)": "Axial wound",
  "Radial Slotless Housed": "Slotless housed", "Miniature Coreless / Brushed DC": "Coreless / brushed" };

// ---------- buy, driver, hollow (same scale on both tabs) ----------
const BUY = ["No route", "RFQ", "Listed", "Card"], BUY_CLS = ["", "bad", "warn", "good"];
const BUY_TIP = ["no buying route found, OEM only or discontinued", "quote only", "listed price, no card checkout found", "buy by card today"];
const BUY_OP = [0.25, 0.45, 0.7, 0.95]; // fill opacity = how easy to buy (owner likes it; legend shows it)
const buyOp = (r) => r && r.derived && r.derived.sourceability != null ? BUY_OP[r.derived.sourceability] : 0.9;
const DRV = { true: ["Driver", "good", "motor driver built in"], false: ["No driver", "warn", "needs an external motor driver"], null: ["Driver ?", "", "not stated"] };
const drvOf = (r) => DRV[String(r.derived.driver ?? null)];
const HOL = { true: ["Hollow", "good", "through-bore"], false: ["Solid", "warn", "no through-bore"], null: ["Bore ?", "", "not stated"] };
const ENC = { true: ["2nd encoder", "good", "output-side encoder besides the motor one"], false: ["Motor encoder only", "warn", "no output-side encoder listed"], null: ["Encoder ?", "", "not stated"] };
// can the built-in driver do field weakening (owner 2026-12-25; rules with their sources in actuators/field_weakening.json)
const FW = { true: ["Field weakening", "good", "the built-in driver can do field weakening"], false: ["No field weakening", "warn", "the built-in driver cannot do field weakening"], null: ["Field weakening ?", "", "the maker does not say whether the built-in driver can do field weakening"] };
// does it fit a dexterous robot (owner 2027-01-01; actuators/robot_fit.py): the page opens on "yes", the other groups wait behind the filter
const fitOn = () => S.tab === "actuators" && !!S.meta.fits, fitAll = () => Object.keys(S.meta.fits || {}), fitOf = (r) => r.derived.fit || "unclear";
const SENSE_TXT = { in: ["Load sensing", "good", "a torque sensor, or a spring that measures load, is built in"], opt: ["Load sensing optional", "warn", "offered as an option or as a sister version: ask for it when you order"],
  sis: ["Sister version senses load", "", "this version has no load sensor; another version in the same family does"] };
const fwOf = (r) => (r.derived.driver ? FW[String(r.derived.fw ?? null)] : ["No driver, or not stated", "", "only joints with a built-in motor driver have an answer"]);
const encOf = (r) => ENC[String(r.derived.enc2 ?? null)];
const holOf = (r) => { const x = HOL[String(r.derived.hollow ?? null)]; return r.derived.hollow && r.derived.bore_any_mm ? [`Hollow Ø${fmt(r.derived.bore_any_mm)}`, x[1], x[2]] : x; };
// where it is made, as every list, label and colour says it: the countries by name; the city is under "Who makes it"
const madeKey = (r) => ((r.made_cc || []).length ? r.made_cc.map(ccName).join(" / ") : r.made_in || "Not stated");
const imgOf = (r) => r && r.id ? S.img.img[S.img.by_id[isMotor(r) ? "m:" + r.id : r.id]] || null : null;
const thumb = (r, cls = "") => { const i = imgOf(r); return i ? `<img class="${cls}" src="${i}" alt="" loading="lazy" decoding="async">` : `<span class="noim ${cls}">${cls === "agp" ? "No picture yet" : ""}</span>`; };

// country of manufacture (owner 2026-12-28): r.made_cc = the country codes behind "Made in", set by the builder; a factory
// nobody states is its own choice, told apart by where the brand is from, never passed off as made there
const _REG = (() => { try { return new Intl.DisplayNames(["en"], { type: "region" }); } catch (e) { return null; } })();
const ccName = (c) => { try { return (/^[A-Z]{2}$/.test(c) && _REG && _REG.of(c)) || c; } catch (e) { return c; } };
const brandCC = (r) => (String(r.country || "").match(/\b[A-Z]{2}\b/) || [""])[0];
const madeIn = (r) => ((r.made_cc || []).length ? r.made_cc : ["?" + brandCC(r)]);
const madeTxt = (v) => (v[0] !== "?" ? ccName(v) : v.length > 1 ? `${ccName(v.slice(1))} (brand only)` : "Not stated");
// supply chain risk, 0 to 100 (actuators/supply_risk.py): what it adds up is in the opened record
const RISK_LV = [["low", "Low", "good"], ["med", "Medium", "warn"], ["high", "High", "bad"]];
const riskOf = (r) => { const x = r.derived.risk, c = (S.meta.risk || {}).levels || [40, 60]; return x == null ? null : RISK_LV[x < c[0] ? 0 : x < c[1] ? 1 : 2]; };
// lists to filter by, beside the number fields: key -> [name, value(s) of a record, words for a value, note]
const CATF = {
  "c:made": ["Country of manufacture", madeIn, madeTxt, "Brand only: the company is from there, but no source says where the product is made."],
  "c:vendor": ["Company", (r) => r.vendor, (v) => v, ""],
  "c:country": ["Company's home country", (r) => brandCC(r) || "?", (v) => (v === "?" ? "Not stated" : ccName(v)), ""],
};

// ---------- field tables: key -> [label, unit, getter, short label] ----------
const own = (k) => (r) => r[k];
const der = (k) => (r) => r.derived[k];
const extra = (F, list) => list.forEach(([k, l, u]) => { if (!F[k]) F[k] = F_(l, u, own(k)); });
const AF = {
  T_peak_Nm: F_("Peak torque", "N·m", own("T_peak_Nm"), "Peak"), T_rated_Nm: F_("Rated torque", "N·m", own("T_rated_Nm"), "Rated"),
  mass_g: F_("Mass", "g", own("mass_g")), OD_mm: F_("Outer diameter", "mm", own("OD_mm"), "Ø"), L_mm: F_("Length", "mm", own("L_mm")),
  price_usd: F_("Price", "USD", own("price_usd")), usd_per_Nm: F_("Cost per peak N·m", "$/N·m", der("usd_per_Nm"), "$/N·m"),
  Tpk_per_kg: F_("Torque density", "N·m/kg", der("Tpk_per_kg"), "Density"), ratio: F_("Gear ratio", ":1", own("ratio"), "Ratio"),
  Km_out: F_("Output Km", "N·m/√W", (r) => withEst(r, "Km_out", r.derived.Km_out), "Km out"), W_at_rated: F_("Copper loss at rated", "W", (r) => withEst(r, "W_at_rated", r.derived.W_at_rated), "Copper loss"),
  Km_motor: F_("Motor Km", "N·m/√W", (r) => withEst(r, "Km_motor", r.derived.Km_motor_side), "Km motor"),
  Km_per_kg: F_("Output Km per kg", "N·m/√W/kg", der("Km_per_kg"), "Km/kg"), J_at_out: F_("Reflected inertia", "kg·m²", der("J_at_out"), "Reflected inertia"), J_motor: F_("Inertia at the motor", "kg·m²", der("J_motor"), "J motor"),
  FoM1: F_("Thermal FOM", "", der("FoM1"), "Thermal FOM"), FoM2: F_("Dynamics FOM", "", der("FoM2"), "Dynamics FOM"), FoM3: F_("Combined FOM", "", (r) => r.derived.FoM1 && r.derived.FoM2 ? r.derived.FoM1 * r.derived.FoM2 : null, "Combined FOM"),
  KmJ: F_("Km² / inertia (same at any gear ratio)", "1/s", der("KmJ"), "Km²/J"),
  n_curves: F_("Torque-speed curves on file", "", der("n_curves"), "Curves"), km_agree: F_("Ways to Km that agree", "", der("km_agree"), "Km ways"), km_off: F_("Ways to Km that disagree", "", der("km_off"), "Km off"),
  T_motor_side_Nm: F_("Motor-side peak torque", "N·m", der("T_motor_side_Nm"), "T ÷ N"), backlash_arcmin: F_("Backlash", "arcmin", own("backlash_arcmin")),
  speed_noload_rpm: F_("No-load speed", "rpm", own("speed_noload_rpm"), "Speed"), n_fields: F_("Numbers published", "count", der("n_fields"), "Specs"),
  risk: F_("Supply chain risk (0–100)", "", der("risk"), "Risk"),
};
extra(AF, [["width_mm", "Width", "mm"], ["height_mm", "Height", "mm"], ["bore_mm", "Bore", "mm"], ["T_peak_duration_s", "Peak duration", "s"], ["T_max_Nm", "Momentary maximum torque", "N·m"], ["T_stall_Nm", "Stall torque", "N·m"],
  ["T_backdrive_Nm", "Backdrive torque", "N·m"], ["speed_rated_rpm", "Rated speed", "rpm"], ["speed_max_rpm", "Max speed", "rpm"], ["efficiency_pct", "Efficiency", "%"],
  ["stiffness_Nm_per_arcmin", "Torsional stiffness", "N·m/arcmin"], ["J_out_kgm2", "Output inertia", "kg·m²"], ["J_rotor_kgm2", "Rotor inertia", "kg·m²"],
  ["load_axial_N", "Axial load", "N"], ["load_radial_N", "Radial load", "N"], ["load_moment_Nm", "Moment load", "N·m"], ["voltage_V", "Voltage", "V"],
  ["voltage_min_V", "Voltage min", "V"], ["voltage_max_V", "Voltage max", "V"], ["I_rated_A", "Rated current", "A"], ["I_peak_A", "Peak current", "A"],
  ["Kt_out_NmA", "Kt (output)", "N·m/A"], ["Kt_motor_NmA", "Kt (motor)", "N·m/A"], ["Kv_rpm_per_V", "Kv", "rpm/V"], ["R_ohm", "Resistance", "Ω"], ["L_mH", "Inductance", "mH"],
  ["pole_pairs", "Pole pairs", ""], ["power_rated_W", "Rated power", "W"], ["power_peak_W", "Peak power", "W"], ["encoder_motor_bits", "Motor encoder", "bit"],
  ["encoder_out_bits", "Output encoder", "bit"], ["control_rate_kHz", "Control rate", "kHz"], ["temp_max_C", "Max temperature", "°C"], ["temp_ambient_max_C", "Max ambient", "°C"],
  ["noise_dB", "Noise", "dB"], ["moq", "MOQ", "pcs"], ["lead_time_wk", "Lead time", "wk"], ["warranty_months", "Warranty", "months"]]);
const MF = {
  Km: F_("Km", "N·m/√W", (r) => withEst(r, "Km", r.Km)), Km_per_kg: F_("Km per kg", "N·m/√W/kg", der("Km_per_kg"), "Km/kg"),
  T_peak_Nm: AF.T_peak_Nm, T_rated_Nm: AF.T_rated_Nm, mass_g: AF.mass_g, OD_mm: AF.OD_mm, L_mm: AF.L_mm, price_usd: AF.price_usd,
  usd_per_Nm: AF.usd_per_Nm, Tpk_per_kg: AF.Tpk_per_kg, W_at_rated: F_("Copper loss at rated", "W", (r) => withEst(r, "W_at_rated", r.derived.W_at_rated), "Copper loss"),
  FoM1: F_("Thermal FOM", "", own("FoM1"), "Thermal FOM"), FoM2: F_("Dynamics FOM", "", own("FoM2"), "Dynamics FOM"), FoM3: F_("Combined FOM", "", own("FoM3"), "Combined FOM"),
  KmJ: AF.KmJ, Km_test: F_("Tested: torque per √watt lost", "N·m/√W", der("Km_test"), "Tested"), n_curves: AF.n_curves, km_agree: AF.km_agree, km_off: AF.km_off,
  n_fields: AF.n_fields,
};
extra(MF, [["bore_mm", "Bore (ID)", "mm"], ["L_stack_mm", "Stack length", "mm"], ["rotor_ID_mm", "Rotor inner diameter", "mm"], ["stator_ID_mm", "Stator inner diameter", "mm"], ["mag_gap_mm", "Rotor to stator gap", "mm"], ["Kt_motor_NmA", "Kt", "N·m/A"], ["Kt_catalog_NmA", "Kt (catalog)", "N·m/A"],
  ["R_ohm", "Winding resistance", "Ω"], ["R_phase_ohm", "Resistance (phase)", "Ω"], ["L_mH", "Inductance (line-line)", "mH"], ["pole_pairs", "Pole pairs", ""], ["Kv_rpm_per_V", "Kv", "rpm/V"], ["Ke_Vpk_krpm", "Ke", "V pk/krpm"], ["voltage_V", "Voltage", "V"],
  ["speed_noload_rpm", "No-load speed", "rpm"], ["pcb_layers", "PCB layers", ""], ["lead_time_wk", "Lead time", "wk"]]);

MF.J_rotor_kgm2 = F_("Rotor inertia", "kg·m²", (r) => r.derived.J_bad ? null : r.J_rotor_kgm2); // a doubted inertia stays off the charts; the record's doubts say why

// Axis and colour lists come in two groups (owner 2026-12-08, again 2026-12-16): Total (absolute amounts) and Specific
// (per kg, per $, per size, figures of merit, efficiencies). No common / uncommon split; each group sorted by rows with the field.
const FOMS = ["FoM1", "FoM2", "FoM3"]; // the three figures of merit, by these names everywhere (owner 2026-12-28)
const SPECIFIC = new Set(["usd_per_Nm", "Tpk_per_kg", "Km_per_kg", "FoM1", "FoM2", "FoM3", "KmJ", "Nm_per_usd", "kg_per_usd", "W_per_usd", "efficiency_pct", "risk"]);

// ---------- per-tab config ----------
const TQ_COL = (r) => /TQ/.test(r.vendor) ? ["TQ ILM", cssv("--bad")] : ["Other", cssv("--c-qdd")];
const TAB = {
  actuators: {
    F: AF, data: () => S.A, kmKey: "Km_out", noun: "actuators",
    type: { label: "Gear", key: (r) => r.derived.class, col: (k) => CLASS_COL[k] || "--none", txt: (k) => CLASS_TXT[k] || k, all: Object.keys(CLASS_COL) },
    presets: [["Km · reflected inertia", "J_at_out", "Km_out", 1, 1], ["Torque · mass", "mass_g", "T_peak_Nm", 1, 1], ["Cost · density", "Tpk_per_kg", "usd_per_Nm", 1, 1], ["Torque · size", "OD_mm", "T_peak_Nm", 0, 1], ["Km · mass", "mass_g", "Km_out", 1, 1], ["Dynamics FOM · thermal FOM", "FoM1", "FoM2", 1, 1], ["Combined FOM · mass", "mass_g", "FoM3", 1, 1], ["Price · torque", "T_peak_Nm", "price_usd", 1, 1]],
    cats: [["type", "Gear type"], ["src", "How to buy"], ["drv", "Motor driver"], ["fw", "Field weakening"], ["risk", "Supply chain risk"], ["hol", "Hollow bore"], ["enc", "Second encoder"], ["tier", "Evidence"], ["country", "Company's home country"], ["made", "Country of manufacture"], ["clone", "Clone group"]],
    evidence: (r) => r.tier === "T4" ? ["Two sources agree", "--good"] : ["Single source", "--warn"],
    clone: (r) => r.lineage_group ? [groupName(r.lineage_group), "g:" + r.lineage_group] : null,
    cols: ["img", "name", "type", "ratio", "OD_mm", "mass_g", "T_peak_Nm", "Tpk_per_kg", "price_usd", "usd_per_Nm", "Km_out", "FoM1", "FoM2", "FoM3", "src", "drv", "fw", "hol", "enc", "n_fields", "risk", "made"],
    tiles: [["T_peak_Nm", 1], ["price_usd", 1], ["mass_g"], ["OD_mm"], ["Tpk_per_kg"], ["usd_per_Nm"], ["Km_motor"], ["Km_out"], ["W_at_rated"]],
    size: "Ø40–130, 1–200 N·m only", hint: "hides anything wider, narrower, stronger or weaker",
  },
  motors: {
    F: MF, data: () => S.M, kmKey: "Km", noun: "motors",
    type: { label: "Topology", key: (r) => r.derived.class, col: (k) => TOPO_COL[k] || "--none", txt: (k) => TOPO_TXT[k] || k, all: Object.keys(TOPO_COL) },
    presets: [["Km · mass", "mass_g", "Km", 1, 1], ["Torque · size", "OD_mm", "T_peak_Nm", 0, 1], ["Km · price", "price_usd", "Km", 1, 1], ["Torque · mass", "mass_g", "T_peak_Nm", 1, 1], ["Thermal FOM · size", "OD_mm", "FoM1", 0, 1], ["Dynamics FOM · thermal FOM", "FoM1", "FoM2", 1, 1], ["Combined FOM · mass", "mass_g", "FoM3", 1, 1], ["Km · inertia", "J_rotor_kgm2", "Km", 1, 1]],
    cats: [["tq", "TQ vs rest"], ["type", "Topology"], ["src", "How to buy"], ["drv", "Motor driver"], ["hol", "Hollow bore"], ["tier", "Km check"], ["country", "Company's home country"], ["made", "Country of manufacture"], ["clone", "Category"]],
    evidence: (r) => { const k = r.km_check || {}; return [k.status ? k.status.replace(/_/g, " ") : "not checked", k.cls ? "--" + k.cls : "--none"]; },
    clone: (r) => r.category ? [r.category.replace(/ \(.*\)$/, ""), "c:" + r.category] : null,
    cols: ["img", "name", "type", "OD_mm", "L_mm", "mass_g", "Km", "Km_per_kg", "T_rated_Nm", "T_peak_Nm", "FoM1", "FoM2", "FoM3", "price_usd", "usd_per_Nm", "src", "hol", "n_fields", "made"],
    tiles: [["Km", 1], ["T_peak_Nm", 1], ["price_usd"], ["mass_g"], ["OD_mm"], ["L_mm"], ["Km_per_kg"], ["Tpk_per_kg"], ["usd_per_Nm"], ["W_at_rated"], ["T_rated_Nm"]],
    size: "Ø40–130 only", hint: "hides anything wider or narrower",
  },
};
const COL_LABEL = { ratio: "N", OD_mm: "Ø mm", L_mm: "L mm", mass_g: "g", T_peak_Nm: "Peak N·m", T_rated_Nm: "Rated N·m", Tpk_per_kg: "N·m/kg", price_usd: "USD",
  usd_per_Nm: "$/N·m", Km_out: "Km out", Km: "Km", Km_per_kg: "Km/kg", FoM1: "Thermal FOM", FoM2: "Dynamics FOM", FoM3: "Combined FOM", n_fields: "Specs", risk: "Supply risk", src: "Buy", drv: "Driver", fw: "Field weak.", hol: "Bore", enc: "2nd enc", made: "Made in", name: "Model" };
// lookups by id / group, built once after load (were a scan of every row per call: O(n²) when colouring by clone group)
const GN = new Map();
const groupName = (g) => { if (!GN.size) S.A.forEach((x) => x.lineage_group && (GN.get(x.lineage_group) || GN.set(x.lineage_group, new Set()).get(x.lineage_group)).add(x.vendor));
  const m = GN.get(g); return (m && [...m].slice(0, 3).join(" = ")) || g; };
const byId = (id) => S.byId.get(id);
const nameOf = (id) => { const r = byId(id); return r ? `${r.vendor} ${r.name}` : String(id).replace(/^vendor:/, "brand "); };
// hide / show whole groups from the sidebar (sidebar.js)
const GROUPS = {
  actuators: [["vendor", "Company", (r) => r.vendor], ["type", "Gear", (r) => CLASS_TXT[r.derived.class]], ["made", "Country of manufacture", (r) => madeKey(r)],
    ["country", "Company's home country", (r) => (brandCC(r) ? ccName(brandCC(r)) : r.country || "Not stated")], ["clone", "Clone group", (r) => (r.lineage_group ? groupName(r.lineage_group) : "No known twin")]],
  motors: [["vendor", "Company", (r) => r.vendor], ["type", "Topology", (r) => TOPO_TXT[r.derived.class] || r.derived.class], ["made", "Country of manufacture", (r) => madeKey(r)],
    ["country", "Company's home country", (r) => (brandCC(r) ? ccName(brandCC(r)) : r.country || "Not stated")], ["clone", "Category", (r) => (r.category ? r.category.replace(/ \(.*\)$/, "") : "?")], ["form", "Form factor", (r) => r.form_factor || "?"]],
};
const vDefault = (t) => ({ p: 0, color: "type", q: "", minSrc: 0, drv: "any", fw: "any", risk: "any", hol: "any", enc: "any", cad: "any", focus: false, fit: new Set(["yes"]), types: new Set(TAB[t].type.all),
  refd: true, hasKm: t === "motors", reflect: false, rng: {}, lim: [] }); // also what "Clear filters" goes back to (rail.js)
const V = {};
Object.keys(TAB).forEach((t) => (V[t] = vDefault(t)));
