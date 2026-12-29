// Product family of an actuator or a motor: window.familyOf(record) -> "<Maker> <Series>", e.g. "CubeMars AK", "Harmonic Drive SE FHA-C".
// A family is the series a buyer would name. Size, ratio, winding (KV), voltage, encoder, brake and driver never split one.
// The rule lives here and not in the data files, which are at their download limit. Check: node libraries/explorer/test_families.mjs
//
// How a name is read:  1. the maker's own name is taken off the front  2. the maker's rules in MAKERS are tried in order, the first match wins
//   3. no match: the letters before the first digit are the series ("RMD-X8-P9" -> "RMD-X", "PHU11H-52" -> "PHU"); no letters: the maker alone.
// A row of MAKERS is  "vendor[|another spelling of the same maker]": [short maker name, pattern, series, pattern, series, ...]
//   short name "" = the vendor as written; series "" = the maker alone; $1 = the first bracket of the pattern; a row ending in ANY, "x" puts all the rest in x.
"use strict";
window.familyOf = (() => {
  const ANY = /^/, CRA = [/^(?:TSL-)?CRA-RI.*(PRO-S|NH|Lite|Core)/, "CRA-RI $1", /^CRA-RI/, "CRA-RI PRO", /^TSL-CRA-RI/, "CRA-RI"];
  const TD = [/^TD-.*NH/, "TD NH", /^TD-/, "TD PRO"], EROB = [/^(?:TINSMITH )?(eRob|HMRob) ?\d+ ?F/, "$1 F (flat)", /^(?:TINSMITH )?(eRob|HMRob)/, "$1"]; // H, I, N, T: same body; T adds a torque sensor
  const MAKERS = {
    // ---------- joint actuators ----------
    "Honpine": ["", /^HPJM.*KH/, "HPJM-RE KH", /^HPJM/, "HPJM-RE PRO", /^(HA[ST])F?\d/, "$1"],
    "Ti5 Robot|Tailei": ["", ...CRA],
    "TSL Motor": ["", ...CRA, /^TSL-CRA-TA/, "CRA-TA", /^TSL-([A-Z]+)/, "$1"],
    "Atarrobot": ["", ...TD, /^SP\d/, "SP"], "Avatar Intelligent Equipment": ["Avatar", ...TD, /^M\d/, "M", /^P\d/, "P PRO"], "TINSMITH": ["", ...TD, ...EROB],
    "Harmonic Drive SE|Harmonic Drive LLC|Harmonic Drive Systems": ["", /^FHA/, "FHA-C"],
    "Faradyi": ["", /^Faradyi\d+F/, "F (flat)", ANY, ""], "ZeroErr|ARCSEC DRIVE|Metonec": ["", ...EROB],
    "Homwing": ["", ...EROB, /^H\d/, "H", /^D\d/, "D"],
    "EYOU": ["", /^PP/, "PP", /^RP/, "RP"],
    "WITTENSTEIN": ["", /^TPM\+ (HIGH TORQUE|\w+)/, "TPM+ $1", /^premo (\w+)/, "premo $1", /^(Galaxie|cyber kit)/, "$1"],
    "Leadshine": ["", /^(HJ2|HRV2|HP2|PJ3|FM2)/, "$1"],
    "JUXIE Intelligent": ["JUXIE", /^CE-RM/, "CE-RM", /^CE-HM/, "CE-HM", ANY, "CE-RB"],
    "MyActuator": ["", /^(?:RMD-)?X/, "RMD-X", /^(?:EPS-)?(RH|CEM|HM)/, "$1", /^(?:RMD-)?L-/, "RMD-L"],
    "MOFLON": ["", /^([A-Z]+)/, "$1"],
    "SteadyWin": ["", /^ED/, "ED / EDW", /^(EX)/, "$1 exoskeleton joints", /^(RO|7010)/, "other joints"],
    "Joy-Motion|Zhuoyu (JOY-MOTION)": ["Joy-Motion"], "Laifual|Laifual Drive": ["Laifual"], "KaiserDrive (Leaderdrive)": ["KaiserDrive"],
    "TC Drive": ["", /TCHL/, "TCHL"],
    "ENCOS": ["", /^EC-A\d+-H/, "EC-A harmonic", ANY, "EC-A planetary"],
    "VEICHI|Veichi": ["VEICHI", /^RB200.*-C1/, "RB200 planetary", /^RB200/, "RB200 harmonic"], "WEDALI": ["", /-C1/, "RB200 planetary", ANY, "RB200 harmonic"],
    "Harmony-Motor": ["", /^HQHA?/, "HQH"], "HAITAI": ["", /^HT/, "HT"],
    "ZBDynamiX": ["", /^(Z[HP]A)/, "$1", /^ZMA/, "ZMA"],
    "MUWEIDU": ["", /^TS?5?/, "TS"],
    "DAMIAO": ["", /^DM-JH/, "DM-JH", /^(DM-)?J/, "DM-J", /^DM-S?\d/, "DM-S", /^DM-([HD])\d/, "DM-$1", /^DM\d/, "DM"],
    "MAB Robotics": ["", /^MA-p/, "MA-p", /^MA-(H|h)/, "MA-h", /^AK/, "MD80 on CubeMars AK", /^MA-D/, "MA-D"],
    "SALMA|Lingyi iTech": ["", /^([HL]RA)\d+([HP])/, "$1-$2"], "Haozhi": ["", /^Joint/, "Joint Module"],
    "HighTorque Robotics|HighTorque": ["HighTorque", /^(HTDW|HTPU|HTPW|HTM)/, "$1", /^HTC/, "HTCP / HTCW"],
    "Techsoft Robots|TechSoft": ["Techsoft", /^(RJSII|RJU|MJA-H|MJA|MJB)/, "$1", /^C[SH]BA/, "CSBA / CHBA"],
    "Changzhou Xianghan": ["Xianghan"], "Aerospace Kaite": ["", /^(LJJM-[RD])/, "$1"], "MOSRAC|Shenzhen Mosrac": ["Mosrac", /Linear-Joint/, "U linear joint"],
    "CoDroid": ["", /(SA|PA)\d/, "CoDrive $1"], "Motorevo": ["", /^RR-HA/, "RR-HA", /PA/, "PA"],
        "Leaderdrive": ["", /^KA/, "KAH / KAS", /^KMF/, "KMF"], "LKMTECH": ["", /^MH?F/, "MF / MHF"],
    "Unitree": ["", /^GO-/, "GO-M8010", /^(N\d|W4|IM)/, "N", /^M107/, "M107", /^YS/, "YS", ANY, "robot joints"],
    "RealMan": ["", /^(WH[GJ])/, "$1"],
    "SEA MOTION": ["", /^JYH/, "JYH", /^Plan/, "planetary modules"],
    "JIECANG|Jiecang": ["Jiecang", /^JC([A-Z])M/, "JC$1M", ANY, "micro joints"], "PNDbotics": ["", /-P$/, "planetary", ANY, "harmonic"],
    "Booster Robotics": ["Booster", /^E|K1/, "K1 joints", /T2/, "T2 joints", ANY, "T1 joints"],
    "Guohua Intelligent": ["Guohua", /^G([HP])/, "G$1"], "SigGear": ["", /^CP[MB]/, "CPM / CPB", ANY, "SG"], "TTBOT": ["", /^HJ/, "HJ"],
    "Synapticon": ["", /^(ACTILINK-..)/, "$1"], "Daran": ["", /(PDA|HCA)/, "$1"],
    "RobStride": ["", /EduLite/, "EduLite", ANY, "RS"], "Universal Robots": ["", /^CB3/, "CB3 / e-Series joints", ANY, "UR-Series joints"],
    "igus": ["", /ReBeL/, "ReBeL", ANY, "RL-D / RL-S"],
    "NANGU": ["", /^NG/, "NG servos", ANY, "K / T joints"], "LinkDynamics": ["", /ZG|HT/, "ZG / HT", /^P/, "P"],
    "Xynova|XYNOVA": ["Xynova", /^HR/, "HR", ANY, "PR"],
    "Zhidongli Robot": ["Zhidongli", /^Force/, "force-control harmonic", ANY, "planetary modules"],
    "Kinova": ["", /KIMA/, "KIMA", ANY, "K / KA"], "Direct Drive Tech": ["", /^HMD/, "HMD", /^M\d/, "M", /^P/, "P"],
    "Agility Robotics": ["Agility", /^(\w+)/, "$1 joints"], "ChangingTek Robotics": ["ChangingTek", /^CT/, "CTSM"], "MagicLab": ["", /^[PDT]\d/, "P / D / T"],
    "AgiBot": ["", /^Power/, "PowerFlow", ANY, "robot joints"], "Kinco": ["", /MH/, "iFMH"],
    "ZDL Robotics|ZDL": ["ZDL", /^(\w+)/, "$1 Module"],
    "Jiangsu Fulling Motor|Fulling Motor": ["Fulling", /iSVD/, "iSVD", /BLW/, "BLW", ANY, "HSV"],
    "Reach Robotics": ["", /^(\w+)/, "$1"],
    "Hunan Meihu Intelligent Manufacturing": ["Meihu"], "DUCO (Siasun)": ["Siasun"],
    "NCZOBOE": ["", /^DES/, "DES servos"],
    "maxon|Maxon Group": ["maxon", /^(HEJ|HPJ|EC-i|ECX TORQUE|ECX FLAT)\b/, "$1", /frameless D/i, "EC frameless DT", /frameless H/i, "EC frameless HT", /^EC \d+ flat/, "EC flat", /^Exo/, "Exoskeleton Joint"],
    // ---------- servos ----------
    "Feetech|FEETECH": ["Feetech", /^STS?[-\d]/, "ST / STS", /^SC(S|-)/, "SC / SCS", /^SM/, "SM", /^F[TBIRSU]-/, "FT / FB (PWM)", /^HL/, "HL", ANY, "HD / AP"],
    "Hitec": ["", /^HS-[57]\d{3}/, "HS digital", /^HS-/, "HS analog", /^HSR/, "HSR", /^HS[BI]/, "HSB / HSI", /^MDB?/, "MD", /^D/, "D"],
    "ROBOTIS": ["ROBOTIS DYNAMIXEL", /-([YQ]) /, "$1", /(MX|AX|RX|EX)-/, "$1", / P[HM]\d/, "P", / [HML]\d/, "PRO", ANY, "X"],
    "FashionStar": ["", /^[RH]X/, "RX / HX", /^[RH]A/, "RA / HA", /^[RH]P/, "RP / HP", ANY, "W"],
    "Futaba": ["", /^RS/, "RS", /^BL[AS]/, "BLA", /^A[CD]/, "AD", /^AJ/, "AJ"],
    "KPower|Kpower": ["KPower", /^HB\d/, "HB", /^RC/, "RC", /^PL/, "PL", ANY, "servos"],
    "GDW": ["", /^DS/, "DS", /^[GF]\d/, "G", /^BLS/, "BLS"],
    "Hiwonder": ["", /^LDX?/, "LD", /^LX/, "LX", /^HT/, "HTD / HTS"], "Kondo Kagaku": ["Kondo", /^(B3M|PMX)/, "$1"], "AGFRC": ["", /^A\d/, "A", ANY, "B / SA"],
    "Waveshare": ["", /^(ST|SC|RSBL)\d/, "$1"], "goBILDA": ["", /^2000/, "2000 Series Dual Mode", ANY, "Proton"],
    // ---------- motors ----------
    "MAD Components": ["MAD", /^AM\d/, "AM", /^M\d/, "M", /^V\d/, "V", /^X\d/, "X", /^VAX/, "VAX", /^\d/, "4-digit multirotor", /^(KONKER|HUNTER|Runner)/, "$1", /^B[LS]C/, "BSC", / CM\d/, "CM", / FS\d/, "FS", / XC\d/, "XC"],
    "T-Motor": ["", /^(Antigravity|Navigator)/, "$1 MN", /^P\d/, "P", /^V\d/, "V"],
    "Allied Motion (Allient)": ["Allied Motion", /KMF/, "KinetiMax HPD", /^Mega/, "Megaflux", ANY, "HT"],
    "ETEL S.A.": ["ETEL", /^(TM[BCKLM]\+?)/, "$1"], "Kollmorgen": ["", /^TBM2G/, "TBM2G", /^Cart/, "Cartridge DDR"],
    "Yaskawa": ["", /^(SGM7.|SGMC.)/, "$1"], "Moog": ["", /^(DBE?)/, "$1"], "ThinGap": ["", /^TG[IO]/, "TGI / TGO"], "Tecnotion": ["", /^(Q[A-Z]+)/, "$1"],
    "CubeMars": ["", /^GL? ?\d/, "GL / G"], "Lin Engineering": ["", /^F?CP|^FC/, "FC / FCP"], "Akribis Systems": ["Akribis"],
    "Scorpion": ["", /^HK/, "HK", /^A/, "A"], "Vector Technics": ["", /\b(SL|PRO|FW|VTOL)\b/, "$1"], "AXI Model Motors": ["AXI", ANY, "outrunners"],
    "Faulhaber|FAULHABER": ["Faulhaber", /(BXT|BX4|BP4|BXI)/, "$1", /BH[ST]$/, "BHS / BHT", ANY, "B"],
    "Novanta (Applimotion)": ["Novanta", /^Omni\+/, "Omni+", /^Agi/, "Agility", ANY, "Omni"], "TQ-RoboDrive": ["TQ RoboDrive", /ILM-E/, "ILM-E", /ILM/, "ILM"],
    "Alva Industries": ["Alva", /^(\w+Torq)/, "$1"], "Mitsubishi Electric": ["Mitsubishi", /^(TM-R(FM|G2M|U2M))/, "$1"],
    "iPower / iFlight": ["iFlight", /^i?(?:Power )?G/, "iPower GM", /XING/, "XING", /eX/, "eX"], "MOONS'": ["", /^VK/, "VK"],
    "DINGS' Motion": ["DINGS'", /(ZWC|ZYCC)/, "$1"], "SCHUNK": ["", /^(ERT|PRH)/, "$1"],
    "Constar": ["", /^B[OS]/, "BO / BS", ANY, "coreless"], "ODrive Robotics": ["ODrive", /^[MD]\d/, "M / D", /^Bot/, "BotWheel", ANY, "servomotors"],
    "Rozum Robotics": ["Rozum"],
    "ECM PCB Stator Tech|ECM PCB Stator": ["ECM", /^Eight/, "Eight Ball", ANY, "PrintStator"],
    "mjbots": ["", /mj5/, "mj5208", ANY, "qdd100"],
  };
  // makers with one family: vendor[|spelling] > [short maker name >] series
  const ONE = `
    Ctech-Alpha > ZK-RI; GYEMS > RMD-X; SEmotor > SETZ; AxFlux Technology Limited|AxFlux > AxFlux > SETZ; Sunsoar (Sinofaraday) > Sunsoar > RJM;
    Zhejiang Zhengke Motor > Zhengke > TS; Westwood Robotics > Westwood > BEAR; SENSODRIVE > SensoJoint; Fukuta > joint modules; Huayan Robotics > Huayan > joint modules;
    Aeon Robotics > AeonDrive > ADx; CoMotion > KM; IAI > RCP2-RT; UBTECH > Walker Tienkung joints; Lingshu Zhike > Lingshu > LS;
    Doosan Robotics > Doosan > robot arm joints; LG Electronics > LG > AXIUM; Neuromeka > CORE; RobotDigg > HT; Samhyun > AXLON; JxPneumatic Store > E20; Wingxine > ASME;
    Abass Motion > PG / W; ASAGE Robots > ASAGE > PRJM; INNFOS > SCA; Linkhou > LH-JM; FAW > FJM; Kunshan Jingyue > DM; SEENPIN > XG; RobCo > Drive module; ENVO > EM;
    NSK > humanoid joints; Tesla > Optimus joints; VLAI Future Power > VLAI > ; Apptronik > Apollo joints; Berkeley Humanoid Lite > cycloidal;
    MAKIINA|MICBOT|NiMotion|YASA > ; CX Robotics > CXR / CXL; Juwei Technology > Juwei > JW; Rainbow Robotics > RB-Y1 joints; Schaeffler > humanoid joints;
    Sesame Motor > Sesame > PJM; Studica > Multi-Mode Smart Servo; Pollen Robotics > Orbita; Unbranded (AliExpress) > Unbranded > joints; Dephy > ActPack;
    FLD AxialMotion|FLD AxialMotion Lab > FLD AxialMotion > FLD; ODRI|ODRI (MPI / NYU) > ODRI > Actuator Module; Angel Robotics > SAM; Hyundai Mobis > Atlas joints;
    KUKA > LBR iiwa joints; EFNA|Foxtechrobot|Shanghai Waybot Technology > joint modules; EngineAI|ROBOTERA > robot joints; Xiaomi > CyberGear;
    DJI|DJI RoboMaster > DJI > RoboMaster; Sumitomo Drive Technologies > Sumitomo > TUAKA; KingKong Technology > KingKong > TS; Shanhigh > SHRB; Servotecnica > SVTM;
    Suzhou Gearsway > Gearsway > BK; Dongbu Robot > Dongbu > HerkuleX DRS; N Robotics > Actuator; Sr3 Robotics > RoboDriveWheel; DSSERVO > DS / DES;
    REV Robotics > REV > Smart Robot Servo; Siemens > SIMOTICS T-1FW6; Genesis Robotics|Genesis Motion > Genesis > LiveDrive; Yunxi (云熙机电) > Yunxi > YT; Vertiq > modules;
    M5Stack > Unit Roller; Hebei Yujie > CT; Hacker Motor > Hacker > Q; Boreasa > slotless; Portescap > EC; Wheemo > WxF; LZ Design > FES; Keigan > KM-1;
    Nidec|Tonghe Intelligence > humanoid frameless; Safran > ENGINeUS; Kontronik > Pyro; JEO|JEO (Yinci) > JEO > ; Fourier > FSA; Lynxmotion > LSS; Nikon > C3 eMotion;
    TECO > CJM; Xuanji > AT; Axon Robotics > Axon > Servo MK2; Halodi / 1X > REV01; Aerotech > S-Series;`;
  const RULES = new Map(), SEEN = new Map(), FRONT = new Map(), esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  for (const [names, [short, ...rules]] of Object.entries(MAKERS)) for (const v of names.split("|")) RULES.set(v, { short: short || v, rules });
  for (const row of ONE.split(";").map((x) => x.split(">").map((y) => y.trim())).filter((x) => x.length > 1))
    for (const v of row[0].split("|")) RULES.set(v, { short: row.length > 2 ? row[1] : v, rules: [ANY, row.at(-1)] });
  // the maker's name in front of a product name, whole ("T-Motor U8") or its first word ("Hacker Q80", "MAD M10"), as often as it is there
  const bare = (name, vendor, short) => {
    let re = FRONT.get(vendor);
    if (!re) { const words = [vendor, short, short.replace(/ DYNAMIXEL$/, ""), vendor.split(/ (?!$)/)[0]].sort((a, b) => b.length - a.length).map(esc).join("|");
      FRONT.set(vendor, re = new RegExp(`^(?:(?:${words})(?![\\w.-]) *(?:Components )?)+`, "i")); }
    return name.replace(re, "").trim() || name;
  };
  const general = (s) => { const m = s.match(/^[A-Za-z+]+(?:[-_ ]+[A-Za-z+]+)*/); return m && m[0].length <= 24 ? m[0] : ""; };
  const find = (vendor, name) => {
    const M = RULES.get(vendor) || { short: vendor, rules: [] }, s = bare(name, vendor, M.short);
    let series = null;
    for (let i = 0; i < M.rules.length && series === null; i += 2) { const m = s.match(M.rules[i]) || (vendor === "ROBOTIS" && name.match(M.rules[i])); if (m) series = M.rules[i + 1].replace(/\$(\d)/g, (_, n) => m[n] || ""); }
    if (series === null) series = general(s);
    const own = M.short.split(" ")[0]; // "ZHR Motor" + "ZHR-H" -> "ZHR Motor H"
    if (series.toLowerCase().startsWith(own.toLowerCase()) && !/^[a-z+]/i.test(series.slice(own.length))) series = series.slice(own.length).replace(/^[-_ ]+/, "");
    return series ? M.short + " " + series : M.short;
  };
  return (r) => {
    const vendor = String(r.vendor || "").trim(), name = String(r.name || "").trim(), k = vendor + "\n" + name;
    let f = SEEN.get(k); if (f === undefined) SEEN.set(k, f = find(vendor, name) || "Unknown maker"); return f;
  };
})();
