import json
import sys
import warnings
from pathlib import Path

import numpy as np
import pytest

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from cadview import cvs, presets  # noqa: E402

DEMO = HERE.parent / "examples" / "arm-demo.cvz"
OK = {"id": "a", "n": "A", "say": "Look.", "only": ["Cables/*"]}


def test_patterns_as_in_the_viewer():
    for pats, name, yes in json.loads((HERE / "patterns.json").read_text()):
        assert presets.matching(pats)(name) is yes, (pats, name)


def test_the_example_is_clean():
    j = json.loads((HERE.parent / "examples" / "arm-demo.presets.json").read_text())
    assert presets.check(j["presets"], DEMO) == []
    assert presets.main(DEMO, HERE.parent / "examples" / "arm-demo.presets.json") == 0


def test_names_the_model_lacks_are_warnings(tmp_path):
    p = {**OK, "ghost": ["Gone/*"], "pose": {"Nobody": 3}, "pins": [{"on": "Gone/x", "t": "here"}], "color": {"Gone/*": "#fff"}}
    with warnings.catch_warnings(record=True) as w:
        warnings.simplefilter("always")
        out = presets.write(tmp_path / "p.json", [p], DEMO, wiring={"runs": []})
    assert len(out) == len(w) == 4
    assert json.loads((tmp_path / "p.json").read_text())["wiring"] == {"runs": []}


@pytest.mark.parametrize("bad", [{"id": "A B"}, {"n": ""}, {"onyl": []}, {"only": "Cables/*"}, {"only": ["Gone/*"]}, {"pose": {"Forearm": 900}},
                                 {"section": {"normal": [0, 0, 0]}}, {"cam": {"form": [1, 0, 0]}}, {"pins": [{"t": "x"}]}, {"arrows": [{"path": [[0, 0, 0]]}]}, {"ghostTo": 3}])
def test_mistakes_are_errors(bad):
    with pytest.raises(ValueError):
        presets.check([{**OK, **bad}], DEMO)


def test_two_of_one_id():
    with pytest.raises(ValueError):
        presets.check([OK, OK])


def test_solved_on_names_parts_by_fingerprint():
    s = cvs.Study("x")
    n = s.solved_on(DEMO, ["Cable clamps/*"])
    assert n == 6 and "Cable clamps/Upper arm/Upper arm: grip <2>" in s["solved"]["parts"] and all(s["solved"]["parts"].values())
    with pytest.raises(ValueError):
        s.solved_on(DEMO, ["Gone/*"])


def test_a_page_carries_what_explains_the_model(tmp_path):
    from cadview.page import make
    make(tmp_path / "out", [DEMO], "Arm", ["The arm"])
    v = json.loads((tmp_path / "out" / "models.json").read_text())["models"][0]["versions"][0]
    assert v["presets"] == "the-arm.presets.json" and set(v["studies"]) == {"structures", "thermals"}
    assert all((tmp_path / "out" / f).exists() for f in [v["presets"], *v["studies"].values()])


def test_study_round_trip(tmp_path):
    s = cvs.Study("x", title="T", known="estimated")
    a, i = np.linspace(-1, 3, 12).reshape(4, 3), np.array([1, 70000])
    s["a"], s["q"], s["i"] = s.put(a), s.put(a, quantize=16), s.put(i)
    t = cvs.read(s.save(tmp_path / "s.cvs"))
    assert np.allclose(t.array(t["a"]), a) and np.abs(t.array(t["q"]) - a).max() < 1e-4 and (t.array(t["i"]) == i).all() and t["known"] == "estimated"
    for wrong in (lambda: cvs.Study("x", known="sure"), lambda: s.put(i, "u2"), lambda: s.put([np.nan]), lambda: cvs.read(b"nope")):
        with pytest.raises(ValueError):
            wrong()


def test_a_page_carries_the_files_a_study_names(tmp_path):
    from cadview.page import make
    ex = Path(DEMO).parent
    for a, b in (("arm-demo.cvz", "arm.cvz"), ("arm-demo.stress.cvs", "arm.structures.cvs"), ("arm-stress-mesh.cvs",) * 2, ("arm-heat.thermals.cvs", "arm.thermals.cvs"), ("arm-heat-cells-m.cvs",) * 2, ("arm-heat-cells-cut.cvs",) * 2):
        (tmp_path / b).write_bytes((ex / a).read_bytes())
    make(tmp_path / "out", [tmp_path / "arm.cvz"], "Arm")
    assert {"arm-stress-mesh.cvs", "arm-heat-cells-m.cvs", "arm-heat-cells-cut.cvs"} <= {f.name for f in (tmp_path / "out").iterdir()}


def test_mechanisms_are_checked():
    step = {"say": "It goes on.", "parts": ["Cable clamps/*"], "move": {"by": [1, 0, 0]}}
    head = presets.decode(DEMO.read_bytes())["head"]
    assert presets.check_mechanisms([{"id": "a", "n": "A", "steps": [step]}], head) == []
    assert "matches nothing" in presets.check_mechanisms([{"id": "a", "n": "A", "steps": [{**step, "parts": "Nope/*"}]}], head)[0]
    for bad in ({"parts": []}, {"move": {}}, {"move": {"turn": [0, 0, 1, 90]}}, {"press": {"by": [0, 0]}}):
        with pytest.raises(ValueError):
            presets.check_mechanisms([{"id": "a", "n": "A", "steps": [{**step, **bad}]}], head)
