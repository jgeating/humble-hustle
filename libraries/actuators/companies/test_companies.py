"""python3 test_companies.py   the promises of build_companies.py, on small made-up files and on the built data."""
import json
import os
import re
import tempfile

import build_companies as B
import check
import facts
import kinds
import marks
import people
import periods

HERE = os.path.dirname(os.path.abspath(__file__))


def f(name, company, checked=False, **d):
    return {"file": name, "id": name, "checked": checked, "d": {"company": company, **d}}


def sales(usd, local, of="Acme"):
    return {"usd": usd, "local": local, "of": of, "year": 2025, "scope": "company", "basis": "reported"}


# two files on one company come out as one group with both files, the checked one first
g = [B.lead(x) for x in B.group([f("a", "Acme Robotics", notes="x" * 99), f("b", "ACME Robotics Co., Ltd.", True), f("c", "Other")], {})]
assert [[y["file"] for y in x] for x in g] == [["b", "a"], ["c"]], g
# the whole-company figure is never part of a year or one business line while a full one exists, and says so when that is all there is
assert B.whole({"revenue": [sales(5, "CNY 5, first half"), sales(9, "CNY 9")]})["v"] == 9
assert B.whole({"revenue": [sales(5, "CNY 5", "robots line only")]})["p"] == 1
assert B.whole({}) is None
# capacity never stands in for units sold or made
assert facts.units({"units": [{"n": 5, "kind": "capacity", "what": "joints"}]}) is None
# an unread figure is never given a kind by its words
assert kinds.kind("Nobody", 0, {"covers": "harmonic gear sets"}) == ("new", "", False)
# parties the source does not name are never joined to each other
P = B.Parties([], {})
assert P.ref("Customer 1 (not named)") == "" and P.ref("Tesla (Optimus hand)") == P.ref("Tesla") == "tesla"

# a brand named in a file is not the company that carries it, and every such name keeps something to print
assert P.ref("Harmonic Drive (哈默纳科)").startswith("apart") and P.ref("Harmonic Drive (哈默纳科)") in P.names


def u(n, what, kind="made"):
    return {"n": n, "kind": kind, "what": what, "basis": "press"}


# the period is the one of the counted thing, never one from an aside
assert "per" not in facts.units({"units": [u(70000, "servo motors a year at Acme; about 70,000 last year (350 to 400 a day at the time)")]})
assert "per" not in facts.units({"units": [u(70000, "servo motors (350 a day) in 2025; 20 a month more later")]})
assert facts.units({"units": [u(5, "units a month, stated output")]})["per"] == 12 and facts.units({"units": [u(5, "motors a day")]})["per"] == 365
# the same thing counted in several years shows its newest full year; one customer's test batch is not a year's sales
assert facts.units({"units": [{**u(1, "4 kg small servo actuators manufactured at Acme"), "year": 2020}, {**u(2, "4 kg servo actuators manufactured at Acme"), "year": 2022}, {**u(3, "servo actuators manufactured in first six months"), "year": 2023}]})["n"] == 2
assert facts.count(u(6, "sets of joint modules adopted by a university for field testing R&D")) == "part" and facts.count(u(7, "unpowered assist suits with a motor mount")) == "wide"
# a line says that it is part of a year in its period, its words, or the start of its note; a later aside does not count
for x, want in (({"period": "9M 2026 (Jan 1-Sep 30, 2026)"}, True), ({"notes": "9M 2026 unaudited, parent only"}, True), ({"notes": "FY2025 sales; 9M 2026 was up 5%"}, False), ({"local": "CNY 5 (Jan-May 2026 5-month interim)"}, True),
                ({"local": "NT$3 (January-November 2026, 11 months cumulative)"}, True), ({"local": "CNY 8M; CNY 2M signed within 6 months of launch"}, False), ({"period": "FY2022", "notes": "H1 was weak"}, False), ({"local": "USD 1.2M"}, False), ({"local": "JPY 5 (Jan-Dec 2025)"}, False)):
    assert facts.part_year(x) is want, x
half = {**sales(5, "KRW 5"), "period": "9M 2026", "year": 2026}
assert B.whole({"revenue": [half, sales(9, "KRW 9")]})["v"] == 9 and B.whole({"revenue": [half]})["p"] == 2
# a year's actuators come before a running total or a count of other goods, which carry their mark
assert facts.units({"units": [u(9, "joints shipped since the company began", "sold"), u(4, "joints")]})["n"] == 4
assert [facts.units({"units": [u(9, w)]})["f"] for w in ("joints, total to date", "joints, first half only", "steering units: a car part")] == ["sum", "part", "wide"]
for what, mark in (("Cumulative actuator units shipped", "sum"), ("actuators mass-produced from 2021 through 2024", "sum"), ("drives delivered, servo motors, up to Nov 2015", "sum"), ("gears shipped in June only", "part"),
                   ("servo units in operation worldwide (installed customer base)", "base"), ("Targeted yearly orders for ball screws by FY2028", "plan"), ("Forecast shipments of joint modules", "plan"),
                   ("Thermal management parts, excluding robot joints", "wide"), ("brand vehicles, not robot joints", "wide"), ("load centers a year (not motion actuators)", "wide"), ("automation products inspected a year", "wide"),
                   ("Hydraulic motors, pumps and valves a year", "wide"), ("Collaborative robot arms sold", "wide"), ("electromagnetic contactors (non-actuator switchgear)", "wide"), ("units a month", "wide"),
                   ("robot motors and geared joints", ""), ("servo motors for robots", ""), ("Motors of all kinds a year", ""), ("linear drive product sets sold", ""), ("joint actuators built into its own robots", "")):
    assert facts.count(u(9, what)) == mark, (what, facts.count(u(9, what)))
