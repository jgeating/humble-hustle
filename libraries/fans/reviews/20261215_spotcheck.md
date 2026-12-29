# Fans spot-check, 2026-12-15 (independent reviewer)

**Verdict: the bulk data is faithful to its sources; one maker family is not.** 158 records checked against the cited
source (128 random, 8 per non-empty drop; 30 implausible-flagged from the three biggest drops). Every compared value in
the 128 random records matched, including 68 P-Q points read off 34 charts. 9 of the 30 implausible-flagged Pelonis
records were filed wrong, and the cause runs through a whole Pelonis family: **41 records flagged as differing** (9 checked by hand, 32 by pattern) plus 4 notes.

| | records | differ | rate |
|---|---|---|---|
| Random sample, 16 drops x 8 | 128 | 0 | 0 % (95 % upper bound about 2.3 %) |
| Implausible-flag sample (Pelonis; Same Sky and San Ace had none) | 30 | 9 | 30 % |
| Pattern flags (same cause, not opened one by one) | 32 more | 32 | — |

Machine-readable: [20261215_spotcheck_flags.json](20261215_spotcheck_flags.json) (149 ids in `checked`, 9 in `flags`
as differs, 4 notes, 3 patterns). `build_fans.py --check` passes; 45 records now carry `spotcheck:` flags (41 differs, 4 notes). 124 of the 149
show `checked: true`. The other 25 still carry `implausible:` flags that turned out to be true values (see 3 below).

## How it was done

- **Sample.** `random.Random("20261215:<drop>").sample(range(n), 8)` per drop; implausible records drawn with
  `random.Random("20261215:imp:<drop>")`, 30 cap. The 3 biggest drops are Same Sky (2069), Pelonis (1396) and San Ace (1197).
  Only Pelonis had implausible flags (154 records library-wide), so all 30 came from it.
- **Sources.** Local raw files in `geats/vendor-files/<vendor>/` were used where the cited URL matched (22 PDFs). The other
  116 pages were fetched once: one stream per host, 1.1 s apart, gzip, a stop rule on 403/418/429/503. Every fetch
  returned 200. ADDA values come from the POST the series page makes itself (`renderItemTable`, 7 requests). There were
  no logins and no retries.
- **Compared:** size_mm, voltage_V, airflow (CFM x 1.699 and m3/min x 60 recomputed), pressure (inH2O x 249.09,
  mmAq x 9.807, hPa x 100), noise. For implausible records the flagged field was compared too. For L2 records two
  interior curve points (at about 25 % and 62 % of free air) were read by eye off the rendered maker chart, in the chart's
  own units, with a tolerance of about 3 % of full scale. Wonsmart's 3-point "curves" were checked against the page's
  printed working-point table.
- **Builder conversion.** The drop's CFM/inH2O against the built m3/h/Pa matched for every sampled record (factors 1.699011, 249.0889).

## Findings

1. **Pelonis EC crossflow ranges (systematic).** The page prints `0~0.22 A`, `0~5.3 m3/min`, `0~33 dBA`. Listing-page
   rows filed the upper bound for airflow, pressure and noise but **0 for current_A**: 31 records, 7 of 7 sampled.
   Seven records parsed from item pages filed **0 for airflow, pressure, noise and speed** as well. They plot at zero
   airflow on the L1 chart. The collector's own notes say "the max is filed", so this is a parser bug, not a choice.
2. **Pelonis crossflow weight "x oz" filed as x grams (systematic).** 14 records, 3 of 3 sampled, for example 1.5 oz
   filed as 0.0015 kg. Neither reading is right: 1.5 oz is 0.043 kg. Sibling rows (1000 g, 1.5 kg) suggest that the
   maker meant kg. This needs a maker query or null, and must never be guessed.
3. **Most implausible flags are true values.** 22 of the 30 sampled records matched their source. Of those, 21 are crossflow impeller
   lengths filed as size_mm (300 to 750 mm, true per the page) or genuine extremes. Examples are Wonsmart and Micronel
   blowers at 12 to 32 kPa and 40,900 rpm, Pelonis micro fans at 1.3 to 1.7 g and 2.4 V, and Wonsmart at 34 A. One more is
   a maker typo copied faithfully (PTA9725: "1608 Watts" for 16 W). The flag cost a check each time and found nothing.
