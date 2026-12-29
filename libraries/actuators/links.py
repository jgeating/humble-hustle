"""Product page, maker shop and distributor links per actuator (owner 2026-11-26: "All information pages
should include links to the motor ... If there are separate purchase links (e.g. from a distributor) vs.
the manufacturer, list both of them").

attach(acts) adds r["links"] = {"product", "maker_buy", "distributors", "docs"}, r["derived"]["driver"] and
r["derived"]["hollow"] / ["bore_any_mm"] (owner 2026-11-26: "whether it includes a hollow bore").
A host is the maker's own only if it is listed in OFFICIAL (checked by hand); every other shop is a distributor.
"""
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

OFFICIAL = {  # vendor -> the maker's own domains (subdomains match)
    "MAD Components": ["mad-motor.com", "madcomponents.co", "madmotor.co", "ueeshop.ly200-cdn.com"],   # the last holds its data sheets
    "Scorpion": ["scorpionsystem.com"], "Plettenberg": ["plettenbergmotors.com", "plettenberg-motoren.com", "plettenberg-motoren.net"], "AXI Model Motors": ["modelmotors.cz"], "MGM Compro": ["mgm-compro.com", "mgm-compro.cz"],
    "KDE Direct": ["kdedirect.com"], "Hacker Motor": ["hacker-motor.com", "hacker-motor-shop.com"], "SunnySky": ["rcsunnysky.com", "sunnyskyusa.com"],
    "CubeMars": ["cubemars.com"], "DAMIAO": ["damiaokeji.com"], "DEEP Robotics": ["deeprobotics.cn"],
    "Direct Drive Tech": ["directdrive.com"], "DJI": ["robomaster.com", "dji.com"], "ENCOS": ["encos.cn"],
    "Feetech": ["feetechrc.com"], "Harmonic Drive LLC": ["harmonicdrive.net"], "HEBI Robotics": ["hebi.us", "shophebi.com"],
    "HighTorque": ["hightorque.cn"], "HighTorque Robotics": ["hightorque.cn"], "igus": ["igus.com"],
    "Jiangsu Fulling Motor": ["fullingmotor.com"], "Kinova": ["kinovarobotics.com"], "Kunshan Jingyue": ["ksjingyue.com"],
    "Leadshine": ["leisai.com", "leadshine.com"], "Lingshu Zhike": ["lingshuzhike.com"], "LKMTECH": ["lkmotor.cn", "lkmtech.com"],
    "maxon": ["maxongroup.com"], "MyActuator": ["myactuator.us", "myactuator.com"], "PHYBOT": ["phybot.tech"],
    "RealMan": ["realman-robotics.com"], "ROBOTIS": ["robotis.us", "robotis.com"], "RobStride": ["robstride.com"],
    "Rozum Robotics": ["rozum.com"], "Spinea": ["spinea.com"], "SteadyWin": ["steadywin.cn", "co99.net"],
    "Synapticon": ["synapticon.com"], "Unitree": ["unitree.com"], "Xiaomi": ["mi.com"], "ZeroErr": ["zeroerr.com", "zeroerr.cn"],
    "Motorevo": ["motorevo.com"], "EYOU": ["eyourobot.com"], "Ti5 Robot": ["ti5robot.com"], "TLIBOT": ["tlibot.com"],
}
from common.links import attach_links as _attach_links, is_official  # noqa: E402  (shared with the arms library)


def _official(vendor, h):
    return is_official(vendor, h, OFFICIAL)


def attach(acts):
    for r in acts:
        attach_links(r)
        integ = r.get("integration") or []
        r["derived"]["driver"] = ("driver" in integ) if integ else None
        r["derived"]["hollow"], r["derived"]["bore_any_mm"] = hollow(r)
        r["derived"]["enc2"] = second_encoder(r, integ)


ENC2_YES = re.compile(r"dual[- ]?(absolute )?encoders?|double[- ]encoder|two encoders|output[- ](side |shaft )?encoder|second encoder|2EC\b|双编码", re.I)
ENC2_NO = re.compile(r"no output encoder|without (an? |the )?(output|second) encoder|single encoder", re.I)
ENC2_OPT = re.compile(r"optional (dual|second|output) encoder|(output|second) encoder (is |are )?(optional|a separate order)|second encoder are separate|support for two encoders", re.I)


def second_encoder(r, integ):
    """True: an output-side encoder besides the motor one (integration list, output-encoder bits, or the text says so);
    None also when it is an order option; False: the source lists what is built in and no output encoder is among it, or the text says there is none; None: not stated."""
    if "encoder_output" in integ or r.get("encoder_out_bits") is not None:
        return True
    txt = " ".join(str(r.get(k) or "") for k in ("name", "notes", "specs_extra"))
    if ENC2_NO.search(txt):
        return False
    if ENC2_OPT.search(txt):  # an order option or a driver feature, not this unit
        return None
    if ENC2_YES.search(txt):
        return True
    return False if integ else None


def attach_links(r):
    """r["links"] from r["sources"] (actuators and motors alike); logic in common/links.py."""
    _attach_links(r, OFFICIAL)


BORE_KEYS = re.compile(r"hollow|through|inner_(hole_)?diameter|center_bore|bore", re.I)
SAYS_HOLLOW = re.compile(r"hollow|through[- ]?(hole|bore|shaft)|中空|空心", re.I)
SAYS_SOLID = re.compile(r"no(n|t)?[- ]hollow|solid shaft|without (a )?(through|hollow)", re.I)


def hollow(r):
    """(True / False / None, bore mm): a published bore >= 5 mm or the maker calling it hollow; None when unstated."""
    if isinstance(r.get("hollow"), bool):  # stated by the drop (SCHEMA.md field list)
        return r["hollow"], r.get("bore_mm")
    bores = [r.get("bore_mm")] + [e.get("value") for e in r.get("specs_extra") or []
                                  if BORE_KEYS.search(str(e.get("key"))) and "passthrough" not in str(e.get("key"))
                                  and isinstance(e.get("value"), (int, float))]
    bore = max([b for b in bores if isinstance(b, (int, float))], default=None)
    text = " ".join([r.get("name") or "", r.get("notes") or ""] + [str(f) for f in r.get("flags") or []])
    if SAYS_SOLID.search(text):
        return False, bore
    if (bore and bore >= 5) or SAYS_HOLLOW.search(text):
        return True, bore
    return None, bore
