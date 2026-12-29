"""Flags in plain words for readers. Collectors write terse flag codes (`differs_from_earlier:mass_kg`,
`basis:search_summary`, 340 kinds in arms alone); the pages show `doubts`, one sentence per flag, made here.

    doubts(flags) -> [sentence, ...]   deduplicated, internal bookkeeping flags left out

Rules are tried in order; the first that matches writes the sentence. A flag no rule knows is still shown, with its
underscores and field names put into words, so a new flag code never reaches a reader raw.
"""
import re

FIELD = {"ratio": "ratio", "T_basis": "what the torque holds for", "material_class": "material", "T_bend_Nm": "tooth bending torque", "T_surface_Nm": "tooth surface torque", "module_mm": "module", "face_mm": "face width", "bore_kind": "bore type", "pitch_d_mm": "pitch diameter", "axle_splines": "number of splines",
         "ip_rating": "IP rating", "axle": "axle", "backdrivable": "whether it can be pushed back", "dof_captured": "number of joints recorded", "rate_hz": "sampling rate", "closing_time_s": "closing time", "R_ll_mohm": "winding resistance", "L_ll_uH": "winding inductance", "KV": "speed per volt (KV)", "Kt_Nm_A": "torque constant", "rpm_noload": "no-load speed", "rpm_rated": "rated speed", "I_rated_A": "rated current",
         "I_peak_A": "peak current", "I_cont_A": "continuous current", "I_cont_cooled_A": "continuous current with cooling", "I_basis": "whether current is rms or peak", "I_cont_condition": "the cooling the current needs", "P_rated_W": "rated power", "P_cont_W": "continuous power",
         "P_peak_W": "peak power", "V_nom": "voltage", "V_max": "highest voltage", "V_min": "lowest voltage", "axle_mm": "axle size", "axle_width_mm": "axle length", "width_mm": "width", "stator_width_mm": "stator length", "phase_wire_mm2": "wire size", "temp_max_C": "highest temperature",
         "tire": "the tire", "motor_OD_mm": "motor diameter",
         "nominal_in": "the size it is sold as", "rim_width_mm": "rim width", "rim_in": "rim size", "load_kg": "load", "pressure_max_bar": "highest pressure",
         "hardness_shoreA": "rubber hardness", "ply": "number of plies", "category": "its kind", "use": "what it is made for", "fits": "the list of scooters it fits", "maker": "who makes it",
         "vendor": "the brand", "name": "name", "specs": "figures", "availability": "whether it is still sold", "build_x_mm": "build width", "build_y_mm": "build depth", "build_z_mm": "build height",
         "size_x_mm": "width", "size_y_mm": "depth", "size_z_mm": "height", "speed_max_mm_s": "top speed", "accel_max_mm_s2": "top acceleration",
         "nozzle_temp_max_C": "nozzle temperature", "bed_temp_max_C": "bed temperature", "chamber_temp_max_C": "chamber temperature", "layer_min_um": "thinnest layer",
         "power_max_W": "power draw", "accuracy_um": "accuracy", "build_rate_cm3_h": "build rate", "n_extruders": "number of print heads", "J_rotor_kgm2": "rotor inertia",
         "J_in_kgm2": "input inertia", "speed_in_rated_rpm": "rated input speed", "speed_in_max_rpm": "highest input speed", "speed_out_max_rpm": "highest output speed",
         "life_h": "service life", "load_radial_N": "radial load", "load_axial_N": "axial load", "load_moment_Nm": "moment load",
         "mass_kg": "mass", "mass_g": "mass", "grip_force_N": "grip force", "grip_force_peak_N": "highest grip force", "images": "the picture", "OD_mm": "outer diameter", "price_orig": "price", "price_route": "how to buy it", "notes": "the description", "speed_mps": "speed", "payload_total_kg": "payload of all arms", "reach_height_mm": "highest reach",
         "battery_Wh": "battery size", "runtime_h": "runtime", "hand_dof": "joints per hand", "arm_dof": "joints per arm", "joints": "joint count",
         "reach_mm": "reach", "payload_kg": "payload", "repeatability_mm": "repeatability",
         "dof": "number of driven joints", "price_usd": "price", "joints": "joint ranges", "joints.range_deg": "joint ranges",
         "tcp_speed_mps": "tool speed", "size_mm": "frame size", "airflow_max_m3h": "max airflow",
         "pressure_max_Pa": "max static pressure", "noise_dBA": "noise", "power_W": "power", "speed_rpm": "speed",
         "voltage_V": "voltage", "current_A": "current", "pq_curve": "airflow-pressure curve", "depth_mm": "depth",
         "mass_kg_m": "mass per metre", "corner_hole_pitch_mm": "corner hole pitch", "corner_hole_d_mm": "corner hole size",
         "alloy": "alloy", "outer_w_mm": "width", "outer_h_mm": "height", "bore_mm": "bore",
         "wall_mm": "wall thickness", "T_peak_Nm": "peak torque", "T_rated_Nm": "rated torque",
         "T_max_Nm": "momentary max torque", "T_backdrive_Nm": "backdrive torque",
         "efficiency_pct": "forward efficiency", "backdrive_efficiency_pct": "backdrive efficiency",
         "backlash_arcmin": "backlash", "lost_motion_arcmin": "lost motion",
         "stiffness_Nm_per_arcmin": "torsional stiffness", "OD_mm": "outer diameter", "L_mm": "length",
         "screw_d_mm": "screw diameter", "lead_mm": "lead", "pitch_mm": "pitch",
         "nut_od_mm": "nut diameter", "flange_od_mm": "flange diameter", "nut_L_mm": "nut length",
         "mass_nut_kg": "nut mass", "mass_shaft_kg_m": "shaft mass per metre",
         "Ca_kN": "dynamic load rating", "C0a_kN": "static load rating",
         "F_rated_kN": "rated thrust", "F_peak_kN": "peak thrust",
         "stiffness_N_um": "axial stiffness", "axial_play_mm": "axial play", "drag_torque_Nm": "drag torque",
         "corner_holes": "number of corner holes", "lengths_mm": "stock lengths", "moq": "minimum order",
         "ship_region": "shipping region", "price_usd_m": "price", "section_ear_end_shape": "shape of the lug ends"}
