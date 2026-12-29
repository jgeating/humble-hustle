"""Per-record progress: how far a record's information has got, and what blocks the rest.

Owner, 2026-12-16: every record's detail view shows a progress chain with the real blockers (Km for motors, the
re-draw blockers of extrusion sections, whether a datasheet was searched for and not found) and says when a person
could unblock more.

    attach(lib, rows, ledger)   writes r["progress"], a list of steps in a fixed order:
        {"k": found|datasheet|specs|deep|cad|checked, "label", "state", "note", "who"?}
    state: done | part | todo (not tried yet) | none (searched, nothing published) | blocked (agents cannot get it)
           | human (a person can unblock it: login, request for quote, browser)
    who:   "agent" or "owner", only on todo, blocked and human steps
    ledger: files.load(lib), what the file cache has fetched or searched for (common/files.py)

Notes are one plain sentence for readers. Nothing here changes a value; it only reads the record.
"""
import re

from . import levels, files

DS_KINDS = {"datasheet", "maker_catalogue_pdf", "manual", "maker_drawing", "catalog", "catalogue"}
CAD_RX = re.compile(r"\.(step|stp|igs|iges|dxf|dwg|sldprt|x_t)(\?|$)|/cad[/-]|3d-?model|cad-?download|traceparts|"
                    r"partcommunity|cadenas", re.I)
RFQ_RX = re.compile(r"\bRFQ\b", re.I)
DOUBTED_KM = re.compile(r"doubt(?:ful)?:(?:R_ohm|Kt(?:_motor|_out)?(?:_NmA)?)\b(?! of winding)")   # as actuators/direct.py
DEEP = {"motors": "Km", "actuators": "Km", "fans": "Fan curve", "extrusions": "Exact section", "arms": "Full specs",
        "robots": "Full specs", "grippers": "Full specs", "collectors": "Full specs", "encoders": "Full specs", "tires": "Full specs", "flying": "Full specs", "gears": "Full specs", "bearings": "Full specs", "hub_motors": "Full specs", "controllers": "Full specs", "printers": "Full specs",
        "gearboxes": "Full specs & backdrive", "linear_transmissions": "Efficiency & stiffness"}
CAD = {"motors": "CAD model", "actuators": "CAD model", "arms": "CAD model", "extrusions": "DXF"}
SPECS_MOTOR = [("outer diameter", "OD_mm"), ("mass", "mass_g"), ("torque", ("T_rated_Nm", "T_peak_Nm"))]


def _step(k, label, state, note, who=None):
    s = {"k": k, "label": label, "state": state, "note": note}
    if who and state in ("todo", "blocked", "human"):
        s["who"] = who
    return s


def _urls(r):
    out = [s.get("url") for s in r.get("sources") or [] if isinstance(s, dict) and s.get("url")]
    lk = r.get("links") or {}
    if isinstance(lk, dict):
        out += [v for v in lk.values() if isinstance(v, str) and v.startswith("http")]
    dr = r.get("drawing")
    if isinstance(dr, dict) and dr.get("url"):
        out.append(dr["url"])
    if r.get("url"):
        out.append(r["url"])
    out += [c["url"].split("#")[0] for k in ("cad", "drawing") for c in (r.get("dims") or {}).get(k) or [] if c.get("url")]
    return [u for u in out if u]


def _rid(r):
    return r.get("id")


def _cached(ledger, r, kinds):
    """The first ledger entry for one of r's URLs (or for r's id) of one of these kinds, cached ones first."""
    hits = [e for u in _urls(r) for e in ledger["by_url"].get(u, []) if e["kind"] in kinds]
    hits += [e for e in ledger["by_rid"].get(_rid(r), []) if e["kind"] in kinds]
    hits.sort(key=lambda e: (e["status"] != "cached", e.get("date") or ""))
    return hits[0] if hits else None


def _gate(e, what):
    """A ledger entry that is not a saved file -> (state, note, who)."""
    st, d = e["status"], e.get("date") or ""
    if st == "none":
        return "none", f"Searched {d}; no {what} found on the maker's site.", None
    if st == "login":
        return "human", f"Behind a login on the maker's site.", "owner"
    if st == "rfq":
        return "human", f"The maker sends the {what} on request.", "owner"
    if st == "blocked":
        return "human", f"The maker's site refuses automated downloads; a person's browser can fetch the {what}.", "owner"
    return "todo", f"The {what} link no longer works ({d}); it needs a new search.", "agent"


