"""Motor records shaped like actuator records, so the explorer runs one code path for both tabs
(owner 2026-11-28: "The actuator and motor tabs should parallel each other more ... expand each of them to
have all the capabilities of each other").

compact(src_path) -> list of motor dicts with the actuator field names where the meaning is the same
(OD_mm, bore_mm, mass_g, T_peak_Nm, Kt_motor_NmA, R_ohm + R_basis, J_rotor_kgm2, ...), plus `sources`,
`field_src`, `derived` (sourceability, driver, hollow, densities, n_fields), `km_check`, `tq_ref`.
attach_estimates(motors) adds r["est"]["Km"] / ["W_at_rated"] from a size fit over similar motors.
Every number is read as-is from the Gemini motor base (T5, not re-verified); only derived ratios are computed.
"""
import json
import math
import os
import re

import estimate
from common import curves
from common.countries import codes  # one country style with the actuators: ISO codes

PARAMS = {  # Gemini parameter key -> record field (actuator SCHEMA names where they mean the same)
    "OD_mm": "OD_mm", "ID_mm": "bore_mm", "L_mm": "L_mm", "L_core_stack_mm": "L_stack_mm", "mass_g": "mass_g",
    "T_nom_Nm": "T_rated_Nm", "T_pk_Nm": "T_peak_Nm", "Kt_Nm_per_A": "Kt_motor_NmA", "Kt_catalog_Nm_per_A": "Kt_catalog_NmA",
    "R_LL_ohm": "R_ohm", "R_phase_ohm": "R_phase_ohm", "L_LL_mH": "L_mH", "J_kgm2": "J_rotor_kgm2",
    "pole_pairs": "pole_pairs", "KV_rpm_per_V": "Kv_rpm_per_V", "Ke_Vpk_per_krpm": "Ke_Vpk_krpm", "V_nom_V": "voltage_V",
    "n0_no_load_rpm": "speed_noload_rpm", "layers_total": "pcb_layers",
}
NUM_FIELDS = list(PARAMS.values()) + ["price_usd", "lead_time_wk", "Km", "FoM1", "FoM2", "FoM3"]
DRIVER_YES = re.compile(r"\bESC\b|driver|smart motor|servo drive|controller|CAN/RS485", re.I)
FRAMELESS = re.compile(r"frameless|\bRMD-FLO?\b|stator \+ rotor|ring kit", re.I)
NO_ROUTE = re.compile(r"OEM / NDA|proprietary|internal|custom reference|study|studies", re.I)
CHECK_OK = {"self_consistent": "good", "minor_discrepancy": "good", "single_path_flagged": "warn",
            "convention_mismatch_flagged": "bad", "insufficient_data": ""}


def _val(p):
    return p.get("val") if isinstance(p, dict) else p


def sourceability(m, s):
    """0 no route, 1 RFQ, 2 listed price, 3 card (same scale as actuators)."""
    if s.get("buy_with_credit_card"):
        return 3
    if s.get("price_usd"):
        return 2
    if NO_ROUTE.search(" ".join(str(x) for x in (s.get("hobby_accessibility"), m.get("status"), m.get("vendor_category")))):
        return 0
    return 1