# field codes that are also everyday words: translated only when a flag names them as a field, never inside a sentence
WORDS = {"category", "use", "fits", "maker", "vendor", "name", "specs", "notes", "images", "availability", "ply"}
INTERNAL = re.compile(r"^(not_in_vendor_master|price_unknown$|price_not_converted_|price_RFQ_no_list_price|price_not_found$|belongs_to_space|image_content_type|image_avif|fill:|columns_aligned|"
                      r"joint_range_min_max_keys|interbotix_x_series|conflicts_with_earlier_drop_expected|recad:|"
                      # how a drawing or table was read: provenance for collectors, not a doubt for readers
                      r"shape:|letters_from_drawing|letters_inferred|column_meaning_inferred|section_assumption|"
                      r"section_missing|outer_is_ear_envelope|from_table:|alloy_page_level|no_price|rfq_only|"
                      r"series_unknown|standard_not_stated|density_assumed|borderline:|pitch_column_|outer_w_h_read_as|"
                      r"corner_hole_is_slot|series_level_listing|section_image_is_photo|no_drawing:|outer_h_not_tabulated|"
                      r"corner_hole_count_assumed|no_published_mass|outer_envelope_not_dimensioned|distributor$|series_code:|parsed:|section_rebuilt)")


UNIT = re.compile(r"_(?:mm3_s|mm_s2|cm3_h|mm_s|mm_h|kgm2|NmA|mm|um|deg|kg|g|N|Nm|V|A|W|Wh|h|s|ms|us|kHz|C|bar|psi|dB|L|usd|mps|kmh|rpm|bits|px|shoreA|pct)$")


def _plain(p):
    """A field code no table knows, as words without its unit: 'width_mm' -> 'width', 'n_fingers' -> 'number of fingers'."""
    return re.sub(r"^n ", "number of ", UNIT.sub("", p).replace("_", " "))


def _f(s):
    """Field code(s) to words: 'mass_kg' -> 'mass', 'dof,reach_mm' -> 'number of axes and reach'."""
    s = re.split(r"\s*[=(]", s or "")[0]   # "outer_w_mm=B (why…)" -> the field alone
    parts = [FIELD.get(p.strip()) or _plain(p.strip()) for p in re.split(r"[,+]", s) if p.strip()]
    return " and ".join(parts) or "a value"


def _fields_in(s):
    """Field codes inside free text to words: 'outer_h_mm may be S' -> 'height may be S'."""
    return re.sub(r"\b(" + "|".join(map(re.escape, sorted(set(FIELD) - WORDS, key=len, reverse=True))) + r")\b", lambda m: FIELD[m[1]], s)


def _cap(s):
    s = s.strip()
    return (s[0].upper() + s[1:] + ("" if s.endswith(".") else ".")) if s else s