def step_datasheet(r, ledger):
    e = _cached(ledger, r, ("datasheet",))
    if e and e["status"] == "cached":
        return _step("datasheet", "Datasheet", "done", f"Datasheet found and saved {e.get('date')}.")
    if e and e["status"] != "none":   # a link that died or refuses scripts says so, before "linked"
        return _step("datasheet", "Datasheet", *_gate(e, "datasheet"))
    linked = any((s.get("kind") or "") in DS_KINDS or re.search(r"\.pdf([?#]|$)", s.get("url") or "", re.I)
                 for s in r.get("sources") or [] if isinstance(s, dict))
    if linked:
        return _step("datasheet", "Datasheet", "part", "Datasheet found and linked; not saved to the archive yet.", "agent")
    if e:
        return _step("datasheet", "Datasheet", *_gate(e, "datasheet"))
    return _step("datasheet", "Datasheet", "todo", "No datasheet searched for yet; only the product page is on file.", "agent")


def step_cad(lib, r, ledger):
    what, label = ("DXF" if lib == "extrusions" else "CAD file"), CAD[lib]
    kinds = ("dxf", "cad") if lib == "extrusions" else ("cad",)
    e = _cached(ledger, r, kinds)
    if e and e["status"] == "cached":
        return _step("cad", label, "done", f"{what} saved {e.get('date')} from the maker.")
    own = {c.get("access") for c in (r.get("dims") or {}).get("cad") or []}   # motors: found with the dimensions (actuators/motor_dims.py)
    if "open" in own:
        return _step("cad", label, "part", "The maker's CAD file downloads with one click, linked above; not saved to the archive yet.", "agent")
    if own & {"form", "login", "rfq"}:
        return _step("cad", label, "human", "The maker " + ("asks for an account" if "login" in own else "asks for your details" if "form" in own else "sends the CAD file on request")
                     + (" before the CAD file downloads" if own & {"form", "login"} else "") + "; the link is above.", "owner")
    if (r.get("dims") or {}).get("cad_none"):
        return _step("cad", label, "none", "Searched; the maker offers no CAD file openly.", "agent")
    if any(CAD_RX.search(u) for u in _urls(r)):
        return _step("cad", label, "part", f"The maker offers a {what}; not saved to the archive yet.", "agent")
    if e:
        return _step("cad", label, *_gate(e, what))
    if lib == "extrusions" and _rfq(r):
        return _step("cad", label, "human", "Sold by quote only; makers like this one usually send a DXF with a quote, if asked.", "owner")
    return _step("cad", label, "todo", f"Not searched for a {what} yet.", "agent")


def _rfq(r):
    """Sold by quote only: the maker is the route to fuller data, and asking is a person's job."""
    pr = str(r.get("price_route") or r.get("purchase_route") or "")
    return pr == "rfq" or bool(RFQ_RX.search(pr) and not re.search(r"credit card|store|paypal", pr, re.I))


# ---- the library's key derived item ---------------------------------------------------------------------------

def deep_motor(r):
    if r.get("Km"):
        return _step("deep", "Km", "done", f"Km from the {how}." if (how := (r.get("derived") or {}).get("Km_how")) else "Km worked out from the published figures.")
    kt = r.get("Kt_motor_NmA") or r.get("Kt_catalog_NmA") or r.get("Kv_rpm_per_V")
    R = r.get("R_ohm") or r.get("R_phase_ohm")
    est = (r.get("est") or {}).get("Km")
    tail = " An estimate from size is shown instead." if est else ""
    if kt and R:
        if any(DOUBTED_KM.match(f) for f in r.get("flags") or []):
            return _step("deep", "Km", "todo", "The listed resistance or torque constant is doubtful, so Km isn't worked out from them." + tail, "agent")
        return _step("deep", "Km", "none", "A torque constant and a resistance are listed, but not how they were "
                     "measured, so Km isn't worked out." + tail, "agent")
    gap = ("Neither a torque constant nor a winding resistance is published" if not (kt or R) else
           "No winding resistance is published" if not R else "No torque constant or Kv is published")
    if _rfq(r):
        return _step("deep", "Km", "human", gap + "; it is sold by quote only, so asking the maker is the likely way to get it." + tail, "owner")
    return _step("deep", "Km", "none" if r.get("sources") else "todo", gap + ", so Km can't be worked out." + tail, "agent")