4. **Provenance slips (values right).** San Ace 9WL1448L1001 notes cite chart p.409; the chart is on p.411.
   Pelonis D7025L24BPLP1b-7 cites a listing URL whose row is on `pagenum=2`. Pelonis listing voltages are decoded from
   the part number (documented in notes), but `field_src` points at a page that does not print them per row. Micronel
   noise came from spec sheets at a distributor that asks automated readers to stay out; removed on 2026-12-25.
5. **Maker inconsistencies seen (not filing errors).** ebm-papst 4314 M has 138 m3/h in Solr (cited) but 140 in the
   2016 datasheet. Wonsmart WS9250 gives "Size 85x70" and "D92" on one page. The Wonsmart page titled
   WS4235F-24-240-X200 tables an X300. Pelonis inH2O is rounded to 2 decimals while the mmAq beside it is exact, so filing
   from inH2O loses up to 6 % (0.07 inH2O = 17.4 Pa vs 1.9 mmAq = 18.6 Pa).

### Error rate per field (all 158)

| field | compared | differ |
|---|---|---|
| size_mm | 152 | 0 |
| voltage_V | 158 | 0 |
| airflow_max_m3h | 158 | 0 |
| pressure_max_Pa | 155 | 0 |
| noise | 137 | 0 |
| pq_curve (2 points each) | 39 (34 charts + 5 tables) | 0 |
| flagged field on implausible records | current_A 7, mass_kg 4, size_mm 22, voltage 1, power 1 | current_A 7/7, mass_kg 2/4 (+1 wrong mass found on a size-flagged record) |

### What a check cost

The marginal cost, after the parsers existed: a table value is 1 fetch or 0 and about 5 s of reading. A P-Q check is
one rendered crop plus about 1 minute of reading per chart. The fixed cost was the real cost: one small parser per site
layout (Delta, Nidec, San Ace, Sunon, Pelonis, Comair, Noctua and others, 11 in all) and finding each chart's page.
In total that came to about 70 % of the effort for 158 records. The rest went on images, about 30 crops for 34 charts.

## Proposals for how checking should work

1. **The builder should run the cheap checks before any human samples.** Four rules would have caught every error
   found here with no reviewer:
   - (a) If notes contain `0~X` and the field is 0, flag `check:range_lower_bound`.
   - (b) Any L1 field equal to 0 gets `check:zero`.
   - (c) If notes contain a unit (`oz`, `lb`, `g`, `mmAq`, `CFM`) and the filed value is not that number times the right factor, flag `check:unit`.
   - (d) Compare `pq_curve` ends with the rated airflow and pressure: flag `check:pq_end` when the free-air end differs by more than 8 % or the shut-off end by more than 10 %. This is the collector's proposal 4. All 34 curves here passed it, so it is cheap and quiet.
2. **Stratify the sample by parser, not by drop.** Errors cluster by page layout: Pelonis has listing rows, item
   pages, an EC variant and a DC variant in one drop. 8 random rows per drop missed the bug entirely, while the
   implausible sample found it at once. Take 3 records per (vendor x source layout), plus every record with an open
   `check:` flag (cap 30 per drop). With 0 errors in 128 random records the random part can shrink to 5 per drop for
   drops that have passed once.
3. **Make plausibility per category, then re-check.** Blowers need pressure up to 40 kPa and speed up to 60,000 rpm;
   micro fans need mass from 1 g and voltage from 2 V; crossflow needs `size_mm` defined as impeller length with its own
   range (or a separate `length_mm`). 22 of the 30 sampled implausible records held true values, and each cost a check. Let a
   reviewer's `checked` entry suppress `implausible:` (not `differs`) for that id, or the dashboard keeps 25 verified
   records red forever.
4. **Provenance must be checkable by a machine.** Cite the exact page that shows the number, including `?pagenum=` and
   the PDF page (`pq_meta.page`; the San Ace note was 2 pages off). A value decoded from a part number should carry
   `derived:voltage_V` rather than a `field_src` index. Prefer the more precise of two printed units (mmAq over 2-decimal inH2O).
