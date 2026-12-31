"""What a reader sees of a motor's or joint's record: doubts as sentences, one row per fact, one spelling per unit, no codes.

Only the page copy goes through here (explorer_data.py). data/ keeps every flag, key and unit as collected, because the builder reads them.
    doubts(flags)      sentences; notes about how we collected are left out
    specs(entries)     specs_extra without repeats and with units spelled one way
    basis(field, v)    words for R_basis / Kt_basis / I_basis codes
"""
import re

from common import flag_text

# ---------- doubts ----------
# about our own work, or a plain fact the record already shows: not a doubt for a reader
WORK = re.compile(
    r"claude|gemini|chatgpt|codex|^REV-\d{4}_|^rev\d{4}_|remediat|registry|^drop_|completeness|enrich|corroborat|wrc_?20|_verified$|verified_vs|spot.?check|"
    r"manual_hunt|SEARCHED|blocked list|reviewer|^reviewed|^filed|^lineage|^same_sku|sku_distinct|indexed|^new_variant|^new_sku|_new_sku|merged_table|parsed|"
    r"live_fetch|not_fetched|^out_of_focus|^servo_class|^box_|^unit_converted|^converted_units|^cny_converted|^temp_-|^wheel_joint|^robot_spare_part|"
    r"^image_(?!shows_)|^country_assumed|^route:|^integrated_servo|^no_integrated|^no_driver|^drive_external|^direct_drive|^hollow_shaft|^rectangular|^pwm_only|"
    r"^over_\d+_Nm|^configuration_crosscheck|^omitted_|^secondary_check|^manufacturer_(table|design)|^current_manufacturer|^over_200|^series_ratio|"
    r"^selected_one|^no_stock_claim|^listing_url|^supply_\d|^endcap|^winding_[A-Z0-9]+$|^winding_star$|^duty_|^ciif|^lz_bot|^quick_selection|^moq_|^vat_|"
    r"^tax_|^stock_|^restock|^store_avail|^availability|^seller_(?!reports_|backorder)|^sample_price|^charge_on|^listed_unit|^price_(unknown|undated)|^bom_price|^torque_sensing_via|"
    r"^small_anchor|^award_qty|^offer_|^alternate_price|^price_url|url_mapping|not_entered|truncated|^torques?_converted|_vs_comp\d|^same_code_distinct|"
    r"see specs_extra|specs_extra|canonical|^xlsx_|^datasheet_header_typo|^pdf_|^same_maker|^note:XK|_added$|hollow_false|^R_basis settled|\bstored\b", re.I)
