"""The page maker takes a model's modes, areas and pages along, and nothing from outside its folder."""
import json
import shutil
from pathlib import Path

import pytest

from cadview.page import make

EX = Path(__file__).resolve().parent.parent / "examples"


def model(d: Path, hub: dict) -> Path:
    shutil.copy(EX / "record-demo.cvz", d / "rover.cvz")
    (d / "rover.hub.json").write_text(json.dumps(hub))
    return d / "rover.cvz"


def test_modes_pages_and_pictures_go_along_and_survive_a_rebuild(tmp_path):
    src, out = tmp_path / "in", tmp_path / "out"
    (src / "img").mkdir(parents=True)
    (src / "img/a.png").write_bytes(b"png")
    (src / "report.json").write_text(json.dumps({"say": "x", "blocks": [{"type": "image", "src": "img/a.png"}, {"type": "image", "src": "https://example.com/b.png"}]}))
    f = model(src, {"modes": ["morphology", {"id": "report", "n": "Report", "file": "report.json", "page": True, "details": "report.json"}], "areas": [{"id": "c", "n": "Crane", "parts": ["Crane/*"]}]})
    for _ in range(2):
        make(out, [f], "Rover")
    v = json.loads((out / "models.json").read_text())["models"][0]["versions"][0]
    assert v["modes"][1]["details"] == "report.json" and v["areas"][0]["n"] == "Crane" and v["file"] == "rover.cvz"
    assert (out / "report.json").exists() and (out / "img/a.png").read_bytes() == b"png"


@pytest.mark.parametrize("name, says", [("../secret.json", "outside"), ("missing.json", "not there")])
def test_nothing_from_outside_and_nothing_missing(tmp_path, name, says):
    src = tmp_path / "in"
    src.mkdir()
    (tmp_path / "secret.json").write_text("{}")
    with pytest.raises(SystemExit, match=says):
        make(tmp_path / "out", [model(src, {"details": name})], "Rover")