def deep_actuator(r):
    d = r.get("derived") or {}
    if d.get("Km_out"):
        return _step("deep", "Km", "done", f"Km from the {d.get('Km_how') or 'torque constant and resistance'}.")
    fl = r.get("flags") or []
    kt, R = r.get("Kt_out_NmA"), r.get("R_ohm")
    est = (r.get("est") or {}).get("Km")
    tail = " An estimate is shown instead." if est else ""
    if any(f.startswith("basis_conflict") for f in fl):
        return _step("deep", "Km", "todo", "Two sources give different current bases; Km waits for the maker's own "
                     "sheet." + tail, "agent")
    if any(f.startswith("Kt_out_looks_motor_side") for f in fl):
        return _step("deep", "Km", "none", "The stated torque constant looks like the motor side, not the output, "
                     "so Km is held back." + tail, "agent")
    if kt and R:
        miss = ["which current the torque constant is per"]   # an unstated resistance is read as line to line (owner 2026-12-26)
        return _step("deep", "Km", "none", "Torque constant and resistance are known, but the sheet doesn't say "
                     + " or ".join(miss) + "." + tail, "agent")
    held = next((w for w, k in (("resistance", "R_"), ("torque constant", "Kt"), ("speed constant", "Kv"), ("motor constant", "Km"))
                 if any(re.match(rf"^(doubt|conflict):\s*{k}", str(f)) for f in fl)), None)
    if held and R and (kt or r.get("Kt_motor_NmA") or r.get("Kv_rpm_per_V")):
        return _step("deep", "Km", "none", f"The published {held} is in doubt (see Doubts), so Km is held back." + tail, "agent")
    if R and r.get("Kt_motor_NmA") and not r.get("ratio"):
        return _step("deep", "Km", "none", "Torque constant and resistance of the motor are known, but not the gear ratio, so Km at the output can't be worked out." + tail, "agent")
    if R and r.get("Kt_motor_NmA"):
        return _step("deep", "Km", "none", "Torque constant and resistance are known, but the sheet doesn't say which current the torque constant is per." + tail, "agent")
    gap = ("Neither a torque constant nor a winding resistance is published" if not (kt or R or r.get("Kt_motor_NmA")) else
           "No winding resistance is published" if not R else "No output torque constant is published")
    if _rfq(r):
        return _step("deep", "Km", "human", gap + "; it is sold by quote only, so asking the maker is the likely way to get it." + tail, "owner")
    return _step("deep", "Km", "none", gap + ", so Km can't be worked out." + tail, "agent")


def deep_fan(r, ds):
    n = len(r.get("pq_curve") or [])
    if n >= 3:
        return _step("deep", "Fan curve", "done", f"Fan curve read from the maker's chart ({n} points).")
    if re.search(r"pelonis", str(r.get("vendor")), re.I):
        return _step("deep", "Fan curve", "human", "The maker's site only opens in a person's browser.", "owner")
    if ds["state"] in ("done", "part"):
        return _step("deep", "Fan curve", "todo", "Datasheet on file; its fan curve has not been read yet.", "agent")
    return _step("deep", "Fan curve", "none" if ds["state"] == "none" else "todo",
                 "No datasheet with a fan curve found yet.", "agent")


def deep_extrusion(r, drafts):
    c = r.get("calc") or {}
    if c.get("svg"):
        if c.get("approx"):
            return _step("deep", "Exact section", "part", "Re-drawn from a sketch that is not to scale; sizes are "
                         "within about 0.5 mm.", "agent")
        how = "re-drawn from the maker's dimensioned drawing" if c.get("recad_file") else "from the maker's own outline"
        return _step("deep", "Exact section", "done", f"Exact section {how}; area and weight per metre worked out.")
    if r["id"] in drafts or any(i in drafts for i in r.get("ids") or []):
        return _step("deep", "Exact section", "human", "A re-draw exists, but the maker's drawing is not to scale, "
                     "so it is not used yet.", "owner")
    dr = r.get("drawing")
    if dr:
        return _step("deep", "Exact section", "human", "The maker's drawing is on file; not re-drawn to scale yet.", "owner")
    imgs = r.get("images") or []
    if imgs:
        return _step("deep", "Exact section", "none", "Only a photo is published, no dimensioned section drawing.", "agent")
    if _rfq(r):
        return _step("deep", "Exact section", "human", "No drawing published; it is sold by quote only, so asking "
                     "the maker for one is the likely way to get it.", "owner")
    return _step("deep", "Exact section", "none", "No section drawing found on the maker's pages.", "agent")


def deep_arm(r, lib="arms"):
    """Any library whose deep step is its L2 list: arms, grippers, collectors."""
    L2 = levels.LEVELS[lib]["L2"]
    miss = [lab for lab, t in L2 if not t(r, ())]
    if not miss:
        labs = [lab for lab, _ in L2]
        return _step("deep", "Full specs", "done", (", ".join(labs[:-1]) + " and " + labs[-1]).capitalize() + " all on file.")
    if "mass" in miss and re.search(r"\bkuka\b", str(r.get("vendor")), re.I):
        return _step("deep", "Full specs", "human", "Mass is only in the maker's datasheet, behind a login on the "
                     "maker's site.", "owner")
    return _step("deep", "Full specs", "none", "Not published: " + ", ".join(miss) + ".", "agent")