SAY = [(re.compile(p), t) for p, t in (   # each sentence may say only what the code says; a code that carries figures or a reason keeps them (no entry here)
    (r"^peak_duration_(unknown|unspecified)|^T_peak_duration_unknown|^output_torque_duty_unspecified", "The maker doesn't say how long the peak torque can be held"),
    (r"^peak_(basis_unknown|torque_basis_unknown)|^start_stop_T_peak_unstated", "The maker doesn't say what its peak torque means"),
    (r"^(peak_basis_start_stop|peak_is_start_stop|T_peak_is_start_stop|peak_torque_is_start_stop)", "The peak torque is the one for starting and stopping"),
    (r"^peak_is_stall|^stall_based|^stall_only|^peak_current_is_locked", "The peak figures are at stall"),
    (r"^peak_from_simulation_limit", "The peak torque is the limit in the maker's simulation file"),
    
    (r"^(instantaneous_max|T_max_is_inst|instantaneous_limit)", "The highest torque is for an instant only"),
    (r"^(T_rated_is_continuous_stall|continuous_stall_torque_at_zero|T_stall_is_continuous)", "The rated torque is the continuous torque at standstill"),
    (r"^(rated_torque_at_2000|T_rated_is_rated_torque_at_input_2000)", "The rated torque is at 2,000 rpm of the motor"),
    (r"^rated_speed_at_half", "The rated speed is at half the rated torque"),
    (r"^(Kt|kt)_(current_)?basis_(unstated|not_stated|unknown)|^(current|I)_(basis|convention)_(unstated|not_stated|unknown|unspecified)|^I_rated_basis_unstated|^motor_current_convention|^web_current_basis|^I_basis_phase_rms_or|^I_basis:page prints",
     "The maker doesn't say whether current is rms or peak"),
    (r"^family_row:torques_are_the_highest", "One row for the whole family: the torques are the highest over its gear ratios, not what every ratio gives"),
    (r"^rated_torque_column_span_unverified", "Which versions the rated torque belongs to is not certain from the table"),
    (r"^temp_max_is_winding", "The highest temperature is the winding's protection limit"),
    (r"^encoder_bits_from_driver_table_position_unstated", "The table doesn't say whether the encoder is on the motor or on the output"),
    (r"^max_current_labeled_持续", "The current shown as peak is the maker's maximum continuous current"),
    (r"^image_shows_(product_family|e_variant)", "The picture shows the series or a sister version, not this exact one"),
    (r"^secondary_check:lineage_suspect_Leadshine", "This looks like a Leadshine product under another name"),
    (r"^seller_reports_discontinued", "A seller says it is discontinued"), (r"^seller_reports_sales_suspended", "A seller says sales are suspended"),
    (r"^seller_backorder_message", "It was on back order when checked"),
    (r"^continuous_torque_stored_as_rated", "The rated torque is the maker's continuous torque"),
    (r"^winding_requires_confirmation", "Which winding this version has should be confirmed with the maker"),
    (r"^Kv_basis_unstated", "The maker doesn't say whether the speed constant is at the motor or at the output, or per which volts"),
    (r"^Kt_side_output", "The torque constant is at the output, as the maker's manual defines it"),
    (r"^[Kk]t_side_(un|not_)|^torque_constant_shaft_uns", "The maker doesn't say whether the torque constant is at the motor or at the output"),
    (r"^J_side_un|^J_(shaft|basis)_(un|not_)|^J_rotor_basis_un|^inertia_basis_unclear", "The maker doesn't say whether the inertia is at the motor or at the output"),
    (r"^power_rated_is_joint_rated_power", "The rated power is the whole joint's, not the motor's alone"),
    (r"^R_basis_(unstated|unknown)", "The maker doesn't say how the resistance is measured"),
    
    (r"^R_L_pole_pairs_not_published", "The maker publishes no resistance, inductance or pole count"),
    (r"^R_L_J_not_published", "The maker publishes no resistance, inductance or inertia"),
    (r"^Kt_R_L_pole_pairs_mass_inertia_not", "The maker publishes no torque constant, winding data, mass or inertia"),
    (r"^Kt_R_J_(pole_pairs_)?(not_published|unpublished)", "The maker's sheet gives no torque constant, resistance or inertia"),
    (r"^Kt_(unpublished|not_published)", "The maker publishes no torque constant"),
    (r"^[Kk]t_rms_basis_", "The torque constant is read as per rms current, because the sheet gives its currents in rms"),
    (r"^Kt_R_basis_not_stated", "The maker doesn't say how the torque constant and resistance are measured"),
    (r"^Kt_R_are_frameless", "The torque constant and resistance are the bare motor's"),
    (r"^motor_values_from_(sister_brand|the_same_eRob)", "The motor's figures come from a sister product"),
    (r"^price_(from_|url_mapping_from_)search", "The price was read in a search result, not in the shop"),
    (r"^(reducer_model_from_search_snippet|snippet_only:reducer)", "The reducer model was read in a search result"),
    (r"^(via_search_summary|preview_only|search_snippet|source_via_search_snippet|values_from_search_snippet|snippet_only|summary_only|secondary_source:search_(snippet|preview))|^secondary_source:.*search-preview text only", "Values come from a web search summary; the maker's page was not read"),
    (r"^secondary_source:eriksenroboticparts", "The files come from the maker's export site"),
    (r"^backorder", "It was on back order when checked"), (r"^dealer_special_order", "Dealers order it in specially"),
    (r"^peak_duration_(unspecified_)?(upper_bound|le_|under|strictly_less|max)", "The peak torque holds only for a short time"),
    (r"^peak_duration_(lower_bound|>)|^peak_torque_duration_printed_as_>|^peak_defined_as_gt", "The peak torque holds for at least a few seconds"),
    (r"^audit: .*(continuous current|最大持续电流)", "The current shown as peak is the maker's maximum continuous current"),
    (r"^audit: .*× I_peak", "The torque constant, peak current and peak torque were compared with each other; the kind of current is not confirmed"),
    (r"^J_(is_single_encoder_no_brake|rotor_is_non_brake|without_brake)|^rotor inertia without brake|^J_values_for_\w*(without|no)_brake", "The inertia is for the version without brake"),
    (r"^(J_not_published|J_rotor_not_published)", "The maker publishes no inertia"),
    (r"^(I_rated_I_peak_not_published)", "The maker publishes no currents"),
    (r"^(ratio_unknown|ratio_unpublished|ratio_not_stated)", "The gear ratio is not stated"),
    (r"^ratio_from_model", "The gear ratio is read from the model number"),
    (r"^gear_(type|topology)_(unstated|not_stated|unconfirmed)|^gear_class_assumed", "The maker doesn't say what kind of gear it is"),
    (r"^backlash_(is_)?upper_bound", "The backlash is an upper limit"), (r"^noise_is_upper", "The noise is an upper limit"),
    (r"^picture_shows_series", "The picture shows the series, not this exact version"),
    (r"^picture also shows (.+)", "The picture also shows other motors"),
    (r"^mass_range_only", "The maker gives a range for the mass"), (r"^mass_unknown", "The mass is not published"), (r"^mass_stated_approx", "The mass is approximate"),
    (r"^mass_excludes_(lead|cable)", "The mass leaves out the cables"), (r"^mass_excludes_optional_brake|^brake_optional_unbraked", "The mass is without the optional brake"),
    (r"^mass_and_L_are_with_driver", "Mass and length include the driver"), (r"^length_includes_output", "The length includes the output shaft"),
    (r"^OD_(unknown|not_)", "The outer diameter is not published"), (r"^(OD_L|OD_from|OD_L_read)", "The size is read from a drawing"),
    (r"^J_out_is_reflected|^inertia_basis:reflected", "The output inertia is the rotor's seen through the gear"),
    
    (r"^J_is_single_encoder_with_brake", "The inertia is for the version with brake"),
    (r"^J_from_sister", "The inertia comes from a sister product"), (r"^R_from_sister", "The resistance comes from a sister product"),
    
    (r"^(L_R_are_phase_to_phase|inductance_line)", "Resistance and inductance are between two wires"),
    (r"^source_Kv_Kt_inconsistent", "The maker's speed constant and torque constant don't fit each other"),
    
    (r"^(secondary_source|source_third_party|source_reseller|specs_via_reseller|secondary_table|.*reseller_transcription|retailer_spec)", "Values come from a copy or a reseller, not from the maker's own site"),
    (r"^not_sold_separately", "It is not sold on its own"), (r"^manufacturer_discontinued", "The maker has discontinued it"),
    (r"^specs_unpublished", "The maker publishes no figures"), (r"^voltage_range_from_48V", "The voltage range is 48 V plus or minus the maker's tolerance"),
    
    (r"^Kt_out_looks_motor_side", "The torque constant looks like the motor's, not the output's, so no Km is worked out from it"),
    (r"^Kt_basis_withheld", "The maker doesn't say whether the torque constant is per rms or peak current"),
    
    (r"^inferred answer removed", ""), (r"^motor_match_worked_out:\s*(\S+)", "The motor inside is worked out from its figures; the maker doesn't name it"),
    
    
    (r"^J_rotor_is_reducer_input", "The inertia is the whole input side's: rotor and gear input"),
    (r"^(speed_noload_converted|stiffness_(is_K3_)?converted|stall_torque_converted|Kt_converted|L_label|R_basis_(from_label|as_labelled)|bore_from_ID|encoder_bits_are_onboard|temp_|"
     r"manual_V\d\S*explicit|inertia_rows|pole_pairs_from|note:XK)", ""),
    (r"^voltage_max_V_is_spec_range", "The top voltage is the maker's working range; the drive's alarm is higher"),
    (r"^hv_dc_bus", "It runs on a high-voltage DC supply; no rated voltage is given"),
    (r"^drawing_mass_requires|^brake_encoder_option|^Brake and encoder configuration", "The mass depends on which brake and encoder are chosen"),
    (r"^frame_only_torque", "The torque is a range for the whole frame size"),
    (r"^T_stall_same_value", "The maker calls the same torque stall in one language and peak in the other"),
    (r"^Kv_equals_noload", "The speed constant is probably at the output"),
    (r"^datasheet_text_copies|^same_line_as|^lineage", "This looks like the same product as another maker's"),
    (r"^peak_current_phase", "The peak current is per phase, rms"),
    (r"^ratio_specific_torque", "The torque for this gear ratio is not confirmed"),
    (r"^(?:rebadged|white_label)[^:]*:(\w+)", "This looks like another maker's product under a new name"),
)]
HEAD = re.compile(r"^(basis|note|audit|catalog_difference|R|J_rotor|Kt|T_rated|peak_basis|I_basis|variant_basis|conflict|\w+_(?:basis|unstated|difference|settled))\s*:\s*(?=\S+ \S+ \S+)")
PAREN = re.compile(r"\s*\((?:[^()]*\d{8}[^()]*|(?:claude|codex|gemini|chatgpt)_[^()]*|x1e-?\d+|brief:[^()]*|manual_hunt[^()]*)\)", re.I)
LABEL = {"Kt_motor_NmA": "torque constant", "Kt_out_NmA": "torque constant at the output", "Kt_NmA": "torque constant", "Kv_rpm_per_V": "speed constant", "R_ohm": "resistance",
         "L_mH": "inductance", "speed_noload_rpm": "no-load speed", "speed_rated_rpm": "rated speed", "speed_max_rpm": "top speed", "voltage_max_V": "highest voltage",
         "voltage_min_V": "lowest voltage", "encoder_motor_bits": "motor encoder resolution", "encoder_out_bits": "output encoder resolution", "J_out_kgm2": "output inertia",
         "power_rated_W": "rated power", "pole_pairs": "pole pairs", "height_mm": "height", "I_rated_A": "rated current", "I_peak_A": "peak current", "R_basis": "how the resistance is measured",
         "Kt_basis": "what current the torque constant is per", "T_rated_Nm": "rated torque", "T_peak_Nm": "peak torque", "T_max_Nm": "highest torque", "T_stall_Nm": "stall torque",
         "Kt_out": "torque constant at the output", "Kt_motor": "torque constant", "motor_constant_Km": "Km", "ratio": "gear ratio", "T_rated": "rated torque", "T_peak": "peak torque",
         "T_stall": "stall torque", "I_peak": "peak current", "I_rated": "rated current", "J_rotor": "rotor inertia", "J_out": "output inertia", "stator_OD_mm": "stator diameter"}