5. **Keep reviewer tools out of scratch.** The parsers and crop and montage helpers used here
   (`check-tools/`: `snip.py`, `kw.py`, per-site parsers, `crop.py`, `montage.py`) would make the next spot-check about
   3x faster. They belong next to the collector's `pq_vector.py` in `libraries/common/`, kept separate from the
   collector's own code so that checks stay independent.

## Per-drop tables

Columns: S size, V voltage, Q airflow, P pressure, N noise, PQx2 two curve points read off the chart, +field = the
implausible-flagged field also compared.

#### `claude_n_makers-cn_wonsmart_20261215` (0/8 differ)

| id | compared | verdict |
|---|---|---|
| `wonsmart_ws145110_48_150_x300` | S V Q P N PQ(table) | match |
| `wonsmart_ws4235f_24_240_x200` | V Q P N | match (note: page title says X200, its parameter table says WS4235F-24-240-X300) |
| `wonsmart_ws7040_24_v200` | V Q P | match |
| `wonsmart_ws9250_12_240_s200` | S V Q P N PQ(table) | match |
| `wonsmart_ws9260b_24_250_x200` | V Q P N PQ(table) | match |
| `wonsmart_ws130120s2_12_220_s200` | S V Q P N PQ(table) | match |
| `wonsmart_ws9290_48_240_x200` | S V Q P N PQ(table) | match |
| `wonsmart_ws7040_12_x200` | V Q P | match |

#### `claude_n_makers-tw-jp_20261215` (0/8 differ)

| id | compared | verdict |
|---|---|---|
| `delta_electronics_afb0412vhb` | S V Q P N | match |
| `sunon_pf80251v3_1000u_a99` | S V Q P N | match |
| `delta_electronics_afb1212h` | S V Q P N | match |
| `sunon_pmd1212ptb1_a_gn` | S V Q P N PQ×2 | match |
| `delta_electronics_afb0512mb` | S V Q P N | match |
| `sunon_pmd2412ptb1_a_gn` | S V Q P N PQ×2 | match |
| `sunon_ef60252b1_1000u_a99` | S V Q P N PQ×2 | match |
| `sunon_pf80251v2_1000u_a99` | S V Q P N PQ×2 | match |

#### `claude_n_makers-tw-jp_adda_20261215` (0/8 differ)

| id | compared | verdict |
|---|---|---|
| `adda_ag04012ub157_00` | S V Q P N | match |
| `adda_adn524lb_a9` | S V Q P N | match |
| `adda_ag12724mb385_00` | S V Q P N | match |
| `adda_ad12024ub257_01` | S V Q P N | match |
| `adda_ag12024hb387_00` | S V Q P N | match |
| `adda_ab06012lb250_00` | S V Q P N | match |
| `adda_ag12748ub385_00` | S V Q P N | match |
| `adda_ab1224hb_y0` | S V Q P N | match |

#### `claude_n_makers-tw-jp_delta_20261215` (0/8 differ)

| id | compared | verdict |
|---|---|---|
| `delta_electronics_pfb0824dhe_r00` | S V Q P N | match |
| `delta_electronics_ffb1224she` | S V Q P N | match |
| `delta_electronics_aub0812vhb_af00` | S V Q P N | match |
| `delta_electronics_afb0612hh_ar00` | S V Q P N | match |
| `delta_electronics_efb0512ha` | S V Q P N | match |
| `delta_electronics_bfb0512h_r00` | S V Q P N | match |
| `delta_electronics_ffb0824ehe` | S V Q P N | match |
| `delta_electronics_bfb0712m_a` | S V Q P N | match |

#### `claude_n_makers-tw-jp_nidec_20261215` (0/8 differ)

| id | compared | verdict |
|---|---|---|
| `nidec_g85g_m_az` | S V Q P N | match |
| `nidec_g10d12bs8az_5` | S V Q P N | match |
| `nidec_g75g_m_zz` | S V Q P N | match |
| `nidec_g60t_m_cbz` | S V Q P N | match |
| `nidec_v12c12bs1m3_0` | S V Q P N | match |
| `nidec_g80s12ms1az_5` | S V Q P N | match |
| `nidec_f412r_05lb` | S V Q P N PQ×2 | match |
| `nidec_u40g12ms6a5_5` | S V Q P N | match |

