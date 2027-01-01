---
owner: library-master
status: working
last_reviewed: 2027-01-01
sources: [libraries/actuators/companies/BRIEF.md, libraries/actuators/companies/build_companies.py]
---

# Company files: who sells how much, to whom, from which factory

**Use it when:** research files on companies arrive, or the Actuator companies page needs a change.
**Result you get:** `/libraries/actuator-companies/`, built from one research file per company, with every figure beside its source.

## Steps, when new files arrive

1. Put them in `libraries/actuators/companies/drops/<agent>/` and run `python3 check.py <files>` there. The brief is [`BRIEF.md`](../../../libraries/actuators/companies/BRIEF.md).
2. `python3 build_companies.py`. It writes `data/` and `report.json`, and the list the actuator page uses to link here. Read the report:

| In `report.json` | What to do |
|---|---|
| `maybe_one_company` | Two companies whose local names share their distinctive part. One firm: add it to `firms` in `parties.json`. Two: add the pair to `not_one`. |
| `two_files_on_one_company` | Nothing is lost: both files are on the page, the checked one (else the fuller one) leads. Merge them only by writing a new file that cites both. |
| `files_left_out` | The file is broken or breaks a rule; the page does not have it. Fix and rebuild. |
| `checked_then_changed` | The file was edited after its check, so it counts as unchecked again. |
| `kind_not_read_yet` | Read the text and add a line to `kinds.json`. Until then the page says "Not sorted yet". The suggestion beside it is only a word match. |
| `party_names_to_look_at` | Names that may hide a company already on the list, or two companies in one line. Settle them in `parties.json`: `same`, `split`, `apart`, `unnamed` (names nobody) or `fine` (one party as written). |
| `names_joined_through_an_alias` | A name joined to a company through another of its names. If it is only a brand, put it under `apart` in `parties.json`. |
| `capacity_still_to_come` | Marked installed in the file, but its words say full output is still due: the page shows it as planned. Correct the file at its next check. |
| `files_naming_people` | The repository is public. The page leaves the names out by itself (`people.py`), the file does not: reword it ("the founder"), then mark it checked again if it was. |
| `maybe_one_party` | Two customer or supplier names that share their Asian name, or differ by a general word. One firm: `one` in `parties.json`. Two: `two`. |
| `parent_also_on_the_list` | A company and its parent both have a row, or two companies share a parent and the figure shown for one of them is the whole parent's. Add the pair to `overlap` in `parties.json` (`{"in", "as"}` when the sales are a third firm's); both rows then say that their sales must not be added. |
| `range_ends_not_read` | A range that may count different products at its two ends. Yes: say so in `ends` in `kinds.json`. No: `plain`. |
| `other_goods_not_read` | A figure that names whole robots or other goods. A small part: `also` in `kinds.json`. Possibly the larger part: flag it `wide`. |
| `range_only_in_words` | An estimate with a range in `local` but no `low` and `high`: add them. |
| `actuators_above_the_whole` | The page says that one of the two is wrong or only a part. Find out which. If the whole-company figure is only a part, say so in its `local` text ("a floor for the whole company"). |
| `towns_not_on_the_map` | Add the town to `places.json`. |

   Single lines are settled in `marks.json`, by reading, never by a word alone:

| In `marks.json` | What it is for, and what the report asks |
|---|---|
| `no_sale` | A customer or supplier line whose own words show no sale: a shareholding, a memorandum, a test, "partner, not yet a supplier", encoders its drives can read. Give the reason. It stays in the company's file under "Not a sale", outside the diagram and the counts. `sale_not_read` lists lines that sound like one: mark them, or put the name in `sale_read`. |
| `denied` | One of the two firms has denied the sale. What it said stands first in the box and in the company's file, before the claim. |
| `plan` | A sales figure that is a target or a forecast. `forecast_not_read` lists lines that sound like one: mark them, or put their first words in `plan_read`. |
| `periods` | A part of a year whose months the line does not give, with the month it ends in. |
| (no entry) | `marks_without_a_line` lists marks that fit no line any more, usually after a file was reworded. |