for _k, _v in LABEL.items():
    flag_text.FIELD.setdefault(_k, _v)
_WORDS = re.compile(r"(?<![\w.])(" + "|".join(sorted(map(re.escape, {**flag_text.FIELD, **LABEL}.keys() - flag_text.WORDS), key=len, reverse=True)) + r")(?![\w])")
_num = lambda s: re.sub(r"(?<![A-Za-z\d.])\d+\.\d+(?:e-?\d+)?(?![\d.])", lambda m: f"{float(m[0]):.4g}" if "e" not in f"{float(m[0]):.4g}" else m[0], s)


def words(s):
    """Field codes inside a text put into words; other joined_up codes lose their underscores."""
    s = _WORDS.sub(lambda m: LABEL.get(m[1]) or flag_text.FIELD.get(m[1]) or m[1], s)
    return re.sub(r"(?<=[A-Za-z0-9])_(?=[A-Za-z0-9])", " ", s)


def _clip(s, n=230):
    if len(s) <= n:
        return s
    out = ""
    for part in re.split(r"(?<=[.;])\s+", s):
        if out and len(out) + len(part) > n:
            break
        out = (out + " " + part).strip()
    return out.rstrip(";") if len(out) <= 1.5 * n else out[:n].rsplit(" ", 1)[0] + "…"