#### `claude_n_makers-tw-jp_nmb_20261215` (0/8 differ)

| id | compared | verdict |
|---|---|---|
| `nmb_08025ss_24m_a_d0` | S V Q P N | match |
| `nmb_08015ss_24n_aa_00` | S V Q P N | match |
| `nmb_05115gs_12m_aad_0` | S V Q P N | match |
| `nmb_12537js_12n_ba_f0` | S V Q P N | match |
| `nmb_2810kl_04w_b50_e00` | S V Q P N PQ×2 | match |
| `nmb_08015ss_12l_aa_00` | S V Q P N | match |
| `nmb_12032ga_24m_aa_00` | S V Q P N | match |
| `nmb_09225va_12n_a_00` | S V Q P N | match |

#### `claude_n_makers-tw-jp_sanyo-denki_20261215` (0/8 differ)

| id | compared | verdict |
|---|---|---|
| `sanyo_denki_9s0912l4011` | S V Q P N PQ×2 | match |
| `sanyo_denki_9ra1248a40011` | S V Q P N PQ×2 | match |
| `sanyo_denki_9ra0824m40011` | S V Q P N PQ×2 | match |
| `sanyo_denki_9ga0412p3g01` | S V Q P N PQ×2 | match |
| `sanyo_denki_9lg0824p1h001` | S V Q P N | match |
| `sanyo_denki_9wl1448l1001` | S V Q P N PQ×2 | match (note: notes say catalogue p.409, the 9WL1448L1001 chart is on p.411; curve values match p.411) |
| `sanyo_denki_9lg1224p1g001` | S V Q P N PQ×2 | match |
| `sanyo_denki_9ra0912p4g0011` | S V Q P N PQ×2 | match |

#### `claude_n_makers-tw-jp_sunon_20261215` (0/8 differ)

| id | compared | verdict |
|---|---|---|
| `sunon_ha80251v4_1000u_a99` | S V Q P N PQ×2 | match |
| `sunon_gf80252b5_000u_ae9` | S V Q P N PQ×2 | match |
| `sunon_pf80381bx_1000u_a9h` | S V Q P N PQ×2 | match |
| `sunon_gf80251b5_000u_ac9` | S V Q P N PQ×2 | match |
| `sunon_mf50101v3_1000u_a99` | S V Q P N PQ×2 | match |
| `sunon_mf50151v3_1b00u_a99` | S V Q P N PQ×2 | match |
| `sunon_mf35101v3_1000u_a99` | S V Q P N PQ×2 | match |
| `sunon_mf30151v3_1000u_a99` | S V Q P N PQ×2 | match |

#### `claude_n_makers-west_comair-rotron_20261215` (0/8 differ)

| id | compared | verdict |
|---|---|---|
| `comair_rotron_gld24b3_e3` | S V Q P N | match |
| `comair_rotron_jqd48k3e` | S V Q P N | match |
| `comair_rotron_mdd48k1e2x_e3` | S V Q P N | match |
| `comair_rotron_md28b5x` | S V Q P N | match |
| `comair_rotron_sd48b1` | S V Q P N PQ×2 | match |
| `comair_rotron_jq24b7` | S V Q P N | match |
| `comair_rotron_wd24h3` | S V Q P N PQ×2 | match |
| `comair_rotron_cr1806dc48v` | S V Q P N | match |

#### `claude_n_makers-west_ebm-papst_20261215` (0/8 differ)

| id | compared | verdict |
|---|---|---|
| `ebm_papst_8312_nn` | S V Q P N PQ×2 | match |
| `ebm_papst_514_f` | S V Q P N PQ×2 | match |
| `ebm_papst_8412_ng` | S V Q P N PQ×2 | match |
| `ebm_papst_6318_2_hp` | S V Q P N PQ×2 | match |
| `ebm_papst_4314_m` | S V Q P N PQ×2 | match |
| `ebm_papst_714_f` | S V Q P N PQ×2 | match |
| `ebm_papst_2214_2_tdho` | S V Q P N PQ×2 | match |
| `ebm_papst_8318_hl` | S V Q P N PQ×2 | match |

#### `claude_n_makers-west_micronel_20261215` (0/8 differ)