assert facts.units({"units": [u(9, "industrial robots, cumulative"), u(4, "joints made so far")]})["n"] == 4      # actuators with a mark come before other goods
assert facts.units({"units": [u(9, "industrial robots off the line")]})["f"] == "wide"
# a share is tied to the total it is a share of, or to none
assert B.base({"share_high": 0.16, "high_usd": 16}, [sales(200, ""), sales(100, "")]) == 1
assert B.base({"share_low": 0.05, "low_usd": 1, "share_high": 0.25, "high_usd": 50}, [sales(200, ""), sales(20, "")]) is None
assert B.base({"share_high": 0.1, "high_usd": 2.6e6}, [sales(5.7e8, "")]) is None
# what is left after a sale is the whole company; one product group, or a floor, is not; the maker left out is said
assert "p" not in B.whole({"revenue": [sales(5, "JPY 5", "Acme, continuing industrial business only"), sales(9, "JPY 9")]})
assert B.whole({"revenue": [sales(5, "CNY 5, drive modules only, so a floor for the whole company")]})["p"] == 1
assert B.whole({"revenue": [sales(5, "CNY 5", "Acme group; Acme Joints is not in it")]})["x"] == 1
# an estimate whose range is only in its words gets it as numbers; capacity still to come is planned
r = {"basis": "estimate", "local": "USD 1.5 to 3.5 million"}
B.worded(r)
assert (r["low"], r["high"]) == (1.5e6, 3.5e6)
for say, usd, want in (("Estimated CNY 25 million - 45 million (midpoint CNY 35 million)", 7e6, (5e6, 9e6)), ("EUR 20M midpoint (range EUR 10M-30M)", 2e6, (1e6, 3e6)), ("USD 340-410 million, estimate", 3.75e8, (3.4e8, 4.1e8)), ("CNY 5 million", 1, (None, None))):
    r = {"basis": "estimate", "local": say, "usd": usd}
    B.worded(r)
    assert (r.get("low"), r.get("high")) == want, (say, r)
c = {"n": 4, "unit": "motors a year, full output due in 2027", "status": "installed"}
assert B.ramp({"company": "Acme", "factories": [{"capacity": [c]}]}) and c["status"] == "planned"


# the year a period ends in, from the words of any file; a part of a year has one too, but is no business year
for say, want in (("JPY 5 billion in the year to March 2026", (2026, 3, True)), ("FY2025 (year ended Mar 31, 2026)", (2026, 3, True)), ("FY2026 Apr 2025-Mar 2026", (2026, 3, True)), ("H1 FY2027 Apr-Sep 2026", (2026, 9, False)), ("first half of the year to February 2027, at 159 yen", (2026, 8, False)),
                  ("in the first half of the year to March 2027 (April to September 2026)", (2026, 9, False)), ("six months to 30 June 2026", (2026, 6, False)), ("whole group, half year to September 2026 only", (2026, 9, False)), ("Year of 53 weeks to 3 October 2026", (2026, 10, True)),
                  ("FY ended 31 Dec 2025", (2025, 12, True)), ("full FY2025/26 ended March 31, 2026", (2026, 3, True)), ("CNY 5 million", None), ("divested July 1, 2025", None)):
    assert periods.ends({"local": say}) == want, (say, periods.ends({"local": say}))
d = {"company": "A", "revenue": [{"year": 2025, "local": "JPY 9 in the year to March 2026"}, {"year": 2025, "local": "JPY 2, robots line"}, {"year": 2025, "local": "JPY 1, first half"}], "actuator_revenue": [{"year": 2025, "covers": "joints", "method": "the year to March 2025 gave 40 %"}]}
assert len(periods.settle(d)) == 3 and [(x["year"], x.get("to")) for x in d["revenue"] + d["actuator_revenue"]] == [(2026, 3), (2026, 3), (2025, None), (2026, 3)], d
# a forecast leads only when there is nothing else, not even a part of a year; then it says so
plan = {**sales(99, "CNY 99"), "year": 2026, "plan": 1}
assert B.whole({"revenue": [plan, {**sales(5, "CNY 5, first half")}]})["v"] == 5 and B.whole({"revenue": [plan]})["pl"] == 1 and "p" not in B.whole({"revenue": [plan]})
# "more than" in a published figure; not a count of something else in the same line
for say, want in (("more than CNY 100 million", True), ("> EUR 96.9 million", True), ("CNY 80 billion, reported floor", True), ("CNY 400M+ (x)", True), ("CNY 200 million or more", True), ("CNY 100 to 150 million; only orders above CNY 150 million are published", False), ("USD 70M, backed by >CNY 1.1 billion in orders", False)):
    assert marks.floor({"local": say}) is want, say