# words about our own files inside a note that is worth keeping
STRIP = [(re.compile(p, re.I), t) for p, t in (
    (r"\s*\((?:official )?(?:filed|stored)\)|\s*\(specs_extra\)|[;,]? (?:the )?(?:page|datasheet|drawing|official)? ?values? (?:is )?(?:filed|stored)|, see specs_extra|\s*in specs_extra", ""),
    (r"\b(?:the )?(?:published |legacy )?registry\b", "an earlier source"), (r"\bstored as\b", "shown as"), (r"\bnot (?:filed|stored)\b", "not used"), (r"\b(?:filed|stored)\b", "used"))]
DISAGREE = re.compile(r"conflict|disagree|differ|varian|_vs_| vs | against ", re.I)
OURS = re.compile(r"claude|gemini|chatgpt|schema|\.json|\.py\b|\.md\b|\bagents?\b|collector|supersedes|should_migrate|brief:|_not_in_registry|maker_alias_candidate|same_code_distinct|^reviewed:|found_in_|sweep|^unit_converted|^converted_units|^lineage_check|^image_not_fetched", re.I)


def _strip(f):
    for p, t in STRIP:
        f = p.sub(t, f)
    return f


def _tidy(s):
    s = re.sub(r"(?:(?<=[.;])|^)\s*(?:Retain|Keep|[Pp]reserve both|Revision and measurement conditions)\b[^.;]*[.;]?", "", s).strip()   # instructions to ourselves
    s = re.sub(r"\s*[;,]+\s*\.?$", ".", s)   # what is left of "...; preserve both until ..." ends as a sentence
    s = re.sub(r"; an earlier entry had the unit as kg·m²", "", s)   # about our own records, not the part
    s = re.sub(r"(?<=[a-z]):(?=[A-Za-z])", ": ", words(_num(s)))
    return re.sub(r"\bgear gear ratio\b", "gear ratio", s)