| id | compared | verdict |
|---|---|---|
| `micronel_c9225h24bplb2a_7` | S V Q P | match |
| `micronel_u65mn_024ks_5` | S V Q P | match |
| `micronel_d801p_012km_4` | S V Q P N PQ×2 | match |
| `micronel_u85hl_024kh_5` | S V Q P N PQ×2 | match |
| `micronel_r1238y24bplb2a_7` | S V Q P | match |
| `micronel_d801p_024km_4` | S V Q P N PQ×2 | match |
| `micronel_c6025h24bplb2a_7` | S V Q P | match |
| `micronel_u65hn_024ks_6` | S V Q P | match |

#### `claude_n_makers-west_noctua_20261215` (0/8 differ)

| id | compared | verdict |
|---|---|---|
| `noctua_nf_a12x25_pwm` | S V Q P N | match |
| `noctua_nf_a14_industrialppc_2000` | S V Q P N | match |
| `noctua_nf_f12_industrialppc_2000_ip67` | S V Q N | match |
| `noctua_nf_s12a_pwm` | S V Q N | match |
| `noctua_nf_a14_industrialppc_2000_ip67` | S V Q P N | match |
| `noctua_nf_a12x25_ls_pwm` | S V Q P N | match |
| `noctua_nf_a12x25_g2_ls_pwm` | S V Q N | match |
| `noctua_nf_a8_flx` | S V Q P N | match |

#### `claude_n_makers-west_orion-fans_20261215` (0/8 differ)

| id | compared | verdict |
|---|---|---|
| `orion_od8025_12mbxe` | S V Q P N | match |
| `orion_od1238_24h3tb` | S V Q P N | match |
| `orion_od2510_12mb` | S V Q P N | match |
| `orion_od6020_12mb` | S V Q P N | match |
| `orion_od1238_48mbvxe` | S V Q P N | match |
| `orion_od8032_12hhbip` | S V Q P N | match |
| `orion_odb600an_12hb` | S V Q P N | match |
| `orion_od6038_12hbvxe` | S V Q P N | match |

#### `claude_n_makers-west_pelonis-technologies_20261215` (0/8 differ)

| id | compared | verdict |
|---|---|---|
| `pelonis_d4015y12bplb1b_5` | S V Q P N | match |
| `pelonis_d6038x12bplb1b_5` | S V Q P N | match |
| `pelonis_p1751y48balb1b_7` | S V Q P N | match |
| `pelonis_d4020z12bplb1b_5` | S V Q P N | match |
| `pelonis_d7025l24bplp1b_7` | S V Q P N | match (note: row is on ?pagesize=25&pagenum=2 of the cited listing, not the cited URL itself) |
| `pelonis_r7025y24bplp1b_7` | S V Q P N | match |
| `pelonis_d6038l48bplb1b_5` | S V Q P N | match |
| `pelonis_rbh1881b2` | V Q P N | match |

#### `claude_n_makers-west_pelonis-technologies_20261215 — implausible-flag sample` (9/30 differ)