assert facts.over({"n": 1120000, "what": "servo motors a year (over 1.12 million), and over 825,000 drives"}) and not facts.over({"n": 300, "what": "joints, in over 30 models"})
assert facts.over({"n": 100, "what": "Monthly robot shipments exceeded this threshold."}) and not facts.over({"n": 100, "what": "guessed lower bound of boards sold"})
# a count of long ago gives way to a marked one of these years, and is marked itself
o = [{**u(9, "motors a year"), "year": 1983}, {**u(5, "motors so far"), "year": 2026}]
assert facts.units({"units": o})["n"] == 5 and facts.units({"units": o[:1]})["old"] == 1 and facts.units({"units": [o[0], {**u(7, "fans a year"), "year": 2026}]})["n"] == 9


# staff: the company's own count comes before the group's, and a group's count says whose it is
def staff(*facts_, c=None, owner="", theirs=""):
    return facts.people({"business": [{"fact": x} for x in facts_]}, c, owner, theirs)


big = {"name": "Parent", "employees": 100000}
assert staff("3,332 employees in March 2026, subsidiaries included.", c=big, theirs="Parent")["n"] == 3332
assert staff(c=big, theirs="Parent")["g"] == "Parent" and "g" not in staff(c=big)
assert staff("Parent spent 5 million, all businesses together, and had about 29,200 staff.", owner="Parent")["g"] == "Parent"
assert "g" not in staff("Part of Parent. The report describes over 252 staff.", owner="Parent")
assert staff("Possible namesake Acme 2. Its claim of over 200 employees cannot be reliably assigned.") is None and staff("The historical timeline associates about 100 employees with 2007.") is None
assert staff("300 employees in research") is None and staff("Over 150 people work on robot parts") is None
# a researcher's aside reaches the page under one name, and a "confirmed" sale that its own words doubt is not confirmed
d = {"customers": [{"name": "A", "certainty": "confirmed", "notes": "NOT verified as a motor customer"}, {"name": "B", "certainty": "confirmed", "note": "a few rotary tables only"}, {"name": "C", "buys": "drives (servo purchases unconfirmed)", "certainty": "confirmed"}],
     "units": [u(5, "motors in operation")]}
B.tidy(d)
assert [(x["certainty"], x.get("note")) for x in d["customers"]] == [("unsure", "NOT verified as a motor customer"), ("confirmed", "a few rotary tables only"), ("unsure", None)] and d["units"][0]["f"] == "base"
# factory fields under other names reach the ones the page prints; an area is floor or land only when the line says so
S = [{"size_m2": 5000, "employees": 20, "role": "Gear plant", "notes": "land 5,000 m2 owned"}, {"area_m2": 700, "headcount": 3, "notes": "new 700 m2 building"}, {"size_m2": 60}, {"size_m2": 60, "floor_m2": 60, "staff": 1, "employees": 2}]
d = {"factories": S, "opinions": [{"says": "x", "by": "Trade paper", "notes": "aside"}], "revenue": [{"usd": 1, "period": "FY2025"}]}
B.tidy(d)
assert [(s.get("floor_m2"), s.get("land_m2"), s.get("area_m2"), s.get("staff")) for s in S] == [(None, 5000, None, 20), (700, None, None, 3), (None, None, 60, None), (60, None, None, 1)] and S[0]["note"].startswith("Role: Gear plant.")
assert d["opinions"][0]["where"] == "Trade paper" and d["opinions"][0]["note"] == "aside" and d["revenue"][0]["note"] == "Period: FY2025."
assert facts.sure({"buys": "motors inside the arms (case study of 2014; today's arms not confirmed)"})
# a range whose ends count different products, and other goods inside a figure, are read by a person
assert kinds.unread("Nobody", {"covers": "motors (low); motors and controllers (high)", "low_usd": 1, "high_usd": 3, "basis": "reported"}, "") == "ends"
assert kinds.unread("Nobody", {"covers": "joints and SCARA robots", "low_usd": 1, "high_usd": 1, "basis": "estimate"}, "") == "goods"
assert not kinds.unread("Nobody", {"covers": "joints for robots; whole robots excluded", "low_usd": 1, "high_usd": 3, "basis": "estimate"}, "")
assert kinds.said("Hobbywing", {"covers": "Motors for drones and model cars: motors sold on their own (low); all"})[1]
# a firm whose name ends in Labs or starts with a number has a name; "Other research labs" has not
assert all(P.ref(n) for n in ("K-Scale Labs (robot)", "Silicon Labs", "977 Robotics")) and not P.ref("Various research labs") and not P.ref("100+ robot makers")
# one firm written in two ways is one party, and two names that look alike are reported
assert P.split("Carl Zeiss Industrielle Messtechnik GmbH") == P.split("Zeiss") and P.split("三菱重工") == P.split("Mitsubishi Heavy Industries")
Q = B.Parties([], {})
for n in ("Foo", "Foo Robotics", "Bar One (南京天创电子技术有限公司)", "Bar Two (南京天创电子技术有限公司)"):
    Q.ref(n)