def sentence(flag):
    f = PAREN.sub("", str(flag)).strip()
    if not f or f == "None":
        return None
    f = re.sub(r"^conflict:(?:published|legacy)_registry_", "conflict:", f)
    m = re.match(r"^omitted_source_variance:(\w+):base=(.+?)_src=(.+)$", f)
    if m:
        f = f"conflict:{m[1]}:{m[2]} vs {m[3]}"
    m = re.match(r"^conflict:maker_catalogue_\w+?_vs_web_table:\s*(.+)$", f)
    if m:
        return flag_text._cap(_clip(_tidy("The maker's catalogue and website disagree: " + m[1])))
    m = re.match(r"^conflict:([A-Za-z]+(?:_[A-Za-z0-9]+)*?)(?:_vs_registry)?(?::\s*(.+))?$", f)
    if m and " " not in m[1]:
        name = LABEL.get(m[1]) or flag_text._f(m[1])
        return flag_text._cap(_clip(_tidy(f"Sources disagree on {name}" + (f": {_strip(m[2])}" if m[2] else ""))))
    for p, t in SAY:
        if p.search(f):
            return flag_text._cap(t) or None
    if flag_text.INTERNAL.search(f) or OURS.search(f):
        return None
    if " " not in f and not DISAGREE.search(f) and WORK.search(f):
        return None
    m = re.match(r"^implausible:([\w.]+)(?::(.+))?$", f)
    if m:
        return flag_text._cap(_tidy(f"{LABEL.get(m[1]) or flag_text._f(m[1])} looks implausible" + (f": {m[2].strip()}" if m[2] else "")))
    if re.search(r"snippet|_not_fetched$", f, re.I) and not DISAGREE.search(f):
        return "Some figures were read in a search result, not on the page itself."
    f = _strip(f)
    m = HEAD.match(f)
    if not m and " " not in f:
        for p, fn in flag_text.RULES:
            q = p.search(f)
            if q:
                return flag_text._cap(_tidy(fn(q)))
    if not m and re.match(r"^(derived|from_drawing|read_from_image|read_in_search_result|doubt|noted|check|price_\w+|image):", f):
        k, _, rest = f.partition(":")
        rest = rest.strip()
        q = re.match(r"^([A-Za-z]\w*_\w+|Km|gear|ratio|speed|size|brake|name|repeatability)\s+(?=\S)", rest) if k in ("doubt", "noted") else None   # noted: said to the reader, but Km and inertia still stand (merit.py)
        if q:   # "doubt:price_usd the shop now asks 55 USD" -> "Price: the shop now asks 55 USD"
            joins = re.match(r"(and|or|of|is|was)\b", rest[q.end():])   # "resistance and inductance: ...", "bore is ..." already read on
            return flag_text._cap(_clip(_tidy(f"{LABEL.get(q[1]) or flag_text._f(q[1])}{'' if joins else ':'} {rest[q.end():]}")))
        lead = {"derived": "Worked out, not printed", "from_drawing": "Read from a drawing", "read_from_image": "Read from a picture of the sheet", "read_in_search_result": "Read in a search result", "doubt": "Doubtful" if " " not in rest else None, "check": "To check", "image": "Picture"}.get(k)
        return flag_text._cap(_clip(_tidy((f"{lead}: " if lead else "" if k in ("doubt", "noted") else k.replace("_", " ") + ": ") + rest)))
    f = f[m.end():] if m else f.replace("_", " ") if " " not in f and not _WORDS.search(f) else f
    return flag_text._cap(_clip(_tidy(f)))


# a sentence that says something is missing, and the field that would prove it wrong on this record
ABSENT = {"The maker publishes no torque constant.": ("Kt_motor_NmA", "Kt_out_NmA"), "The maker publishes no resistance, inductance or pole count.": ("R_ohm", "L_mH", "pole_pairs"),
          "The maker publishes no resistance, inductance or inertia.": ("R_ohm", "L_mH", "J_rotor_kgm2", "J_out_kgm2"), "The maker's sheet gives no torque constant, resistance or inertia.": ("Kt_motor_NmA", "Kt_out_NmA", "R_ohm", "J_rotor_kgm2", "J_out_kgm2"),
          "The maker publishes no torque constant, winding data, mass or inertia.": ("Kt_motor_NmA", "Kt_out_NmA", "R_ohm", "mass_g", "J_rotor_kgm2"), "The maker publishes no inertia.": ("J_rotor_kgm2", "J_out_kgm2"),
          "The maker publishes no currents.": ("I_rated_A", "I_peak_A"), "The mass is not published.": ("mass_g",), "The outer diameter is not published.": ("OD_mm",), "The gear ratio is not stated.": ("ratio",)}


def doubts(flags, r=None):
    out = []
    for f in flags or []:
        s = sentence(f)
        if s in ABSENT and r and any(r.get(k) is not None for k in ABSENT[s]):
            s = re.sub(r"^The maker publishes no|^The maker's sheet gives no", "One of the documents read gives no", s) if s.startswith("The maker") else None   # another source filled it
        if r and r.get("T_peak_Nm") is None and r.get("T_max_Nm") is None and s == "The maker doesn't say how long the peak torque can be held.":
            s = None   # no peak torque is shown
        if r and r.get("I_peak_A") is None and s:   # nothing is shown as peak on this record
            if s.startswith("The current shown as peak is"):
                s = "The maker gives a maximum continuous current and no peak."
            elif s.startswith("The torque constant, peak current and peak torque were compared"):
                s = None
        if r and r.get("compared") and s in ("Values come from a web search summary; the maker's page was not read.", "Some figures were read in a search result, not on the page itself."):
            s = None   # a later round opened the maker's page and compared the figures
        if s and not OURS.search(s) and s not in out:
            out.append(s)
    return out


