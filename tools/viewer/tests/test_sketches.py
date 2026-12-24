"""The sketches store: a shot from the viewer, a sheet saved on it, history, the frozen scale, deleting, the list."""
import base64
import json
import struct
import sys
import zlib
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from cadview.sketches import Store, import_shot  # noqa: E402


def png(w, h):
    raw = b"".join(b"\0" + b"\0\0\0\0" * w for _ in range(h))
    chunk = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d))
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw)) + chunk(b"IEND", b"")


def test_shot_sheet_history_delete(tmp_path):
    store = Store(tmp_path / "sketches")
    shots = store.set("shots")
    req = {"image_png_b64": base64.b64encode(png(40, 30)).decode(), "width_px": 40, "height_px": 30, "to_scale": True,
           "px_per_mm": 2.0, "right": [1, 0, 0], "up": [0, 0, 1], "look": [0, 1, 0], "plane_point_mm": [0, 0, 0],
           "model": "Arm", "version": 3, "version_name": "S1 build 2"}
    r = import_shot(shots.dir, req)
    V = r["view"]                                          # named by model and version, so the folder reads by them
    assert V == "arm-v3-1" and r["to_scale"]
    assert import_shot(shots.dir, req)["view"] == "arm-v3-2"
    assert import_shot(shots.dir, {**req, "model": ""})["view"] == "shot1"
    sheet = shots.sheet(V)
    assert (sheet["width_px"], sheet["height_px"], sheet["px_per_mm"], sheet["model"]) == (40, 30, 2.0, "S1 build 2")

    try:                                                   # a sheet of another size is refused: it would break the mm
        shots.save(V, 1, "png", png(41, 30))
        raise AssertionError("a wrong size was saved")
    except ValueError:
        pass
    shots.readback = lambda st: None                       # the mm read-back is strokes.py's own business
    shots.save(V, 1, "png", png(40, 30))
    shots.save(V, 1, "json", json.dumps({"strokes": [{"ink": "red", "pts": [[1, 1, 2]]}]}).encode())
    st = shots.stem(V, 1)
    assert st.with_suffix(".png").exists() and Path(f"{st}.underlay.png").exists()
    assert json.loads(Path(f"{st}.view.json").read_text())["px_per_mm"] == 2.0          # the scale, frozen
    assert json.loads(Path(f"{st}.pad.json").read_text())["view_json"] == f"{st.name}.view.json"
    shots.save(V, 1, "png", png(40, 30))             # a second save keeps the first in history/
    assert len(list((shots.sk / "history").glob(f"shots_{V}_1.*.png"))) == 1
    assert shots.sheets(V) == [1]

    shots.composite(st)
    listed = store.gallery("s1 build 2")
    assert [(g["view"], g["n"]) for g in listed] == [(V, 1)] and store.gallery("other model") == []

    try:                                                   # a picture drawn on is never dropped
        shots.drop(V)
        raise AssertionError("dropped a picture with a sheet")
    except ValueError:
        pass
    assert shots.drop("arm-v3-2") == {"dropped": 1} and "arm-v3-2" not in shots.views()
    gone = shots.delete(V, 1)                        # filed away, never erased
    assert gone["deleted"] >= 4 and shots.sheets(V) == []
    assert any(f.name.endswith(f"shots_{V}_1.png") for f in (shots.sk / "deleted").iterdir())


def test_notes(tmp_path):
    """A note is kept with its picture, sent as mail and by the agent's own command, answered from the command line, and
    deleting only files it. A page that lost the answer and sends again does not make a second one."""
    import sys

    from cadview.notes import main
    from cadview.sketches import Store
    root = tmp_path / "sketches"
    root.mkdir()
    told = tmp_path / "told.txt"
    tell = [sys.executable, "-c", "import sys,pathlib; pathlib.Path('told.txt').write_text(sys.argv[1] + '|' + sys.argv[2])", "{title}", "{text}"]
    (root / "agents.json").write_text(json.dumps({"agents": [{"id": "cad", "name": "CAD", "notify": tell}, {"id": "mute", "name": "Mute", "notify": [sys.executable, "-c", "raise SystemExit('no room')"]}]}))
    store = Store(root)
    jpg = base64.b64encode(b"\xff\xd8\xff" + b"0" * 50).decode()
    r = {"model": "Arm; rm -rf", "text": " Thinner here $(x) ", "at": [1, 2.5, 3], "normal": [0, 0, 1], "part": "Cap", "group": "Covers", "version": 4, "key": "k1", "picture": jpg, "junk": 1}
    n = store.notes.add(r)
    assert n["id"] == "arm-rm-rf-1" and n["text"] == "Thinner here $(x)" and "junk" not in n and store.notes.picture(n).exists()
    assert store.notes.add(r)["id"] == n["id"] and len(store.notes.of("Arm; rm -rf")) == 1
    for bad in ({**r, "key": "k2", "text": "  "}, {**r, "key": "k3", "at": [1, "2", 3]}, {**r, "key": "k4", "picture": base64.b64encode(b"GIF89a").decode()}):
        try:
            store.notes.add(bad)
            raise AssertionError("a bad note was kept")
        except ValueError:
            pass
    s = store.send_notes({"ids": [n["id"]], "agent": "cad"})
    assert s["told"] is True and "$(x)" in told.read_text() and "(1.00, 2.50, 3.00)" in (tmp_path / s["mail"]).read_text()
    s = store.send_notes({"ids": [n["id"]], "agent": "mute"})                     # kept and mailed all the same
    assert s["told"] is False and "no room" in s["why"] and (tmp_path / s["mail"]).exists()
    long = [store.notes.add({**r, "key": f"L{i}", "text": "line\n" * 900})["id"] for i in range(6)]                    # {short} fits a chat's limit
    (root / "agents.json").write_text(json.dumps({"agents": [{"id": "cad", "name": "CAD", "answer": "x" * 150, "notify": [*tell[:-1], "{short}"]}]}))
    store.send_notes({"ids": long, "agent": "cad"})
    short = told.read_text().split("|", 1)[1]
    assert len(short) <= 1400 and len(short.splitlines()) <= 7 and "and 2 more" in short and "mail/cad/" in short
    main(root, n["id"], "Done in v5", True, "CAD")
    got = store.notes.of("Arm; rm -rf")[0]
    assert got["id"] == n["id"] and got["status"] == "done" and got["replies"][0]["by"] == "CAD" and got["replies"][0]["text"] == "Done in v5"
    store.notes.change(n["id"], "delete")
    assert n["id"] not in [x["id"] for x in store.notes.of("Arm; rm -rf")] and store.notes.picture(n).exists() and store.notes.get(n["id"])["deleted"]
    for bad in ("../x-1", "arm-9", ""):
        try:
            store.notes.change(bad, "done")
            raise AssertionError("changed a note that is not there")
        except KeyError:
            pass