RULES = [  # (pattern on the whole flag, sentence maker from the match)
    # hub motors and grippers, fourth round (2026-12-23)
    (r"^(?:drive_read_from_drawing|from_drawing:drive)$", lambda m: "Geared or not was read from the drawing"),
    (r"^(?:category_from_(drawing|photo)|from_(drawing|photo):category)$", lambda m: f"The kind of tire was read from the {m[1] or m[2]}"),
    (r"^published_as_minimum:(.+)$", lambda m: f"{_f(m[1])} is published as a minimum"),
    (r"^read_in_search_result:notes$", lambda m: "The description rests on search results, because the page could not be opened"),
    (r"^load_from_newtons$", lambda m: "The load is worked out from a figure in newtons"),
    (r"^force_from_kilograms$", lambda m: "The grip force is worked out from a figure in kilograms"),
    (r"^joint_count_disagrees:\s*(.+)$", lambda m: f"The number of joints is unclear: {m[1]}"),
    (r"^maybe_same_motor:\s*(.+)$", lambda m: f"This may be the same motor as another entry: {m[1]}"),
    (r"^shared_photo:\s*(.+)$", lambda m: f"The picture may show another version: {m[1]}"),
    (r"^price_is_(?:the_)?regular_(?:price_)?not_(?:the_)?sale$", lambda m: "The price is the regular one; the shop had a sale on when checked"),
    (r"^version_not_stated:mass_with_tire$", lambda m: "The source doesn't say whether the weight includes the tire"),
    (r"^mass_basis_not_stated$", lambda m: "The source doesn't say what the weight includes"),
    (r"^mass_is_for_the_motor_family$", lambda m: "The weight is given for the whole motor family, not this version"),
    (r"^read_in_search_result:specs_extra$", lambda m: "Some extra figures were read in search results, because the page could not be opened"),
    (r"^read_in_search_result:(.+)$", lambda m: f"{_f(m[1])} was read in search results, because the page could not be opened"),
    (r"^wheel_size_on_shop_page_looks_like_the_rim$", lambda m: "The wheel size on the shop page looks like the rim's, not the tire's"),
    (r"^legal_limit_rating:(.+)$", lambda m: f"{_f(m[1])} is a legal limit, not what the motor can do"),
    (r"^wheel_size_not_stated$", lambda m: "The source doesn't state the wheel size"),
    (r"^same_weight_listed_for_60V_motor$", lambda m: "The shop lists the same weight for the 60 V motor"),
    (r"^from_drawing:heat_path$", lambda m: "How the heat gets out was judged from a drawing"),
    (r"^published_as_rated:(.+)$", lambda m: "The seller calls this torque rated; the power shows it can only be a peak"),
    (r"^picture_label_differs:\s*(.+)$", lambda m: f"The picture may show another version: {m[1]}"),
    (r"^pictured_with_larger_tire$", lambda m: "The picture shows it with a larger tire"),
    (r"^half_of_pair_weight:(.+)$", lambda m: "The source weighs a pair; the weight here is half"),
    (r"^efficiency_from_curve:\s*(.+)$", lambda m: f"The efficiency was read off the maker's curve ({m[1]})"),
    (r"^doubt:drive (.+)$", lambda m: f"Geared or not is unclear: {m[1]}"),
    (r"^read_at_rated_current:(.+)$", lambda m: "The rated torque is a bench reading at the rated current, not a proven continuous torque"),
    (r"^rated_power_differs_between_page_and_test_sheet$", lambda m: "The product page and the test sheet give different rated powers"),
    (r"^bench_sheet_has_no_model_name$", lambda m: "The test sheet doesn't name the model"),
    (r"^two_axle_lengths_published$", lambda m: "The maker publishes two axle lengths"),
    (r"^sheet_and_bench_disagree:\s*(.+)$", lambda m: f"The data sheet and the bench test disagree: {m[1]}"),
    (r"^bench_run_identical_to_(\d+)mm_model$", lambda m: f"The bench test is identical to the {m[1]} mm model's"),
    (r"^tire_type_not_stated$", lambda m: "The source doesn't say what kind of tire it has"),
    (r"^tire_fill_not_stated$", lambda m: "The source doesn't say whether the tire is air-filled"),
    (r"^bench_current_limited:(.+)$", lambda m: f"{_f(m[1])} was measured with the current limited, so the motor may do more"),
    (r"^bench_power_below_rated_power$", lambda m: "The bench test shows less power than the seller's rating"),
    (r"^read_from_picture:\s*(.+)$", lambda m: f"Read from the picture: {m[1]}"),
    (r"^upper_bound:(.+)$", lambda m: f"{_f(m[1])} is published only as a limit, such as \"under\" or \"up to\""),
    (r"^doubt:images$", lambda m: "The picture may show another version"),
    (r"^doc_copy_not_maker_host$", lambda m: "The document is a copy, not from the maker's own site"),
    (r"^measured_by_authors:(.+)$", lambda m: f"{_f(m[1])} was measured by the authors of the paper"),
    (r"^third_party_test:(.+)$", lambda m: f"{_f(m[1])} comes from someone else's test, not the maker"),
    (r"^image_is_dual_set$", lambda m: "The picture shows a set of two"),
    (r"^motor_beside_wheel", lambda m: "The gears sit inside the wheel, but the motor sticks out beside it"),
    (r"^image_is_family$", lambda m: "The picture is shared by the whole series, so this version may look a little different"),
    (r"^price_tax_basis_unclear$", lambda m: "The shop doesn't say whether the price includes tax"),
    (r"^price_is_preorder$", lambda m: "The price is for a pre-order"),
    # hub motors and motor controllers (2026-12-23)
    (r"^from_phase_value(?::R_ll_mohm)?$", lambda m: "The source gives resistance for one phase; it is doubled here to the value between two wires"),
    (r"^from_phase_value:L_ll_uH$", lambda m: "The source gives inductance for one phase; it is doubled here to the value between two wires"),
    (r"^midpoint_of_range:(.+)$", lambda m: f"{_f(m[1])} is the middle of a published range"),
    (r"^(?:top_of_range|range_upper_end):(.+)$", lambda m: f"{_f(m[1])} is the top of a published range"),
    (r"^(?:load_is_top_of_range)$", lambda m: "Load is the top of a published range"),
    (r"^(?:power_is_range_top|power_is_up_to)$", lambda m: "The power is the highest the seller names, not a continuous rating"),
    (r"^power_as_3000W_plus$", lambda m: "The seller says 3000 W or more"),
    (r"^(?:load_from_pair|load_halved_from_pair)$", lambda m: "The maker rates two wheels together; the load here is half"),
    (r"^kv_from_back_emf$|^converted_units:KV$", lambda m: "Speed per volt is worked out from the maker's back-EMF figure"),
    (r"^(?:rpm_noload_is_max_speed|max_speed_as_noload)$", lambda m: "The no-load speed is the maker's top speed"),
    (r"^rpm_noload_from_light_load_test$", lambda m: "The no-load speed comes from a test at light load"),
    (r"^tire_type_from_photo$", lambda m: "Whether the tire holds air is read from the photo"),
    (r"^finned_from_photo$", lambda m: "The cooling fins are seen in the photo, not stated"),
    (r"^tire_fit_not_confirmed$", lambda m: "No maker or owner confirms that a 10 inch tire fits this rim"),
    (r"^rim_from_tire_seller$", lambda m: "The rim size comes from a tire seller"),
    (r"^drive_not_stated_by_seller$", lambda m: "The seller does not say whether it is geared"),
    (r"^(?:mass_same_for_all_windings|mass_shared_by_all_powers)$", lambda m: "One weight is given for all versions"),
    (r"^mass_from_original_model$", lambda m: "The weight is that of the first model"),
    (r"^mass_version_not_stated$", lambda m: "The source does not say which version was weighed"),
    (r"^gross_weight:mass_kg$", lambda m: "The weight includes the packaging"),
    (r"^torque_basis_not_stated$", lambda m: "The seller does not say whether the torque is continuous or a short peak"),
    (r"^torque_is_at_least$", lambda m: "The maker says 'more than' this torque"),
    (r"^stall_torque_as_peak$|^peak_is_locked_rotor$", lambda m: "The peak torque was measured with the wheel held still"),
    (r"^test_sheet_is_for_the_series$", lambda m: "The maker's test sheet covers the series, not this exact model"),
    (r"^from_search_excerpt$", lambda m: "The seller's figures were read in search results; the page itself could not be opened"),
    (r"^I_peak_is_sine_peak$", lambda m: "The peak current is the top of the sine wave, not rms"),
    (r"^average_of_owner_reports$", lambda m: "The winding figures are averages of what owners measured"),
    (r"^source_marked_outdated:(.+)$", lambda m: f"The author of the {_f(m[1])} table marks it as outdated"),
    (r"^winding_version_inferred$", lambda m: "The resistance table does not name the version; the speed per volt matches this one"),
    (r"^stator_from_sister_motor$", lambda m: "The stator was measured on the same motor sold by another shop"),
    (r"^rotor_match_assumed$", lambda m: "The winding table is taken to be for this rotor"),
    (r"^conversion_needs_donor_motor$", lambda m: "This is a rotor only: it needs the stator of another motor"),
    (r"^image_shows_6_5_inch_version$", lambda m: "The photo shows the 6.5 inch version"),
    (r"^image_shows_whole_board$", lambda m: "The photo shows the whole board"),
    (r"^image_file_named_for_GT_motor$", lambda m: "The photo may show the GT motor"),
    (r"^price_not_listed_separately$", lambda m: "The motor has no price of its own"),
    (r"^stator_size_measured_on_XR$", lambda m: "The stator was measured on an XR motor"),
    (r"^doubt:heat_test_board$", lambda m: "The heat test does not say exactly which board was ridden"),
    (r"^ferrofluid_from_one_reviewer$", lambda m: "Only one tester says it has ferrofluid inside"),
    (r"^approximate:(.+)$", lambda m: f"{_f(m[1])} is approximate"),
    (r"^basis_not_stated:R_ll_mohm$", lambda m: "The source does not say whether the resistance is per phase or between two wires"),
    (r"^measured_value_not_filed:R_ll_mohm$", lambda m: "One owner's resistance reading was doubted by the owner and is left out"),
    (r"^kt_at_wheel_from_ratio$", lambda m: "The torque constant is the motor's, multiplied by the gear ratio"),
    (r"^nominal_from_OD$", lambda m: "The size in inches is taken from the measured diameter"),
    (r"^load_from_newtons$", lambda m: "The load is converted from newtons"),
    (r"^power_basis_conflicting$", lambda m: "The page calls the same power both rated and peak"),
    (r"^ratio_misprinted.*$", lambda m: "The page misprints the gear ratio"),
    (r"^maker_unknown$", lambda m: "Nobody says who makes it"),
    (r"^doubt:rated_point$", lambda m: "The rated torque, speed and power do not agree with each other"),
    (r"^doubt:catalogue_(?:back_emf|constants)$", lambda m: "The catalogue's motor constants do not fit its own speeds"),
    (r"^back_emf_misprint_suspected$", lambda m: "The drawing's back-EMF figure looks misprinted"),
    (r"^pole_count_ambiguous$", lambda m: "The page does not say whether it counts poles or pole pairs"),
    (r"^inductance_from_another_sample$", lambda m: "The inductance was measured on another motor of this kind"),
    (r"^stator_width_from_file_name$", lambda m: "The stator length comes from the drawing's file name"),
    (r"^available_on_backorder$", lambda m: "On backorder when last checked"),
    (r"^discontinued$", lambda m: "No longer sold"),
    (r"^V_max_is_absolute_limit$", lambda m: "The highest voltage is the damage limit, not a working voltage"),
    (r"^conflicts?_in_sources?:([\w.]+).*$", lambda m: f"The maker's own pages disagree on {_f(m[1])}" if m[0].startswith("conflict_in_source:") else f"Sources disagree on {_f(m[1])}"),
    (r"^press_only$", lambda m: "The figures come from press articles"),
    # spot-check findings with a known shape (before the general spot-check rules below)
    (r"^spotcheck:\w+:outer_w_mm \((?:systematic: )?(?:outer read from column A|A column looks like end-cap)",
     lambda m: "A spot check doubts the width: it was read from a column that matches the end caps, not the tube"),
    (r"^spotcheck:\w+:outer_w_mm \((?:systematic: )?(?:drawing )?A25 (?:has|is not 4-fold)",
     lambda m: "A spot check found the width wrong: the profile has slotted flats top and bottom only, so its width is the size over the lugs"),
    (r"^spotcheck:\w+:outer_w_mm \(derived T\+E ([\d.]+); INOMETA .* publishes A ([\d.]+)\)",
     lambda m: f"A spot check doubts the width: worked out as {m[1]} mm, but INOMETA prints {m[2]} mm for a tube with the same features"),
    (r"^spotcheck:\w+:outer_h_mm \((?:systematic: )?(?:drawing \S+: )?(?:E is the body width, )?S (?:[\d.]+ )?is the height over the top slot lugs",
     lambda m: "A spot check found the height should include the top slot lugs; the record gives the square body"),
    (r"^spotcheck_note:drawing shows E = body width and S = height over the top slot lugs",
     lambda m: "A spot check notes the height may need to include the top slot lugs; the record gives the square body"),
    (r"^spotcheck:missed:outer_h_mm \(.*no (?:top )?lug",
     lambda m: "A spot check found the page gives the height: the profile is square, with no top lug at this size"),
    (r"^spotcheck:missed:section \(drawing dimensions \d+-R([\d.]+) root fillets; .*area ([\d.]+ %) low\)",
     lambda m: f"A spot check found the section outline leaves out the drawing's {m[1]} mm root fillets (area {m[2]} low)"),
    (r"^spotcheck:\w+:wall_mm \(systematic: printed thickness exceeds",
     lambda m: "A spot check doubts the wall thickness: on every row the printed wall is thicker than outer and inner diameter allow"),
    (r"^spotcheck:\w+:wall_mm \(page prints ([\d.]+), but \(OD ([\d.]+) - ID ([\d.]+)\)/2 = ([\d.]+)\)",
     lambda m: f"A spot check doubts the wall thickness: the page prints {m[1]} mm, but outer diameter {m[2]} and bore {m[3]} leave {m[4]} mm"),
    (r"^spotcheck:\w+:corner_holes \(.*2-d1 on one diagonal",
     lambda m: "A spot check doubts the number of corner holes: the small-size sketch shows two holes on one diagonal"),
    (r"^implausible:mass_kg_m:([\d.]+) kg/m needs (\d+) mm2, envelope minus bore leaves (\d+)",
     lambda m: f"Mass per metre looks too high: {m[1]} kg/m needs a {m[2]} mm² section, more than the {m[3]} mm² the outer size leaves around the bore"),
    (r"^spotcheck:\w+:alloy \(.*(?:page-wide|whole range).*not per size",
     lambda m: "A spot check doubts the alloy: the page states 6063 or 6061 for the whole range, not per size"),
    (r"^spotcheck:\w+:ship_region \(US company, production mainly India\)",
     lambda m: "A spot check doubts the shipping region: the company is in the US, but production is mainly in India"),
    (r"^spotcheck:doubtful:section\b", lambda m: "A spot check doubts the section outline: the maker's table does not fix the shape of the lug ends"),
    (r"^spotcheck:missed:section \((.+)\)$", lambda m: f"A spot check found detail the section outline leaves out ({m[1]})"),
    (r"^spotcheck:missed:([\w.]+)\s*\((?:systematic: )?(?:page: )?(.+)\)$",
     lambda m: f"A spot check found the page gives a {_f(m[1])} the record leaves out ({m[2]})"),
    (r"^spotcheck:doubtful:outer_w_mm \((?:systematic: )?(?:.*unlabelled )?S column; profile not square\)",
     lambda m: "A spot check doubts the width: it was read from an unlabelled column, and the profile is not square"),
    (r"^spotcheck:doubtful:outer_w_mm \(S column; P\d ([\d.]+) vs P\d ([\d.]+)\)",
     lambda m: f"A spot check doubts the width: it was read from an unlabelled column, and two sellers' pages give {m[1]} and {m[2]}"),
    (r"^spotcheck:doubtful:outer_w_mm \(S column; (.+)\)",
     lambda m: f"A spot check doubts the width: it was read from an unlabelled column ({m[1]})"),
    (r"^spotcheck:\w+:outer_w_mm \(published [\d.]+ kg/m = \d+ mm2 exceeds a solid",
     lambda m: "A spot check doubts the size: the published mass per metre would not fit inside the outer size as read"),
    (r"^spotcheck_note:(.+)$", lambda m: f"A spot check notes: {_fields_in(m[1])}"),
    # closed-profile (extrusion) flags, in plain words
    (r"^alloy_page_wide", lambda m: "The alloy is stated for the whole page, not this profile"),
    (r"^price_size_unstated", lambda m: "The price is for the series; the listing doesn't say which size"),
    (r"^price_sku_and_length_unknown", lambda m: "The listing doesn't say which size or length the price is for"),
    (r"^price_per_kg_not_per_m", lambda m: "The price is per kilogram, not per metre"),
    (r"^price_range_low_end:(.+)$", lambda m: f"The price is the low end of the listing's range ({m[1]})"),
    (r"^price_range_(\S+?)_to_(\S+?)_unusable", lambda m: f"The listing's price range ({m[1]} to {m[2]}) is too wide to use"),
    (r"^(?:gbp_prices|currency_gbp_on_page)", lambda m: "Prices on the page are in pounds sterling"),
    (r"^outer_h_is_S", lambda m: "The height is measured over the top slot lugs; the square body is smaller"),
    (r"^series_row_filled_as:d(\d+)", lambda m: f"The listing's table covers several sizes; this row shows one of them, bore {m[1]} mm"),
    (r"^borderline_compact_profile_square_outer_assumed", lambda m: "A borderline compact profile; its outer shape is assumed square"),
    (r"^corner_features_unconfirmed", lambda m: "The corner holes are not confirmed by a drawing"),
    (r"^corner_hole_d_two_values:printed ([\d.]+)\(([\d.]+)\)", lambda m: f"The page prints two corner hole sizes, {m[1]} and {m[2]} mm"),
    (r"^corner_hole_d_two_values:printed (.+)$", lambda m: f"The page prints two corner hole sizes, {m[1]}"),
    (r"^corner_hole_is_channel", lambda m: "The corner holes are open screw channels, not round holes"),
    (r"^custom_quote_terms", lambda m: "Custom profiles are priced by quote only"),
    (r"^derived_check:", lambda m: "The size across the lugs is worked out from the table; the meaning of its letters is inferred, as there is no drawing"),
    (r"^die_cost_not_stated", lambda m: "The die cost is not stated"),
    (r"^dimension_meaning_unknown:(.+)$", lambda m: f"The listing gives the sizes {m[1]} without saying what they measure"),
    (r"^drawing_letters_inconsistent", lambda m: "The drawing's letters do not match the table's numbers"),
    (r"^drawing_letters_partly_ambiguous", lambda m: "Some letters on the drawing are ambiguous"),
    (r"^drawing_table_mismatch:(\w+)", lambda m: f"The drawing and the table disagree on dimension {m[1]}"),
    (r"^example_part_not_ours", lambda m: "The price is the maker's worked example for another part"),
    (r"^generic_cost_article", lambda m: "The costs come from a general article, not a quote for this profile"),
    (r"^generic_listing_text:grade_6000_series", lambda m: "The listing names only a 6000-series alloy, in generic text"),
    (r"^geometry_masked_on_page", lambda m: "The page hides the dimensions"),
    (r"^listing_is_double_rod_airtac_tube", lambda m: "The listing's pictures show a double-rod tube, not this barrel"),
    (r"^lugs_on_axes_not_corners", lambda m: "The lugs sit on the sides, not the corners"),
    (r"^no_geometry_published", lambda m: "No dimensions are published"),
    (r"^not_in_published_ISO15552_check", lambda m: "The sizes were not checked against the ISO 15552 standard"),
    (r"^outer_envelope_not_published", lambda m: "The outer size is not published"),
    (r"^outer_w_unknown", lambda m: "The width is not published"),
    (r"^pdf_asterisk_unexplained", lambda m: "The catalogue marks this part with an asterisk it does not explain"),
    (r"^pitch_layout_unclear", lambda m: "It is unclear how the corner holes are spaced"),
    (r"^purchase_route_unconfirmed:.*cards.*[Ii]nquiry", lambda m: "Card payment is unconfirmed: the marketplace takes cards, but the listing asks for an inquiry"),
    (r"^purchase_route_unconfirmed(?::(.+))?", lambda m: "How to buy is unconfirmed" + (f" ({m[1]})" if m[1] else "")),
    (r"^shape_unconfirmed:.*photo", lambda m: "The section shape is unconfirmed; the page shows only a photo of a finished cylinder"),
    (r"^shape_unconfirmed(?::(.+))?", lambda m: "The section shape is unconfirmed" + (f" ({m[1]})" if m[1] else "")),
    (r"^size_series_not_split:(.+)$", lambda m: f"One listing covers several sizes ({m[1]})"),
    (r"^standard_inferred_from_page_text", lambda m: "The standard is inferred from the page text, not stated"),
    (r"^store_name_not_shown", lambda m: "The store's name is not shown"),
    (r"^typo_on_page:([\w.]+)", lambda m: f"The page has a typo in the {_f(m[1])}"),
    (r"^unknown_column:(\w+)=(.+)$", lambda m: f"The table has a column {m[1]} ({m[2]}) whose meaning it does not give"),
    (r"^from_drawing:([\w.]+) corroborated", lambda m: f"{_f(m[1])} measured from a drawing, and confirmed by a second reading of it"),
    (r"^image:exact_size", lambda m: "The drawing is labelled for this exact size"),
    (r"^doubtful:table_B_vs_drawing", lambda m: "The table's dimension B does not match the drawing"),
    (r"^doubt:current$", lambda m: "It may no longer be sold"),
    (r"^(?:doubt|doubtful|suspect):(" + "|".join(FIELD) + r") ([^(].+)$", lambda m: f"{_f(m[1])} is doubtful: {m[2]}"),
    (r"^check:D=(\S+) equals bore, likely typo vs (\w+) row (\S+)",
     lambda m: f"To check: the barrel diameter D = {m[1]} equals the bore, likely a typo (the {m[2]} row gives {m[3]})"),
    (r"^spotcheck:\w+:(?:image|picture|photo)", lambda m: "A spot check found the photo does not show this exact model"),
    (r"^spotcheck:differs:([\w.]+):(.+?) vs (.+?)(?: \((.+)\))?$",
     lambda m: f"A spot check found {_f(m[1])} {m[3]}{' at ' + m[4] if m[4] else ''}; the record says {m[2]}"),
    (r"^spotcheck:(?:doubtful|differs):([\w.]+)\s*\((.+?)\)?$",
     lambda m: f"A spot check doubts the {_f(m[1])}: {m[2].replace('systematic: ', '').rstrip(')')}"),
    (r"^spotcheck:wrong:(.+)$", lambda m: f"A spot check found {_f(m[1])} wrong; a correction is due"),
    (r"^spotcheck:image_family_unflagged", lambda m: "The photo shows the whole series, not this size alone"),
    (r"^spotcheck:unsupported:(.+)$", lambda m: f"A spot check could not find {_f(m[1])} on the cited page"),
    (r"^spotcheck:(.+)$", lambda m: f"Spot check note: {m[1].replace('_', ' ').replace(':', ', ')}"),
    (r"^(mass|reach|payload|repeatability|price|dof)_conflict:(.+)$",
     lambda m: f"Sources disagree on {_f(m[1])} ({m[2].replace('_', ' ').strip()})"),
    (r"^(?:conflict|source_conflict|source_disagrees|sources_disagree|maker_sites_disagree|robodk_conflict):([\w.]+)(?:[:_ ](.*))?$",
     lambda m: f"Sources disagree on {_f(m[1])}" + (f" ({m[2].replace('_', ' ').strip()})" if m[2] else "")),
    (r"^conflict_(\w+?):(.+)$", lambda m: f"Sources disagree on {_f(m[1])} ({m[2].replace('_', ' ')})"),
    (r"^(?:conflict|source_conflict):(.+)$", lambda m: f"Sources disagree: {m[1].replace('_', ' ').strip()}"),
    (r"^sources_conflict_on_(\w+)$", lambda m: f"Sources disagree on {_f(m[1].replace('_', ','))}"),
    (r"^(\w+?)_conflict(?:_on_page)?$|^(?:conflict|sources_disagree)_(\w+)$", lambda m: f"Sources disagree on {_f(m[1] or m[2])}"),
    (r"^differs_from_earlier:(.+)$", lambda m: f"{_f(m[1])} differs between two readings of the source; the newer one is shown"),
    (r"^(?:read_from_image|from_spec_image):(.+)$", lambda m: f"{_f(m[1])} read from a picture of the spec sheet, not from text"),
    (r"^from_drawing:(.+)$", lambda m: f"{_f(m[1])} measured from a drawing"),
    (r"^from_arm_lengths", lambda m: "Reach added up from the published arm lengths"),
    (r"^(?:from_series_name|from_model_name):(.+)$", lambda m: f"{_f(m[1])} taken from the model or series name"),
    (r"^derived:([\w.]+)", lambda m: f"{_f(m[1])} worked out from other published figures"),
    (r"^search_summary_only:(.+)$", lambda m: f"{_f(m[1])} comes from a web search summary; the page itself was not read"),
    (r"^(?:search_snippet_only|snippet_only|search_summary_only|summary_only|basis:search_summary)",
     lambda m: "Values come from a web search summary; the maker's page was not read"),
    (r"^(?:page_fetch_unavailable|unverified_by_fetch|fetch_blocked)", lambda m: "The maker's page could not be opened to confirm the values"),
    (r"^(?:source:third_party|aggregator_source|third_party_only|source_search_page|payload_from_directory)",
     lambda m: "Values come from a third-party listing, not the maker"),
    (r"^(?:source_reseller_page|distributor_page|reseller_only|datasheet_hosted_by_distributor)(?::(.+))?",
     lambda m: "Values come from a reseller's page" + (f" ({m[1]})" if m[1] else "")),
    (r"^implausible:([\w.]+)(?::(.+))?", lambda m: f"{_f(m[1])} looks implausible" + (f" ({m[2].replace('_', ' ')})" if m[2] else "")),
    (r"^wall_unknown", lambda m: "Wall thickness not published"),
    (r"^(?:doubt|doubtful|suspect):(.+)$", lambda m: f"{_f(m[1])} is doubtful"),
    (r"^check:([\w.]+):(.+)$", lambda m: f"Check {_f(m[1])}: {m[2].replace('_', ' ')}"),
    (r"^check:(.+)$", lambda m: f"To check: {m[1].replace('_', ' ')}"),
    (r"^(?:approx_value|approx):(.+)$", lambda m: f"{_f(m[1])} is approximate"),
    (r"^payload_is_maximum", lambda m: "Payload is the maker's maximum, which may need reduced reach or speed"),
    (r"^reach_is_working_radius|^reach_from_workspace_diameter|^reach_not_stated_only_workspace",
     lambda m: "Reach is taken from the workspace size, not a stated reach"),
    (r"^out_of_scope:(.+)$", lambda m: f"Outside this library's scope ({m[1].replace('_', ' ')})"),
    (r"^(?:eur|gbp|cad)_x[\d.]+|^converted_(?:EUR|GBP|CAD)|^price_converted", lambda m: "Price converted from another currency"),
    (r"^converted_units(?::(.+))?", lambda m: "Converted from imperial units" + (f" ({_f(m[1])})" if m[1] else "")),
    (r"^image:shared(?::(\d+))?|^image_shared_with_variants", lambda m: "The photo is shared with other sizes of the series"),
    (r"^image:series_level|^image:two_models|^image_shows|^no_image", lambda m: "The photo shows the series, not this exact model"),
    (r"^picture_from_reseller", lambda m: "The photo comes from a reseller"),
    (r"^image:(.+)$", lambda m: f"Photo note: {m[1].replace('_', ' ')}"),
    (r"^(?:discontinued_by_maker_site|legacy_product_possible|superseded_by_(.+))",
     lambda m: "May be discontinued" + (f" (superseded by {m[1].replace('_', ' ')})" if m[1] else "")),
    (r"^(?:preliminary_specs|preliminary_datasheet)", lambda m: "Specs are preliminary"),
    (r"^price_(?:is_|includes_)?(?:the_)?build_cost|^price_is_(?:a_)?parts_(?:list|cost)", lambda m: "The price is what the parts cost to build one; nobody sells it assembled"),
    (r"(?i)^price_includes_vat(?:_(\d+)pct)?", lambda m: "The price includes sales tax" + (f" ({m[1]} %)" if m[1] else "")),
    (r"^price_ex(?:cludes)?_(?:tax|vat)", lambda m: "The price leaves out sales tax"),
    (r"^price_from_(?:a_)?(?:reseller|dealer|distributor)", lambda m: "The price is a reseller's"),
    (r"^price_reseller", lambda m: "The price is a reseller's"),
    (r"^price_from$|^price_is_starting", lambda m: "The price is where this product starts"),
    (r"^measured_unmounted:(.+)", lambda m: f"The {_f(m[1])} was measured off the rim; mounted and inflated it is a little larger"),
    (r"^over_10in_measured", lambda m: "It measures a little over 10 inches across"),
    (r"^image_shows_pair", lambda m: "The picture shows two; the price is for one"),
    (r"^xy_resolution_coarser_axis", lambda m: "The screen's pixels are not square; the longer side is given"),
    (r"^build_from_table_size", lambda m: "The build size is worked out from the table size"),
    (r"^approximate_build_volume", lambda m: "The build size is approximate"),
    (r"^build_is_two_head", lambda m: "The build size is for printing with both heads"),
    (r"^third_party_kit", lambda m: "The figures are for a kit another company sells of this open design"),
    (r"^endless_axis", lambda m: "The belt makes one direction endless, so no length is given"),
    (r"^max_part_size|^max_work_size", lambda m: "The build size is the largest part the maker states"),
    (r"^axis_travel", lambda m: "The build size is how far the axes travel"),
    (r"^total_laser_power", lambda m: "The laser power is for all lasers together"),
    (r"^sold_refurbished_only", lambda m: "Only sold refurbished now"),
    (r"^out_of_stock", lambda m: "Out of stock when checked"),
    (r"^(?:cropped|family|render|line)_(?:photo|drawing)", lambda m: "The picture is cropped, a rendering or of the whole family"),
    (r"^price_includes_tube", lambda m: "The price includes a tube"),
    (r"^round_bed", lambda m: "The build plate is round"),
    (r"^travel_speed", lambda m: "The top speed is for moves without printing"),
    (r"^price_from_press", lambda m: "The price comes from the press, not a shop"),
    (r"^price_is_(?:for_)?(?:a_)?kit(?:_to_assemble)?|^price_is_for_a_kit", lambda m: "The price is for a kit to assemble"),
    (r"^price_(.+)$", lambda m: f"Price note: {m[1].replace('_', ' ')}"),
]
RULES = [(re.compile(p), f) for p, f in RULES]


