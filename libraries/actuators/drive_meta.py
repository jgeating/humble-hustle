"""Efficiency and backdrive as first-class fields (owner 2026-12-16, request 9).

    "Actuators - also include efficiency and any backdrive data published as metadata"

Nothing is invented and no value is changed. Drops already carry efficiency_pct and T_backdrive_Nm for some rows;
many more rows hold the same facts as specs_extra entries under the collector's own key names. This module
  - copies such an entry up to efficiency_pct / T_backdrive_Nm when the record has no value of its own,
    keeping its source (field_src points at the entry's source) and naming the entry in the _cond text;
  - writes efficiency_cond / T_backdrive_cond: what the number is (gearbox or whole actuator, maximum, at rated,
    lower bound), from the entry's own key and basis or the record's flags;
  - writes backdrivable True / False only where the record's text says so (a backdrive torque alone is not taken
    as a yes: a strain-wave gear with a 30 N·m starting torque is not backdrivable in any useful sense).
Curves (stall_N_efficiency, sweep_N_efficiency, point_N_efficiency), motor-, inverter- and driver-only efficiencies
and "peak efficiency torque" (a torque) are left in specs_extra.
"""
import re

# specs_extra key -> what the number is. Earlier entries win when a record has several.
EFF_KEYS = [
    ("efficiency_at_rated", "whole actuator at rated load"),
    ("rated_efficiency_printed", "whole actuator at the nominal point"),
    ("peak_efficiency_pct", "whole actuator, peak"),
    ("efficiency_max", "whole actuator, maximum"),
    ("gear_efficiency_maximum", "gearbox only, maximum"),
    ("gearbox_efficiency_max", "gearbox, maximum"),
    ("gearing_efficiency_max", "gearbox only, maximum"),
    ("efficiency_min", "lower bound (maker: at least)"),
    ("efficiency_lower_bound", "lower bound (maker: at least)"),
    ("efficiency_lower_limit", "lower bound (maker: at least)"),
    ("maximum_efficiency_lower_limit", "maximum, lower bound (maker: at least)"),
    ("efficiency_max_min", "maximum, lower bound (maker: at least)"),
    ("reducer_efficiency_lower_bound", "gearbox only, lower bound (maker: at least)"),
]
BD_KEYS = [
    ("max_backdrive_torque", "maximum at the output"),
    ("backdrive_torque_upper_limit", "upper limit at the output"),
    ("backdrive_torque_strict_upper_bound", "upper bound (maker: less than)"),
    ("poweroff_backdrive_limit", "power off, upper bound incl. seal"),
    ("backdrive_limit", "disabled, upper bound incl. seal"),
    ("backdrive_torque_P0", "P0 precision option"),
    ("dings_T_backdrive_Nm", "distributor table for this order-code family"),
]
_NM = re.compile(r"^\s*N\s*[·.\s]?\s*m\s*$", re.I)
_YES = re.compile(r"(?<![a-z])back[\s-]?drivable(?![\s_:=]*(?:false|no)\b)", re.I)
_NO = re.compile(r"not[\s_-]*back[\s_-]*drivable|non[\s_-]*back[\s_-]*drivable|backdrivable[\s_:=]*(?:false|no)\b|self[\s_-]*locking[\s_-]*worm", re.I)
_EFF_FLAG = re.compile(r"(?<![a-z])efficiency", re.I)
_BD_FLAG = re.compile(r"backdriv", re.I)


def _spec(r, keys, unit_ok):
    by = {s.get("key"): s for s in r.get("specs_extra") or []}
    for k, what in keys:
        s = by.get(k)
        if s and isinstance(s.get("value"), (int, float)) and not isinstance(s.get("value"), bool) and unit_ok(s.get("unit") or ""):
            return k, what, s
    return None, None, None


def _promote(r, field, keys, unit_ok, ok):
    k, what, s = _spec(r, keys, unit_ok)
    if s is None or not ok(s["value"]):
        return None
    r[field] = s["value"]
    if isinstance(s.get("src"), int):
        r.setdefault("field_src", {})[field] = s["src"]
    basis = (s.get("basis") or "").strip()
    return f"{what}{': ' + basis if basis else ''} (from specs_extra {k})"


def _flag_text(r, pat, skip=r"^Kt_"):
    return "; ".join(f.replace("_", " ") for f in r.get("flags", []) if pat.search(f) and not re.search(skip, f))


def attach(r):
    """Fill efficiency_pct / T_backdrive_Nm from specs_extra where absent; write the _cond texts and backdrivable."""
    out = {}
    if r.get("efficiency_pct") is None:
        out["efficiency_cond"] = _promote(r, "efficiency_pct", EFF_KEYS, lambda u: u.strip() == "%", lambda v: 20 <= v <= 100)
    elif _flag_text(r, _EFF_FLAG):
        out["efficiency_cond"] = _flag_text(r, _EFF_FLAG)
    if r.get("T_backdrive_Nm") is None:
        out["T_backdrive_cond"] = _promote(r, "T_backdrive_Nm", BD_KEYS, lambda u: bool(_NM.match(u)), lambda v: 0 < v < 500)
    elif _flag_text(r, _BD_FLAG):
        out["T_backdrive_cond"] = _flag_text(r, _BD_FLAG)
    texts = [str(r.get("notes") or "")] + list(r.get("flags", [])) + [f"{s.get('key')} {s.get('value')} {s.get('basis') or ''}" for s in r.get("specs_extra") or []]
    no = next((t for t in texts if _NO.search(t)), None)
    yes = next((t for t in texts if _YES.search(t) and not _NO.search(t)), None)
    if no and not yes:
        r["backdrivable"] = False
        out["backdrivable_cond"] = _snip(no, _NO)
    elif yes and not no:
        r["backdrivable"] = True
        out["backdrivable_cond"] = _snip(yes, _YES)
    for k, v in out.items():
        if v:
            r[k] = v[:240]


def _snip(t, pat):
    m = pat.search(t)
    lo = max((t.rfind(x, 0, m.start()) + len(x) for x in (". ", "; ", "\n") if x in t[:m.start()]), default=0)   # the sentence it stands in
    hi = min((i for i in (t.find(x, m.end()) for x in (". ", "; ", "\n")) if i >= 0), default=len(t))
    return t[lo:hi].strip(" .") if hi - lo <= 200 else t[max(0, m.start() - 60):m.end() + 60].strip()