assert Q.doubles() == ["Bar One / Bar Two", "Foo / Foo Robotics"], Q.doubles()
# "Harmonic Drive" alone is a brand that several companies own; with the company's full name it is that company
H = [[f("se", "Harmonic Drive SE")], [f("us", "Harmonic Drive LLC")], [f("jp", "Harmonic Drive Systems")]]
R = B.Parties(H, {})
assert {R.ref(n) for n in ("Harmonic Drive", "Harmonic Drive (company not specified)", "Harmonic Drive (gears; Harmonic Drive Systems / Harmonic Drive SE)", "Harmonic Drive (哈默纳科)")} == {"apartharmonicdrive"}
assert [R.ref(n) for n in ("Harmonic Drive SE (strain wave)", "Harmonic Drive LLC", "Harmonic Drive Systems")] == ["@se", "@us", "@jp"]
assert len(B.group([x[0] for x in H], {}, {}, ["Harmonic Drive SE / Harmonic Drive LLC"])) == 3
# a parent and a daughter that both have a row say so; one that parties.json lacks is reported
K = {"=Kid": {"name": "Kid", "parent": "Mother"}}
assert B.overlaps([[f("m", "Mother")], [f("k", "Kid")]], {"Kid": "Mother"}, K) == ({"k": [["m", 1]], "m": [["k", 0]]}, [])
assert B.overlaps([[f("m", "Mother")], [f("k", "Kid")]], {}, K)[1] == ["Kid / Mother"]
# two daughters of one parent, one of them shown with the whole parent's sales: reported, then said on both rows
K["=Sis"] = {"name": "Sis", "parent": "Mother"}
twins = [[f("k", "Kid")], [f("s", "Sis", revenue=[sales(9, "CNY 9", "Mother Group, the parent")])]]
assert B.overlaps(twins, {}, K)[1] == ["Kid / Sis"] and B.overlaps(twins, {"Kid": {"in": "Sis", "as": "Mother's sales"}}, K) == ({"k": [["s", 1, "Mother's sales"]], "s": [["k", 0]]}, [])
# names of people (all made up here) are found in any language; companies, streets and products are not
for s in ("董事长张测试表示", "实际控制人：李某测持有 28%", "专访王测试", "대표이사 김가나", "GM Zhang Ceshi said", "Interview with Anna Mustermann", "Founded in June 1992 by Yasuo Testuda in Shimizu", "Geschäftsführer Xaver Mustermann", "Dr. Mustermann",
          "Kim Ga-na sold 37 %", "Muster et al., Legged robots", "Thesis: Acme Operating Revenue (Muster, 2017)", "Muster & Beispiel (Northeastern University) poster", "GitHub (abcde2020/some_driver)", "founded Sep 2017 by Xaver Mustermann", "Head of Supply Chain Xaver Mustermann in a case study", "Brand marketing lead Xaver Mustermann told", "Daily: Wang Ceshi & the company story", "researchers (Hanna Beispiel, Octavian Muster)", "u/robotfan", "RL developers (e.g. abc66)"):
    assert people.found(s), s
    assert not people.found(people.redact({"x": s})), s
for s in ("Carl Zeiss measuring machine", "Wang Industries GmbH", "180 Kenneth Dr Suite 100", "29 Avenue Jean Moulin", "Hans Turck GmbH", "round led by Guotai Junan", "北京星动纪元科技", "总经理办公室", "董事长表示", "Dong Nai, Vietnam", "Johnson Electric and Harmonic Drive",
          "Li Ming makes geared motors", "magnets (Anhui Hanhai et al.)", "GitHub (acme-robotics/driver)", "700 Jeffrey Way Ste 200", "str. Thomas Alva Edison 4", "Hong Kong-registered", "Fenton & Saginaw, Michigan", "Head of Sales in Shanghai", "the founder and chairman", "Mitsubishi Electric, Texas Instruments and Allen Institute", "Aston Martin Valhalla", "Shanghai Ma Lu works"):
    assert not people.found(s), (s, people.found(s))