# ---------- extra figures ----------
UNIT = {"": "", "nm": "N·m", "n·m": "N·m", "n*m": "N·m", "n m": "N·m", "n.m": "N·m", "c": "°C", "degc": "°C", "bits": "bit", "ohm": "Ω", "ohms": "Ω", "mohm": "mΩ",
        "kg.cm": "kgf·cm", "kgf*cm": "kgf·cm", "kgf.cm": "kgf·cm", "kg·cm": "kgf·cm", "kgf*cm/a": "kgf·cm/A", "kg.cm/a": "kgf·cm/A", "kgfcm": "kgf·cm", "deg": "°", "degree": "°", "degrees": "°", "arms": "A rms", "a rms": "A rms", "a(rms)": "A rms",
        "s/60deg": "s/60°", "s per 60°": "s/60°", "g cm²": "g·cm²", "g*cm2": "g·cm²", "gcm2": "g·cm²", "kg*cm2": "kg·cm²", "kg.cm²": "kg·cm²", "kg.m2": "kg·m²", "kg.m²": "kg·m²", "kg*m2": "kg·m²", "kg m²": "kg·m²",
        "g*mm^2": "g·mm²", "v dc": "V DC", "vdc": "V DC", "vac": "V AC", "v ac": "V AC", "mbps": "Mbit/s", "bps": "bit/s", "us": "µs", "uh": "µH", "khz": "kHz", "%rh": "% RH", "pulse/rev": "pulses/rev",
        "integer id": "", "id": "", "count": "", "units": "", "boolean": "", "basis": "", "none": "", "–": "", "—": "", "index": "", "model": "", "model number": "", "pc": "", "pcs": "", "piece": "", "pieces": "", "oz·in": "ozf·in", "oz-in": "ozf·in", "ratio": "", "factor": "", "1": "", "-": "", "code": "",
        "n.m/rad": "N·m/rad", "nm/rad": "N·m/rad", "n*m/rad": "N·m/rad", "nm/a": "N·m/A", "n.m/a": "N·m/A", "n*m/a": "N·m/A", "n·m/arms": "N·m/A rms", "nm/arms": "N·m/A rms", "nm/kg": "N·m/kg", "n*m/kg": "N·m/kg",
        "nm/arcmin": "N·m/arcmin", "rpm/mnm": "rpm/mN·m", "kn": "kN", "v rms/krpm": "V rms/krpm", "vrms/krpm": "V rms/krpm", "vdc/krpm": "V DC/krpm", "v rms/1000 rpm": "V rms/krpm"}
SCALE = {"mA": ("A", 1e-3), "A DC": ("A", 1), "cm": ("mm", 10), "Mbit/s": ("bit/s", 1e6), "g": ("kg", 1e-3), "kgf·cm": ("N·m", .0980665), "µs": ("s", 1e-6), "ms": ("s", 1e-3)}
CODE = {"reflected_rotor_inertia_at_output_N2": "rotor seen through the gear, at the output", "reflected_rotor_at_output_N2_J_rotor": "rotor seen through the gear, at the output",
        "reflected_rotor_plus_brake_at_output_N2_J_motor": "rotor and brake seen through the gear, at the output", "total_motor_and_gear_converted_to_output": "motor and gear, at the output",
        "motor_shaft_plus_gear_reflected_to_output": "motor and gear, at the output", "phase_rms": "rms, per phase", "phase_20C": "one phase, at 20 °C"}