def compact(src_path):
    if not os.path.exists(src_path):
        return []
    db = json.load(open(src_path, encoding="utf-8"))
    out = []
    for m in db["motors"]:
        p, c, s = m["parameters"], m.get("computed") or {}, m.get("sourcing") or {}
        ds, kv = m.get("datasheet_snapshot") or {}, m.get("km_validation") or {}
        r = {"kind": "motor", "id": m["id"], "name": m["name"], "vendor": m["manufacturer"], "country": codes(m.get("country")),
             "topology": m.get("topology_group"), "topology_full": m.get("topology"), "form_factor": m.get("form_factor"),
             "series": m.get("series"), "category": m.get("category"), "status": m.get("status"),
             "made_in": codes(s.get("country_of_origin")), "price_route": s.get("sourcing_tier"), "buy_note": s.get("hobby_accessibility"),
             "lead_time": s.get("lead_time_str"), "notes": s.get("notes"), "cc": s.get("buy_with_credit_card"),
             "watch": bool(m.get("is_watchlist")), "url": s.get("store_url"), "tier": "T5", "R_basis": "LL",
             "maker": {"legal_entity": s.get("vendor_name"), "hq": codes(s.get("country_of_origin")), "role": None, "confidence": None},
             "image_local": m.get("image_url"), "image_kind": m.get("image_kind")}
        srcs, fsrc = [], {}

        def src(u, kind):
            if not u or not u.startswith("http"):
                return None
            for i, x in enumerate(srcs):
                if x["url"] == u:
                    return i
            srcs.append({"url": u, "kind": kind})
            return len(srcs) - 1
        src(s.get("store_url"), "store")
        di = src(ds.get("external_url"), "datasheet")
        if ds.get("doc_name") and di is not None:
            srcs[di]["title"] = ds["doc_name"]
        for k, f in PARAMS.items():
            v = _val(p.get(k))
            if isinstance(v, (int, float)):
                r[f] = v
                i = src((p.get(k) or {}).get("external_url") if isinstance(p.get(k), dict) else None, "datasheet")
                if i is not None:
                    fsrc[f] = i
        r["price_usd"], r["lead_time_wk"] = s.get("price_usd"), s.get("lead_time_weeks")
        if r["price_usd"] is not None and srcs:
            fsrc["price_usd"] = 0
        for k in ("Km", "FoM1", "FoM2", "FoM3"):
            r[k] = c.get(k)
        r["sources"], r["field_src"], r["_buy"] = srcs, fsrc, sourceability(m, s)
        r["km_check"] = {"status": kv.get("consistency_status"), "badge": re.sub(r"&[a-zA-Z]+;", "", kv.get("status_badge") or ""),
                         "method": kv.get("selected_method_id"), "paths": kv.get("num_independent_paths"),
                         "max_pct": kv.get("max_discrepancy_pct"), "cls": CHECK_OK.get(kv.get("consistency_status"), "")}
        tq = m.get("tq_comparison") or {}
        r["tq_ref"] = {"name": tq.get("ref_motor"), "note": tq.get("note"), "beats": bool(tq.get("exceeds_fom1_best_at_od"))}
        r["flags"] = [f"Km check: {r['km_check']['status'].replace('_', ' ')}"] if r["km_check"]["cls"] in ("warn", "bad") else []
        out.append(r)
    return out


def derive(r):
    d = {}
    m, tp, tr, p, km = (r.get(k) for k in ("mass_g", "T_peak_Nm", "T_rated_Nm", "price_usd", "Km"))
    if m and tp:
        d["Tpk_per_kg"] = round(tp / (m / 1000), 2)
    if m and tr:
        d["Trated_per_kg"] = round(tr / (m / 1000), 2)
    if p and tp:
        d["usd_per_Nm"] = round(p / tp, 2)
    if km and m:
        d["Km_per_kg"] = round(km / (m / 1000), 3)
    if km and tr:
        d["W_at_rated"] = round((tr / km) ** 2, 2)
    d["n_fields"] = sum(r.get(f) is not None for f in NUM_FIELDS)
    if curves.count(r):
        d["n_curves"] = curves.count(r)
    d["sourceability"] = r.pop("_buy")
    ff = " ".join(str(r.get(k) or "") for k in ("form_factor", "topology_full", "name"))
    d["driver"] = True if DRIVER_YES.search(ff) else False if FRAMELESS.search(ff) else None
    b = r.get("bore_mm")
    d["hollow"], d["bore_any_mm"] = (b >= 5, b) if b is not None else (None, None)
    d["class"] = r.get("topology") or "?"
    od = r.get("OD_mm")
    d["in_focus"] = od is None or 40 <= od <= 130
    return d


def attach_estimates(motors):
    """Km for motors without one, from a log fit Km = c OD^a L^b over motors of the same topology group."""
    groups = {}
    for r in motors:
        r["est"] = {}
        if r.get("Km") and r.get("OD_mm") and r.get("L_mm"):
            groups.setdefault(r["topology"], []).append((r["OD_mm"], r["L_mm"], r["Km"]))
    fits = {g: estimate.fit(pts) for g, pts in groups.items() if len(pts) >= 10}
    for r in motors:
        f = fits.get(r["topology"])
        if r.get("Km") or not f or not (r.get("OD_mm") and r.get("L_mm")):
            continue
        a, b, c, rms, n = f
        km = math.exp(a + b * math.log(r["OD_mm"]) + c * math.log(r["L_mm"]))
        r["est"]["Km"] = {"v": round(km, 4), "route": "S", "err_pct": rms,
                          "how": f"from OD {r['OD_mm']:g} × length {r['L_mm']:g} mm; fit Km = {math.exp(a):.3g}·OD^{b:.2f}·L^{c:.2f} over {n} {r['topology']} motors with a Km (RMS {rms} %)"}
        if r.get("T_rated_Nm"):
            r["est"]["W_at_rated"] = {"v": round((r["T_rated_Nm"] / km) ** 2, 2), "route": "S", "err_pct": 2 * rms,
                                      "how": f"(T_rated {r['T_rated_Nm']:g} N·m / Km ≈{km:.3g})², copper only, cold"}
    return {"n_est": sum(1 for r in motors if r["est"]), "fits": {g: {"a": f[0], "b": f[1], "c": f[2], "rms_pct": f[3], "n": f[4]} for g, f in fits.items()}}