# text where a year or an amount belongs is refused, so it never reaches the page
def verdict(**d):
    with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as t:
        json.dump({"company": "A", "country": "CN", "side": "china", "researched": "2026-12-31", "by": "x", "summary": "s", **d}, t)
    try:
        return check.problems(t.name)
    finally:
        os.remove(t.name)


bad = "<img src=x onerror=1>"
assert verdict() == []
for d in ({"factories": [{"country": "CN", "basis": "press", "url": "https://a.b", "opened": bad}]}, {"customers": [{"name": "B", "certainty": "press", "url": "https://a.b", "year": "2025"}]},
          {"factories": [{"country": "CN", "basis": "press", "url": "https://a.b", "made_a_year": [{"n": bad, "year": 2025}]}]}, {"revenue": [{"usd": "5"}]}):
    assert verdict(**d) and verdict(**d)[0].startswith("type"), d

# one firm under two names comes out once: by hand, by its full local name, and when a third file is what links the first two
def one(*fs, firms=None):
    return [sorted(y["file"] for y in x) for x in B.group(list(fs), {}, firms)]


assert one(f("a", "Zhaowei Machinery"), f("b", "Shenzhen ZHAOWEI"), firms={"Shenzhen ZHAOWEI": "Zhaowei Machinery"}) == [["a", "b"]]
assert one(f("a", "Acme", local_name="杭州新剑机电传动股份有限公司 (Acme Drives; 新剑传动)"), f("b", "Hangzhou Acme", local_name="杭州新剑机电传动股份有限公司")) == [["a", "b"]]
assert one(f("a", "Acme"), f("b", "Hangzhou Drives", local_name="杭州甲乙传动有限公司"), f("c", "Acme", local_name="杭州甲乙传动有限公司")) == [["a", "b", "c"]]
# a bare legal ending or a town in brackets is nobody's name
assert one(f("a", "A", local_name="库卡机器人（广东）有限公司"), f("b", "B", local_name="甲乙丙丁（苏州）有限公司")) == [["a"], ["b"]]
# a line that lists three or more parties is split; a name with its legal form, a bracket full of commas, or "X & Y" is not
assert P.split("Geely (吉利), BYD (比亚迪), and Edscha Holding, Inc.") == ["Geely (吉利)", "BYD (比亚迪)", "Edscha Holding, Inc."]
assert P.split("Koenig & Bauer AG") == ["Koenig & Bauer AG"] and P.split("Foo Co., Ltd. (one, two, three)") == ["Foo Co., Ltd. (one, two, three)"]
assert P.split("Feetech (飞特) [cross-link: other file]") == ["Feetech (飞特)"]
assert not P.ref("100+ Domestic Hospitals") and not P.ref("Prospectus Top Customer A") and B.bare("Zhicheng (智橙(北京)科技)") == "Zhicheng"
# of published years listed oldest first the newest finished one leads; a part-year, an estimate or another company never does
Y = [{**sales(n, f"KRW {n}"), "year": y} for n, y in ((1, 2023), (2, 2024), (3, 2025))]
assert B.whole({"researched": "2026-12-31", "revenue": Y})["v"] == 3
assert B.whole({"researched": "2026-12-31", "revenue": [*Y[:2], {**Y[2], "local": "KRW 3, 9M 2025"}]})["v"] == 2
assert B.whole({"researched": "2026-12-31", "revenue": [*Y, {**Y[2], "year": 2026}]})["v"] == 3 and B.whole({"researched": "2026-12-31", "revenue": [Y[1], {**Y[2], "of": "Parent"}]})["v"] == 2
assert B.code("Czech Republic", {}) == "CZ" and B.code("Germany", {"germany": "DE"}) == "DE" and len(B.short("word " * 90)) < 155

D = json.load(open(os.path.join(HERE, "data/index.json"), encoding="utf-8"))
ids = {r["id"] for r in D["companies"]}
report = json.load(open(os.path.join(HERE, "report.json"), encoding="utf-8"))
for k in ("maybe_one_company", "maybe_one_party", "parent_also_on_the_list", "range_ends_not_read", "other_goods_not_read", "kind_not_read_yet", "party_names_to_look_at", "names_joined_through_an_alias", "towns_not_on_the_map", "files_left_out", "forecast_not_read", "sale_not_read", "marks_without_a_line"):
    assert not report[k], (k, report[k])