DROP = re.compile(r"\s*\((?:claude|gemini|chatgpt)_[\w-]+\)")   # internal drop names mean nothing to a reader


def sentence(flag):
    flag = DROP.sub("", str(flag)).strip()
    if not flag or INTERNAL.search(flag):
        return None
    for p, f in RULES:
        m = p.search(flag)
        if m:
            return _cap(f(m))
    head, _, rest = flag.partition(":")   # unknown code: still words, never raw
    words = head.replace("_", " ")
    for k, v in FIELD.items():
        if k in WORDS:
            continue
        words = re.sub(rf"\b{re.escape(k.replace('_', ' '))}\b", v, words)
    return _cap(words + (f": {_f(rest) if rest in FIELD else rest.replace('_', ' ')}" if rest else ""))


NOTE_WORK = re.compile(r"fetch|snippet|not opened|blocked|\b40[34]\b|\b429\b|rate.limit|robots\.txt|search.result|"
                       r"search summary|hotlink|referer|user agent|login|cookie|unreachable|\bHTTP\b|HEAD\b|"
                       r"not filed|\bfiled\b|\bflag|\bdrop\b|checked 20\d\d|earlier reading|collector", re.I)


def reader_notes(text):
    """(readable part, working part) of a free-text note: sentences about collecting go to the second."""
    if not isinstance(text, str) or not text.strip():
        return text, None
    keep, work = [], []
    for sent in re.split(r"(?<=[.;])\s+(?=[A-Z(])", text.strip()):
        (work if NOTE_WORK.search(sent) else keep).append(sent)
    return (" ".join(keep) or None), (" ".join(work) or None)


# a doubt that names a file, a drop, a schema, an agent or a fix log is a working note, never shown to readers
WORKING = re.compile(r"schema|claude|gemini|chatgpt|\bdrops?\b|\.json|\.py\b|\.md\b|\bagents?\b|collector|upkeep|"
                     r"sweep|\bround ?\d|reviews?/|supersedes|^fix\b|^section rebuilt|^envelope from|collection run", re.I)


def _short(s, n=140):
    """One short sentence for readers: long derivations in brackets go, then the tail after the first clause."""
    if len(s) <= n:
        return s
    t = re.sub(r"\s*\([^()]{30,}\)", "", s).strip()
    if len(t) > n:
        t = re.split(r"[;:]\s", t)[0]
    return _cap(t[:n].rsplit(" ", 1)[0] if len(t) > n else t)


def doubts(flags):
    out = []
    for f in flags or []:
        s = sentence(f)
        s = _short(s) if s else s
        if s and not WORKING.search(s) and s not in out:
            out.append(s)
    return out