_VOLT = re.compile(r"(?:_at)?_(\d+)(?:[p._](\d+))?[vV](?![a-zA-Z])")
_TAIL = re.compile(r"_(?:kgcm|mA|A|Nm|sec_per_60deg|mm|kg|g|rpm)$")
_SAME = {"storage_temp_min": "storage_min", "storage_temp_max": "storage_max", "storage_temperature_min": "storage_min", "storage_temperature_max": "storage_max", "standby_current": "idle_current",
         "operating_temp_min": "operating_min", "operating_ambient_min": "operating_min", "ambient_min": "operating_min", "operating_temperature_min": "operating_min",
         "operating_temp_max": "operating_max", "operating_ambient_max": "operating_max", "ambient_max": "operating_max", "operating_temperature_max": "operating_max",
         "peak_stall_torque_as_stated": "stall_torque", "peak_stall_torque": "stall_torque", "rated_torque_as_stated": "rated_torque", "minimum_baud_rate": "bitrate_min", "bus_bitrate_min": "bitrate_min",
         "maximum_baud_rate": "bitrate_max", "bus_bitrate_max": "bitrate_max", "highest_node_ID": "bus_id_max", "cable_length": "lead_length", "output_spline_teeth": "spline_teeth", "output_spline_od": "spline_diameter",
         "inertia_unspecified_shaft": "inertia_shaft_unspecified", "length_tolerance_symmetric": "length_tolerance", "torque_constant_catalog": "published_torque_constant",
         "max_continuous_current": "continuous_current_max", "published_continuous_current_limit": "continuous_current_max", "I_max_continuous_A": "continuous_current_max", "maximum_average_load": "max_average_load",
         "max_allowable_average_load_torque": "max_average_load", "repeat_position_accuracy": "repeat_positioning_accuracy",
         **dict.fromkeys(("minimum_ambient", "ambient_temp_min", "minimum_operating_ambient", "temp_ambient_min_C", "temp_ambient_min", "ambient_temperature_min", "operating_temperature_minimum", "ambient_minimum",
                          "lower_ambient_limit", "minimum_operating_temperature", "minimum_ambient_temperature", "ambient_temperature_minimum"), "operating_min"),
         **dict.fromkeys(("service_life_lower_bound", "life", "rated_lifetime_h", "listed_service_life_lower_bound"), "service_life"),
         **dict.fromkeys(("operating_noise", "noise_upper_bound", "noise_upper_limit", "noise_ceiling"), "noise"),
         **dict.fromkeys(("backlash_upper_bound", "backlash_limit", "backlash_upper_limit", "backlash_bound", "backlash_max"), "backlash")}
# an extra that only repeats a main figure: what it is -> (field, its unit after _key, factor)
_MAIN = {"noise": ("noise_dB", ("dB", "dB(A)"), 1), "operating_max": ("temp_ambient_max_C", ("°C",), 1), "backlash": ("backlash_arcmin", ("arcmin",), 1), "current_catalogue_mass": ("mass_g", ("kg",), 1e-3)}


def unit(u):
    s = str(u if u is not None else "").strip()
    if s.startswith("M"):   # MΩ and mΩ, MHz and mHz stay apart
        return {"Mbps": "Mbit/s", "MOhm": "MΩ", "Mohm": "MΩ"}.get(s, s)
    if s.lower() in UNIT:
        return UNIT[s.lower()]
    s = re.sub(r"(?<![A-Za-z])(m?)N[ .*]?m(?![A-Za-z])", r"\1N·m", s)
    s = re.sub(r"(?<![A-Za-z])(k?g)[ .*·]*(c?m{1,2})(?:\^?2|²)", r"\1·\2²", s)
    s = re.sub(r"(?<![A-Za-z])kg?f?[ .*]cm(?![A-Za-z²2])", "kgf·cm", s)
    s = re.sub(r"\b(V|A)_?rms\b|\b(V|A) ?RMS\b", lambda m: (m[1] or m[2]) + " rms", s)
    return s.replace("/degree", "/°").replace("sqrt(W)", "√W").replace("Arcsec", "arcsec").replace("RPM", "rpm").replace("±deg", "±°")


def _key(e):
    """(what it is, volts it holds for or None, value in one unit) to tell the same fact written twice."""
    k, v = str(e.get("key")), e.get("value")
    volt = _VOLT.search(k)
    k = _VOLT.sub("", k)
    k = _SAME.get(k) or k
    k = _TAIL.sub("", k)
    k = _SAME.get(k) or k
    volts = float(volt[1] + "." + (volt[2] or "0")) if volt else None
    if volts is None:
        b = re.search(r"(\d+(?:\.\d+)?) ?V\b", str(e.get("basis")))
        volts = float(b[1]) if b else None
    u = unit(e.get("unit")).replace("teeth", "")
    if isinstance(v, (int, float)) and not isinstance(v, bool):
        u, f = SCALE.get(u, (u, 1))
        v = float(f"{v * f:.4g}")
    return k, volts, (v if isinstance(v, (int, float)) else str(v).strip().lower()), u


def _conditions(a, b):
    """The two notes name different conditions (brake or none, temperatures, currents), so both rows stay."""
    w = lambda e: (re.findall(r"brake|without|encoder|stage|option|hot|cold|parallel|series|phase", str(e.get("basis")).lower()), re.findall(r"\d+(?:\.\d+)? ?(?:°C|A\b|rpm|s\b|N·?m\b|kg)", str(e.get("basis"))))
    x, y = w(a), w(b)
    return any(p and q and sorted(set(p)) != sorted(set(q)) for p, q in zip(x, y)) or ("brake" in x[0]) != ("brake" in y[0])