assert not people.found([report, D])
for r in D["companies"]:
    j = json.load(open(os.path.join(HERE, "data/co", r["id"] + ".json"), encoding="utf-8"))
    n = len(j["files"][0]["d"].get("actuator_revenue") or [])
    assert not people.found(j), (r["id"], people.found(j))                     # the page never prints the name of a person
    assert '"notes":' not in json.dumps([x["d"].get(k) for x in j["files"] for k in B.LISTS]), r["id"]    # every aside goes by the name the page prints
    assert all(a["b"] not in ("reported", "press", "claim") for a in r.get("a") or [] if a.get("ends")), r["id"]
    assert len(r.get("a") or []) == n, r["id"]                                # every actuator figure keeps its kind beside it
    assert all(a["lo"] == 0 for a in r.get("a") or [] if a.get("f") == "cap"), r["id"]  # an upper limit is never shown as a figure
    lead = r["a"][r["h"]].get("f") if r.get("h") is not None else None
    assert lead in (None, "plan") or lead == "cap" and all(x["hi"] <= 0 or x.get("f") for x in r["a"]), r["id"]                                    # the leading one is a full year, not a slice
    assert lead != "plan" or not [a for a in r["a"] if a["hi"] > 0 and not a.get("f")], r["id"]       # a forecast never stands in front of real sales
    assert not (r.get("w") or {}).get("pl") or all(x.get("plan") or facts.part_year(x) for x in j["files"][0]["d"]["revenue"] if x.get("usd")), r["id"]     # only a part of a year may stand behind a forecast
    assert all(a["k"] != "new" for x in [j["a"], *[y.get("a", []) for y in j["files"][1:]]] for a in x), r["id"]   # every figure has been read and given a kind, in a second file too
    bare = not (any(a["hi"] > 0 for a in r.get("a") or []) or r.get("w") or r.get("u") or r.get("nf") or r.get("nc"))
    assert not r.get("e") or bare, r["id"]                                    # the closed group at the end never hides a figure, a customer or a factory
    assert r["ok"] == int(j["files"][0]["ok"]) and len(j["files"]) == r.get("two", 1), r["id"]
for e in json.load(open(os.path.join(HERE, "data/links.json"), encoding="utf-8"))["links"]:
    assert len(e) == 14 and e[12] >= 1 and e[10] in (0, 1), e
    assert all(x[1:] in ids for x in e[:2] if x.startswith("@")) and any(x.startswith("@") for x in e[:2]), e
import glob
assert not [p for p in glob.glob(os.path.join(HERE, "drops/*/*.json")) if len(json.load(open(p, encoding="utf-8"))["summary"].split()) > 80]      # a summary is read first, so it is short
by = {r["id"]: r for r in D["companies"]}                                     # faults a reader found once
assert by["hiwin"]["h"] == 2 and by["beckhoff"]["h"] == 0 and "per" not in by["beckhoff"]["u"]
assert by["siasun-duco"]["w"]["x"] == 1 and by["kpower"]["w"]["p"] == 1 and by["thk"]["w"]["v"] == 1607583410
assert by["direct-drive-tech"]["a"][0]["k"] != "joint"
assert by["kuka"].get("h") is None                                           # whole robots are not actuator sales
assert by["hitec"]["w"]["y"] == 2025 and len({r["n"] for r in D["companies"]}) == len(ids)
link = {(e[0], e[1]): e for e in json.load(open(os.path.join(HERE, "data/links.json"), encoding="utf-8"))["links"]}
assert by["nidec_dtc"]["p"]["n"] == 3332 and by["kollmorgen"]["p"].get("g") and by["tq_robodrive"]["p"].get("g")
assert not by["nsk"].get("u") or by["nsk"]["u"]["f"] == "plan"
assert by["wittenstein_alpha"]["o"] == [["wittenstein", 1]] and by["harmonic-drive-us"]["o"] == [["harmonic-drive-systems", 1]] and by["lin_engineering"]["o"] and by["sumitomo"]["o"]
assert "nothing to do with humanoid" in link["@haozhi", "@unitree"][11] and link["@haozhi", "@unitree"][10] == by["haozhi"]["ok"]
assert {link[a, b][0] for a, b in link if b in ("@moog", "@anybotics", "@abb", "@sensodrive", "@zeroerr") and "harmonic" in a} <= {"apartharmonicdrive", "@harmonic-drive-systems"} and ("@harmonic-drive-se", "@moog") not in link
assert (by["dongbu_robot"]["w"]["y"], by["angel_robotics"]["w"]["y"], by["aubo"]["w"]["y"], by["apex_dynamics"]["w"]["y"]) == (2025,) * 4     # never the months of 2026 while 2025 is there
assert by["kuka"]["o"] == [["welling", 1, "Midea Group's sales"]] and by["welling"]["o"] == [["kuka", 0]] and by["siasun-duco"]["p"]["g"]
assert "p" not in by["avatar-intelligent-equipment"] and "p" not in by["ketterer"] and by["magiclab"]["u"]["f"] and by["ubtech"]["u"]["y"] == 2022
# lines that are no sale stand in the company's own file only; a denial goes with the link
J = {i: json.load(open(os.path.join(HERE, "data/co", i + ".json"), encoding="utf-8")) for i in ids}
LINKS = json.load(open(os.path.join(HERE, "data/links.json"), encoding="utf-8"))
for a, b in (("vaxor", "suppliers"), ("tc_drive", "suppliers"), ("hans_motor", "customers"), ("leaderdrive", "suppliers"), ("delta_electronics", "customers"), ("yaskawa", "customers")):
    no = [x for x in J[a]["files"][0]["d"].get(b) or [] if x.get("no")]
    assert a == "delta_electronics" or no, a
    for x in no:
        assert not [e for e in LINKS["links"] if e[8] == a and e[9] and e[9] in [n for _, n in x["refs"]] and e[2] == (x.get("buys") or x.get("sells") or "")], (a, x["name"])