def deep_gearbox(r):
    miss = [lab for lab, t in levels.LEVELS["gearboxes"]["L2"] if not t(r, ())]
    if not miss and r.get("backdrive_efficiency_pct") is not None:
        return _step("deep", "Full specs & backdrive", "done",
                     "Peak torque, mass, length, backlash and backdrive efficiency all on file.")
    if not miss:
        return _step("deep", "Full specs & backdrive", "part",
                     "Peak torque, mass, length and backlash on file; backdrive efficiency not published yet.", "agent")
    return _step("deep", "Full specs & backdrive", "none" if r.get("sources") else "todo",
                 "Missing: " + ", ".join(miss) + ".", "agent")


def deep_linear_transmission(r):
    miss = [lab for lab, t in levels.LEVELS["linear_transmissions"]["L2"] if not t(r, ())]
    if not miss and r.get("stiffness_N_um") is not None:
        return _step("deep", "Efficiency & stiffness", "done",
                     "Static rating, efficiency, nut length, nut mass and stiffness all on file.")
    if not miss:
        return _step("deep", "Efficiency & stiffness", "part",
                     "Static rating, efficiency, nut length and mass on file; axial stiffness not published yet.", "agent")
    return _step("deep", "Efficiency & stiffness", "none" if r.get("sources") else "todo",
                 "Missing: " + ", ".join(miss) + ".", "agent")


def step_specs(lib, r):
    if lib == "motors":
        miss = [lab for lab, f in SPECS_MOTOR if not any(r.get(x) for x in (f if isinstance(f, tuple) else (f,)))]
    else:
        L = levels.LEVELS[lib]["L1"]
        miss = [lab for lab, t in L if not t(r, ())]
    if not miss:
        return _step("specs", "Key specs", "done", "Every number needed to plot it is on file.")
    return _step("specs", "Key specs", "part", "Missing: " + ", ".join(miss) + ".", "agent")


def step_checked(r):
    if r.get("compared"):
        return _step("checked", "Checked", "done", "Compared with the maker's own data sheet or page.")
    if r.get("checked") or (r.get("tier") in ("T3", "T4")) or set(r.get("agree") or []) - {"ratio"}:   # the ratio stands in the model code: agreeing on it proves nothing
        return _step("checked", "Checked", "done", "Confirmed by a second source or a reviewer.")
    return _step("checked", "Checked", "todo", "Not yet confirmed by a second source.", "agent")


def progress(lib, r, ledger, drafts=()):
    n = len(r.get("sources") or [])
    out = [_step("found", "Listed", "done", f"Found on {n} source{'s' if n != 1 else ''}." if n else "Listed.")]
    ds = step_datasheet(r, ledger)
    out += [ds, step_specs(lib, r)]
    out.append(deep_motor(r) if lib == "motors" else deep_actuator(r) if lib == "actuators" else
               deep_fan(r, ds) if lib == "fans" else deep_extrusion(r, drafts) if lib == "extrusions" else
               deep_gearbox(r) if lib == "gearboxes" else deep_linear_transmission(r) if lib == "linear_transmissions" else
               deep_arm(r, lib))
    if out[3]["state"] == "done" and ds["state"] == "todo":   # the key item was read from the maker's sheet
        out[1] = _step("datasheet", "Datasheet", "part", "The maker's data sheet was read; it is not saved to the archive yet.", "agent")
    if lib in CAD:
        out.append(step_cad(lib, r, ledger))
    out.append(step_checked(r))
    return out


PROCESS_WORDS = re.compile(r"\b(queued|batch|owner|model|agent|drop|brief)s?\b", re.I)


def check(rows):
    """Build checks (site manager 2026-12-16): notes describe the part, never our process; "blocked" means agents
    cannot get it, so it never pairs with who = agent."""
    bad = []
    for r in rows:
        for s in r["progress"]:
            if PROCESS_WORDS.search(s["note"]):
                bad.append(f"{r.get('id')}: {s['k']}: process word in note: {s['note']}")
            if s["state"] == "blocked" and s.get("who") == "agent":
                bad.append(f"{r.get('id')}: {s['k']}: blocked with who=agent")
    assert not bad, "progress check failed:\n  " + "\n  ".join(bad[:10])


def attach(lib, rows, ledger=None, drafts=()):
    ledger = ledger or files.load(lib)
    for r in rows:
        r["progress"] = progress(lib, r, ledger, drafts)
    check(rows)


def summary(rows):
    """{step k: {state: count}} for the dashboard."""
    out = {}
    for r in rows:
        for s in r.get("progress") or []:
            out.setdefault(s["k"], {}).setdefault(s["state"], 0)
            out[s["k"]][s["state"]] += 1
    return out