3. `python3 test_companies.py` and `node test_page.mjs [folder for pictures]` (needs Chrome and the site's packages), then look at the pictures.
4. After a **different** agent has compared a file with its sources: `python3 build_companies.py --mark-checked drops/<agent>/<file>.json`, then build.

## Rules the builder holds

- **One rule for the year: the calendar year in which the period ends.** A business year to March 2026 is 2026, whatever the company calls it. `periods.py` reads the end from the line's words, moves the year when the file had another, shows the month ("2026, year to March") and lists what it moved under `years_moved_to_the_rule`. A figure of the same year in the same file gets the same twelve months. When a file does not say when its year ends, the page shows only the year. Counts of units keep the year of the file.
- **A target or forecast in money is marked like one in units.** It never leads while the company has real sales, not even of a part of a year, and a company with nothing else stands in a group of its own.
- **"More than" figures say "over".** The build reads it from the words of a published figure, a count or the staff.
- **Two outside estimates of the same sales show as one range,** not the higher one alone; an estimate without a year says "year not given".
- **Dollars are converted at the average rate of the figure's own year.** One late rate for all years makes past sales up to 8 % too high. On 2027-01-01, 14 files were put right (source of the yearly averages: European Central Bank reference rates).
- **Counts of units from more than five years ago** stand in a group of their own, "Old counts". A marked count of these years comes before them.
- **Two figures, never one.** Actuator sales and whole-company sales have their own field, label and mark. Unknown actuator sales say "not known"; the whole company's money never stands in.
- **The first figure a file gives leads,** unless `kinds.json` flags it: `part` (part of a year, or a slice of another figure), `cap` (an upper limit in the researcher's words, shown as "at most"), `own` (mostly sales or joints inside its own group) or `wide` (counts more than actuators, such as whole robots; never ranked). Researchers put the main one first. A whole-company figure for one business line, or for part of a year, is passed over while a full one exists, and is labelled when it is all there is. A line may say that it is part of a year in its `period`, its words or the start of its note; `facts.part_year` reads all three.
- **Summaries are two to four plain sentences, at most 80 words.** What the company makes, where, how much it sells, how much of that is actuators. Codes, conversions and model lists stand in the fields below.
- **The list opens with what is published or checked.** Estimates nobody has checked come after it in a group of their own, then upper limits, then companies with no actuator figure. Companies with no sales, customer, factory or unit figure are in a closed group at the end; a search or a link opens it.
- **Published years listed oldest first:** the newest finished year of the same firm leads the whole-company figure, never a part-year or a forecast.
- **A line that lists three or more parties is split by itself.** Two joined by "and" are not ("Koenig & Bauer" is one): settle those in `parties.json`.
- **Unlike figures carry their kind** (robot joints, gears only, motors with drives …). With a kind chosen, a company is ranked by its figure of that kind, not by its leading one.
- **A share is printed only beside its own total.** The build finds which whole-company figure the share fits; when none fits, the page says it is a share of another total. When the maker of the actuators "is not in it", the page says so and leaves the company off the chart.
- **A count of units is one year's actuators, motors or gears, or it is marked.** Running totals and part-years, machines in use, targets, and other goods come in groups of their own, below. A count that does not say what was counted is "other goods". The words decide (`facts.py`).
- **A range whose two ends count different products says so.** It is never called published, it stands with the estimates until its file is checked, and it ranks by its low end.
- **The same thing counted in several years shows its newest full year.** One customer's test batch is not a year's sales.
- **When one line names several firms, each link says so:** what was sold is said of all of them together.
- **Factory fields under other names reach the right place** (`employees`, `headcount`, `size_m2`, `area_m2`). An area is floor or land only when the line says so.
- **Staff is the company's own count, or it is marked as the whole group's** and does not rank.
- **The researcher's aside (`note` or `notes`) always shows,** on every line of every list. A sale called "confirmed" whose own words say it is not verified shows as "Not confirmed".
- **"Who sells to whom" marks every link from an unchecked file.**
- **"Harmonic Drive" alone is a brand,** not one of the three companies of that name. Only a full company name joins one of them (`brands` in `parties.json`).
- **The working log stays in the file.** Error codes, captchas, refused sites, our own file names and rate tables help the next researcher, not a reader. `plain.py` takes them out as the page is built: pieces of a text, whole sentences of the researcher's notes, and every search whose page did not open. `test_companies.py` fails when one gets through.
- **Each company is sorted by what it makes for dexterous robots** in `markets.json` (joints for robots, some, for its own robots, parts, other industries). The page opens without the last group. A company missing there is shown and listed in `report.json` under `market_not_read`.
- **No names of people.** `check.py` refuses them and the build leaves them out: a role beside a name in several languages, names in document titles, authors by surname, account names with a number. What it wrongly takes for a person goes in `FIRMS` in `people.py`; never add a person there.
- **Years and amounts must be numbers.** `check.py` refuses text there and the build leaves the file out.
- **A range that starts at zero is only an upper limit.** Its middle means nothing, so those companies come after the ones with a real figure or estimate.
- **Sold, made and capacity stay apart,** and so do capacity installed and planned.
- **A party the source does not name is never joined to another.** "Customer 1" of two companies is two parties. A company is matched by its whole name only, through `common/renown.py` and `parties.json`; near matches go to the report.
- **What one file says shows on the other company's page too,** marked as coming from that file.

## Check it worked

- The build prints no `files_left_out`, and the number of companies is the number of files less the doubles.
- Choose "Gears only": the list must hold gear makers, not motor makers with a gear line in their text.
- Put a well-known customer such as Tesla in the middle of "Who sells to whom": every company that names it is on the left.

## Known limits

- Sorting figures into kinds is done by reading. A word rule was tried on the first 84 figures and agreed with the reader on 37, so it only suggests.
- The name check knows common surnames and first names. A rare name without a role beside it, or an account name without a number ("someone/some-tool"), can still slip through: read the titles, the opinions and the summary of a new file. On 2027-01-01 it found 28 of the 47 names and account names that a reader found.
- Staff numbers come from the file's business facts when one states them plainly, else from `common/companies.json`.
- Money is as the researcher converted it; years differ between companies, and the page shows each one's year. Where the file does not say when the business year ends, a figure may be up to a year off the others.
- Units count different things from one company to the next. The page prints what was counted, and the order by units is only a rough one.