assert not [e for e in LINKS["links"] if e[8] == "nsk" and "NSK holds 1,000,000 shares" in e[11]] and ("@fourier" not in {e[1] for e in LINKS["links"] if e[8] == "johnson-electric"})
far = {}
for e in LINKS["links"]:
    for me, x, k in ((e[0], e[1], "nc"), (e[1], e[0], "ns")):
        far.setdefault((me, k), []).append(x)
for r in by.values():                                                          # Compare and the picture of who sells to whom count the same firms: a named one once, unnamed ones one by one
    for k in ("nc", "ns"):
        L = far.get(("@" + r["id"], k), [])
        assert (r.get(k) or 0) == len({x for x in L if x}) + L.count(""), (r["id"], k)
assert by["direct-drive-tech"]["ns"] == 16
assert all(by[i]["w"].get("nd") for i in ("sonceboz", "keya", "etel", "fourier")) and not any(by[i]["w"].get("p") for i in ("yahboom", "nantong-zhenkang", "suzhou-jodell-robotics")) and by["yahboom"]["w"]["ov"]   # "no year stated" is said on the page; "over CNY 100 million" is the whole company, not a slice
assert by["sonceboz"]["u"]["n"] == 50000000 and not by["sonceboz"]["u"].get("f")   # "in all plants" is no running total
assert ("@haozhi", "@ubtech") not in link and sum(bool(e[13]) for e in LINKS["links"]) >= 2
assert set(LINKS["names"]) <= {k for e in LINKS["links"] for k in e[:2]} and LINKS["ids"]["tesla"] == "tesla"
# one rule for the year, in every figure shown: the files with a business year to February or March 2026 all say 2026
for i, m in (("harmonic-drive-systems", 3), ("mitsubishi_electric", 3), ("minebeamitsumi", 3), ("wittenstein", 3), ("nidec_dtc", 3), ("nsk", 3), ("sanyo_denki", 3), ("yaskawa", 2), ("ebm_papst", 3), ("johnson-electric", 3)):
    assert (by[i]["w"]["y"], by[i]["w"]["to"]) == (2026, m) == (by[i]["a"][by[i]["h"]]["y"], by[i]["a"][by[i]["h"]]["to"]), i
for i, j in J.items():
    for d in (x["d"] for x in j["files"]):
        for k in marks.MONEY:
            for x in d.get(k) or []:
                assert x["year"] <= 2026 or x.get("plan"), (i, k, x["year"])
# forecasts, floors, undated estimates and old counts
assert all(by[i]["w"].get("pl") for i in ("zeroerr", "juxie", "myactuator", "bxi_robotics", "cgi-motion")) and not by["magiclab"]["w"].get("pl") and by["mabuchi_motor"]["w"]["y"] == 2025
assert by["zeroerr"]["a"][by["zeroerr"]["h"]].get("f") is None and by["juxie"]["a"][by["juxie"]["h"]]["f"] == "plan"
assert by["eyou"]["w"]["ov"] == by["eyou"]["a"][0]["ov"] == by["aac-technologies"]["a"][0]["ov"] == 1 and not by["laifual"]["w"].get("ov")
assert (by["synapticon"]["w"]["v"], by["synapticon"]["w"]["nd"], by["synapticon"]["a"][0]["lo"]) == (16900000, 1, 357000)   # a data broker's figure without a year; the accounts give only a lower limit
assert all(by[i]["u"].get("old") for i in ("spinea", "lin_engineering", "beckhoff")) and not by["ebm_papst"]["u"].get("old")
assert all(bool(r["u"].get("old")) == ((r["u"].get("y") or 2027) < 2021) for r in by.values() if r.get("u"))
# sales of earlier years are in dollars of their own year, to within 3 %, in the files that once used one rate for all
for i, cur, avg in (("semotor", "CNY", {2025: 7.19, 2024: 7.2, 2023: 7.08, 2022: 6.73}), ("seenpin", "CNY", {2025: 7.19, 2024: 7.2, 2023: 7.08, 2022: 6.73}), ("hobbywing", "CNY", {2025: 7.19, 2024: 7.2, 2023: 7.08, 2022: 6.73}), ("fulling_motor", "CNY", {2025: 7.19, 2024: 7.2, 2023: 7.08, 2022: 6.73, 2021: 6.45, 2020: 6.9, 2019: 6.91, 2018: 6.62}), ("hitec", "KRW", {2025: 1422, 2024: 1364, 2023: 1307, 2022: 1293})):
    for x in J[i]["files"][0]["d"]["revenue"]:
        if x["year"] in avg:
            n = float(re.search(cur + r" ([\d,.]*\d) ?(?:M|million)", x["local"])[1].replace(",", "")) * 1e6
            assert abs(n / x["usd"] / avg[x["year"]] - 1) < 0.03, (i, x["local"], x["usd"])