def _repeats(e, r):
    """The entry says again what a main field already shows, under no condition of its own."""
    if e.get("key") == "moment_of_inertia_as_printed":   # EYOU's kg·mm², first copied as kg·m²; the main field has it right
        return bool(r.get("J_rotor_kgm2")) and isinstance(e.get("value"), (int, float)) and abs(e["value"] * 1e-6 / r["J_rotor_kgm2"] - 1) < .01
    k, _, v, u = _key(e)
    f, us, x = _MAIN.get(k, (None, (), 1))
    return f is not None and u in us and isinstance(v, (int, float)) and r.get(f) is not None and abs(v - r[f] * x) < 1e-6 and not re.search(r"brake|sensor|location|without|option|typical|standard|speed|\bat \d|(?<![\d.])1 ?m\b", str(e.get("basis")).lower())


_BOUND = {"noise": "The noise is an upper limit", "backlash": "The backlash is an upper limit"}


def limits(r):
    """What a dropped repeat still says about the main figure: that it is a "less than" or "at most"."""
    out = []
    for e in r.get("specs_extra") or []:
        if isinstance(e, dict) and e.get("key") is not None and _repeats({**e, "unit": unit(e.get("unit"))}, r):
            t = _BOUND.get(_key(e)[0])
            if t and t + "." not in out and re.search(r"[<≤]|at most|or less|upper|limit|bound|maximum|ceiling|\bmax\b", f"{str(e['key']).replace('_', ' ')} {e.get('basis')}".replace("manufacturer limit or specification", ""), re.I):
                out.append(t + ".")
    return out


def specs(entries, r=None):
    out = []
    for e in entries or []:
        if not isinstance(e, dict) or e.get("key") is None:
            out.append(e)
            continue
        e = {**e, "unit": unit(e.get("unit"))}
        if isinstance(e.get("value"), str):
            e["value"] = CODE.get(e["value"], e["value"])
        if r and _repeats(e, r):
            continue
        k = _key(e)
        twin = next((i for i, o in enumerate(out) if isinstance(o, dict) and (lambda q: q[0] == k[0] and q[2:] == k[2:] and (q[1] == k[1] or None in (q[1], k[1])))(_key(o)) and not _conditions(o, e)), None)
        if twin is None:
            out.append(e)
        elif _VOLT.search(str(e["key"])) and not _VOLT.search(str(out[twin]["key"])):
            out[twin] = e   # the row that names its voltage says more
    return out


# ---------- codes ----------
_BASIS = {"Kt_basis": {"motor": "at the motor", "out_Arms": "at the output, per A rms", "out_Apk": "at the output, per A peak", "out_dc": "at the output, per A DC", "out_Arms_loaded": "at the output under load, per A rms",
                       "out_unknown_current_basis": "at the output; kind of current not stated", "output_unverified": "at the output, not confirmed", "unknown": "not stated"},
          "I_basis": {"rms": "rms", "Arms": "rms", "dc": "DC", "bus": "DC supply", "peak": "peak", "phase": "phase current", "unknown": "not stated", "Unspecified": "not stated"}}


def basis(field, v, motor=False):
    if motor and field == "Kt_basis" and isinstance(v, str) and v.startswith("out_"):   # a motor has no gear: its output is its shaft
        return {"out_Arms": "per A rms", "out_Apk": "per A peak", "out_dc": "per A DC"}.get(v, "kind of current not stated")
    return _BASIS.get(field, {}).get(v, v)


def for_page(r, motor=False):
    """The reader's copy of a record's shard: r with flags as doubts, tidy specs and words for codes."""
    o = {**r}
    if r.get("flags"):
        o["doubts"] = doubts(r["flags"], r)
    o.pop("flags", None)
    if r.get("specs_extra"):
        if more := [t for t in limits(r) if t not in (o.get("doubts") or [])]:
            o["doubts"] = (o.get("doubts") or []) + more
        o["specs_extra"] = specs(r["specs_extra"], r)
    if r.get("notes"):   # working notes of ours in a reader's text
        o["notes"] = re.sub(r"\bSnippet only(?:; land page not fetchable)?\.", "Read in a search result; the page itself could not be opened.", str(r["notes"])).replace("KAS series not in registry. ", "")
        o["notes"] = re.sub(r"\s*Limits and test bases are retained in supplemental fields\.", "", o["notes"]).strip()
    if any("remediation" in str(s.get("note")) for s in r.get("sources") or []):
        o["sources"] = [{**s, "note": re.sub(r"^REV-\d+ remediation(?: \([^)]*\))?:\s*", "", s["note"])} if s.get("note") else s for s in r["sources"]]
    for f in ("Kt_basis", "I_basis"):
        if r.get(f):
            o[f] = basis(f, r[f], motor)
    if isinstance(r.get("class_basis"), str):
        o["class_basis"] = r["class_basis"].replace("strain_wave", "strain wave").replace("_", " ")
    return o
