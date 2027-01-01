"""Who researches which actuator company. Half Chinese, half not, and each model gets the same mix of large and small."""
import json, os
CN = """Inovance|Leadshine|CubeMars (T-Motor, Sanrui)|Leaderdrive|MyActuator|Unitree|Tuopu Group|Sanhua Intelligent Controls|RobStride|EYOU|ENCOS|ZeroErr|DAMIAO|Ti5 Robot|Feetech|Laifual|HighTorque Robotics|MOONS' Industries|Zhaowei Machinery|Wolong|Welling (Midea)|ZD Leader|Shuanghuan Driveline|Kinco|HCFA|VEICHI|JIECANG|Haozhi|Lingyi iTech|Direct Drive Tech|KPower|Honpine|RealMan|SteadyWin|LKMTECH|Siasun (DUCO)|Fourier|AgiBot|Xynova|JUXIE Intelligent|Atarrobot|Motorevo|MOSRAC|Avatar Intelligent Equipment|Faradyi|SEmotor|KOFON Motion Group|Topsun Zhike""".split("|")
ROW = """Harmonic Drive Systems (and Harmonic Drive LLC)|maxon|Moog|Kollmorgen (Regal Rexnord)|Schaeffler (and Ewellix)|Nabtesco|Harmonic Drive SE|ROBOTIS|WITTENSTEIN|Allient (Allied Motion)|Parker Hannifin|Hyundai Mobis|FAULHABER|SCHUNK|Sumitomo Drive Technologies|Nidec Drive Technology|Oriental Motor|THK|HIWIN|Curtiss-Wright (Exlar)|Novanta (Celera Motion)|Yaskawa|Bosch Rexroth|Beckhoff|igus|Futaba|Hitec|IAI|MinebeaMitsumi|LG Electronics|Johnson Electric|SPG|Tolomatic|Thomson Industries|Festo|TECO|Spinea|Samhyun|HIGEN RNM|SBB Tech|ASPINA|HEBI Robotics|Synapticon|SENSODRIVE|MAB Robotics|Westwood Robotics|Volz Servos|REV Robotics""".split("|")
ORDER = ("claude", "chatgpt", "gemini", "gemini", "chatgpt", "claude")      # snake draft, so nobody gets all the large ones
def deal(names): return {m: [n for i, n in enumerate(names) if ORDER[i % 6] == m] for m in ("claude", "chatgpt", "gemini")}
if __name__ == "__main__":
    assert len(CN) == len(ROW) == len(set(CN)) == len(set(ROW)) == 48
    c, r = deal(CN), deal(ROW)
    out = {m: {"china": c[m], "elsewhere": r[m]} for m in c}
    json.dump(out, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "assignments.json"), "w"), indent=1, ensure_ascii=False)
    for m, v in out.items(): print(m, len(v["china"]), len(v["elsewhere"]), v)