| id | compared | verdict |
|---|---|---|
| `pelonis_aga184` | S V Q P N +mass_kg | match |
| `pelonis_jg3_06070a24h_3b` | S V Q P +size_mm | match |
| `pelonis_jh3_08142a24_3b` | S V Q P +size_mm | match |
| `pelonis_jg3_06060a24l_3b` | S V Q P +size_mm | match |
| `pelonis_jed_06042a12q` | S V Q P N +size_mm | match |
| `pelonis_jet_403535a24q_4b` | S V Q P N +current_A | differs: current_A:0.0 vs 0.22 (page prints '0~0.22 A'; lower bound of the EC range filed) |
| `pelonis_jht_06060a24ql_3b` | S V Q P N +current_A,size_mm | differs: current_A:0.0 vs 0.47 (page prints '0~0.47 A'; lower bound filed) |
| `pelonis_jht_06030a24ql_3b` | S V Q P N +current_A | differs: current_A:0.0 vs 0.23 (page prints '0~0.23 A'; lower bound filed) |
| `pelonis_jqt_06530a24q_3b` | S V Q P N +current_A | differs: current_A:0.0 vs 0.51 (page prints '0~0.51 A'; lower bound filed) |
| `pelonis_je3_06042a24_3b` | S V Q P +size_mm | match |
| `pelonis_jm3_04040a24_3b` | S V Q P +size_mm | match |
| `pelonis_jh3_06042a24_3b` | S V Q P N +size_mm | match |
| `pelonis_jh3_06052a24_3b` | S V Q P +size_mm | match |
| `pelonis_jfd_06060a12q` | S V Q P N +size_mm | match |
| `pelonis_jqt_453030_24q_4b` | S V Q P N +current_A,mass_kg | differs: current_A:0.0 vs 0.30 (page prints '0~0.30 A'; lower bound filed); mass_kg:0.0015 vs '1.5 oz' (oz read as grams; 1.5 oz = 0.043 kg, and sibling rows suggest the maker meant 1.5 kg) |
| `pelonis_jet_04035a24q_3b` | S V Q P N +current_A | differs: current_A:0.0 vs 0.18 (page prints '0~0.18 A'; lower bound filed) |
| `pelonis_jm3_05060a24_3b` | S V Q P +size_mm | match |
| `pelonis_aga154u` | S V Q P N +mass_kg,voltage_V | match |
| `pelonis_jet_05042a12q_3b` | S V Q P N +current_A,size_mm | differs: current_A:0.0 vs 0.35 (page prints '0~0.35 A'; lower bound filed) |
| `pelonis_jg3_06570a24_3b` | S V Q P +size_mm | match |
| `pelonis_jhd_08142a24` | S V Q P N +mass_kg,size_mm | differs: mass_kg:0.0018 vs '1.80 oz' (oz read as grams; 1.80 oz = 0.051 kg, likely a maker typo for kg) |
| `pelonis_jf3_4530x2a24_3b` | S V Q P N +size_mm | match |
| `pelonis_jm3_05042a24_3b` | S V Q P +size_mm | match |
| `pelonis_pta9725h24b_a` | V Q P N +power_W | match (note: page prints 1608 W (0.67 A x 24 V = 16 W) and '0.806 m3/h' for 0.806 m3/min; filed values copy the page) |
| `pelonis_jf3_05052a24_3b` | S V Q P +size_mm | match |
| `pelonis_jg3_06542a12_3b` | S V Q P +size_mm | match |
| `pelonis_je3_05042a24_3b` | S V Q P +size_mm | match |
| `pelonis_jfd_08170a24` | S V Q P N +size_mm | differs: mass_kg:0.0031 vs '3.1 oz' (oz read as grams; 3.1 oz = 0.088 kg, likely a maker typo for kg) |
| `pelonis_jg3_4536x2a24_3b` | S V Q P +size_mm | match |
| `pelonis_jm3_04040a12_3b` | S V Q P +size_mm | match |

#### `claude_n_makers-west_same-sky_20261215` (0/8 differ)

| id | compared | verdict |
|---|---|---|
| `same_sky_cbm_7525c_135_416` | S V Q P N | match |
| `same_sky_cbm_9330b_240_507_20` | S V Q P N | match |
| `same_sky_cfm_5010v_143_260` | S V Q P N | match |
| `same_sky_cfm_4020v_060_210_20` | S V Q P N | match |
| `same_sky_cfm_6015bf_050_345` | S V Q P N | match |
| `same_sky_cfm_9232s_140_461` | S V Q P N | match |
| `same_sky_cfm_4010b_050_195_20` | S V Q P N | match |
| `same_sky_cfm_6020s_130_257_20` | S V Q P N | match |

#### `claude_n_makers-west_wakefield-thermal_20261215` (0/8 differ)

| id | compared | verdict |
|---|---|---|
| `wakefield_db0402012m2b` | S V Q P N | match |
| `wakefield_db0751512m2b` | S V Q P N | match |
| `wakefield_db0551212l2b` | S V Q P N | match |
| `wakefield_db0511512h2b` | S V Q P N | match |
| `wakefield_db0402012l2b` | S V Q P N | match |
| `wakefield_db0973312l2b` | S V Q P N | match |
| `wakefield_db0602512j2b` | S V Q P N | match |
| `wakefield_db0973312m2b` | S V Q P N | match |
