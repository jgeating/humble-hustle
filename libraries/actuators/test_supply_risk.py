"""python3 libraries/actuators/test_supply_risk.py"""
import os
import sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import supply_risk as s  # noqa: E402

assert s.made_cc("Wuxi / Chongqing, CN") == ["CN"]
assert s.made_cc("Pittsburgh, PA, US (final assembly)") == ["US"]   # PA is a state, not Panama
assert s.made_cc("US/CN") == ["US", "CN"] and s.made_cc(None) == []
S = s.load()
assert all(m.get("made_in_src") for m in S["makers"] if m.get("made_in")), "a place of manufacture needs its page"
assert all(0 <= c["points"] <= s.MAX["trade"] for c in S["countries"].values())


def rec(**k):
    return {"vendor": "Nobody", "name": "x", "OD_mm": 80, "T_peak_Nm": 50, "ratio": 10, "derived": {"sourceability": 3}, **k}


a, b, c = rec(vendor="US one", made_in="US"), rec(vendor="CN one", made_in="CN"), rec(vendor="Gone", made_in="US", buy="discontinued")
s.attach([a, b, c])
assert a["derived"]["risk"] < b["derived"]["risk"] < c["derived"]["risk"] == 95
assert all(sum(w[1] for w in r["risk_why"]) == r["derived"]["risk"] for r in (a, b, c))
d = rec(vendor="Office", made_in="Hangzhou, CN", maker={"made_in": "Hangzhou, CN", "confidence": "confirmed", "made_in_basis": "footer address"})
s.attach([d])
assert d["made_in"] is None and d["made_cc"] == []

e = rec(vendor="Joints", made_in="CN", links={"product": "https://www.robotshop.com/x", "product_kind": "distributor", "distributors": [{"url": "https://www.robotshop.com/x", "host": "robotshop.com"}]})
s.attach([e])
assert "One seller besides the maker." in [w[3] for w in e["risk_why"]]   # a shop's page is not the maker's site
assert s.shops({"eu.robotshop.com", "robotshop.com", "marutsu.co.jp"}) == {"robotshop", "marutsu"}
import json  # noqa: E402
from common.links import NO_SHOP  # noqa: E402
D = os.path.join(s.HERE, "data", "actuators.json")
own = {m["maker"].lower(): {".".join(s.host(x["url"]).split(".")[-2:]) for x in m.get("stock_outside_home") or [] if x.get("own")} for m in S["makers"]}
for r in json.load(open(D))["actuators"]:
    shops = {h for h in s.independent(r) if ".".join(h.split(".")[-2:]) not in own.get(r["vendor"].lower(), ())}
    assert not any(NO_SHOP.search(h) for h in shops), (r["id"], shops)   # a bank's exchange rates sell nothing
    L = r.get("links") or {}
    shops -= {s.host(x.get("url")) for x in L.get("maker_buy") or []} | ({s.host(L.get("product") or "")} if L.get("product_kind") != "distributor" else set())
    assert not shops or not any(w[3].startswith(("Only the maker", "No independent", "No shop")) for w in r["risk_why"]), (r["id"], shops)
print("data ok")