assert "Optimal Expedition Technology" in by["faradyi"]["q"] and not any("encoder protocol" in e[9] for e in link.values())
assert by["igus"]["h"] == 1 and by["hobbywing"]["a"][0]["b"] == by["seenpin"]["a"][0]["b"] == "sum"
LOGS = re.compile(r"captcha|\bHTTP \d|robots\.txt|whole-domain|fx_rates|er-api|anti-?bot|cloudflare|\bWAF\b|refusal rule|(?<![/\w.-])[a-z_]+\.json\b|(?:claude|chatgpt|gemini)/|cross-link: |cross-model|cross-drop|worktree|automated (?:reader|access|read)|BRIEF\.md|\bbanned\b|hit \d+ quota|quota limit|(?:returned|hit|error|status) (?:403|404|429|503)\b|left alone|\bnull\b|\bfetch(?:es|ed)?\b|source blocks|blocked (?:\w+ )?(?:storefront|reseller|shop|site)|\w\[\]|(?:actuators?|motors?) library|MISSING from|in this pass|(?:in|at) the check\b|catalog assignment|joint catalog|first researcher|this researcher|earlier (?:versions? listed|estimate of|guess)|was taken out|removed because|removed as customers|first cited|was excluded|checked against the|assignments? overlap|twd_yahoo|tracked separately|sales added|preserved transparently|the prompt wrote|the old file|were listed as|archive download|excerpts (?:saved|only)|downloaded and|extracted (?:text|locally)|could not be read", re.I)   # the researchers' working log (plain.py)


def texts(o):
    for k, v in o.items() if isinstance(o, dict) else enumerate(o) if isinstance(o, list) else ():
        if isinstance(v, str) and not str(k).endswith("url"):
            yield v
        elif isinstance(v, (dict, list)):
            yield from texts(v)


CUT = re.compile(r"\(\s*[/;,.)]|[/;,(]\s*\)|\[\s*\]|(?:^|[.;] )\([A-Z][^()]{40,}\)(?:;|$)|[;,:] ?[;,:](?!/)| key \(1\)|\band \.")   # what a cut leaves when it takes a word and not its brackets
SRC = "\n".join(open(f, encoding="utf-8").read() for f in glob.glob(os.path.join(HERE, "drops/*/*.json")))
torn = [(i, m[0][:60], t[max(0, m.start() - 60):m.end() + 30]) for i, j in J.items() for f in j["files"] for t in texts(f["d"]) for m in CUT.finditer(t) if t[max(0, m.start() - 12):m.end() + 6] not in SRC]
assert not torn, torn[:12]
left = [(i, t[:120]) for i, j in J.items() for f in j["files"] for t in texts(f["d"]) if LOGS.search(t)]
assert not left, left[:5]
SAID = re.compile(r"(?:\b(?:20\d\d|March|December)\b[^.]{0,60}\b(?:sales|revenue|turnover)\b[^.]{0,40}|\b(?:sales|revenue|turnover)\b (?:were|was|totaled|of(?: about)?|at) )(?:about )?(?:USD|EUR|CNY|KRW|INR|JPY|TWD|CHF|DKK|€|\$) ?[\d.,]+ ?(?:million|billion)?", re.I)
LATER = {"axflux", "akribis-systems", "plettenberg", "faradyi", "stm", "aros", "innfos", "arcsec-drive"}   # the words speak of another firm, a forecast or no currency
mute = [(i, m[0]) for i, j in J.items() if not by[i].get("w") and i not in LATER for m in [SAID.search(" ".join([j["files"][0]["d"].get("summary") or "", *(b["fact"] for b in j["files"][0]["d"].get("business") or [])]))] if m]
assert not mute, mute[:9]     # "does not publish its sales" beside the sales
hid = [i for i in ids if by[i].get("h") is None and len(by[i].get("a") or []) == 1 and by[i]["a"][0]["hi"] > 0 and by[i]["a"][0].get("f") == "cap"]
assert not hid, hid           # its only figure is an upper limit, so the list must show it
lean = [(i, x["covers"][:80]) for i, j in J.items() for x in j["files"][0]["d"].get("actuator_revenue") or [] if re.search(r"\b(?:first|second|other|same) (?:estimate|goods)|\b(?:as|figure|total|included|estimate) above\b|\bsee (?:above|below)\b", x["covers"], re.I)]
assert not lean, lean[:6]     # the page orders the figures its own way, so each says itself what it counts
print("ok", len(ids), "companies")
