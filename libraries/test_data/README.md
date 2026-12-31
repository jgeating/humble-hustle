# Test Data

Parts we bought and measured ourselves, one report per physical unit, beside the maker's data sheet. Page: `/libraries/test-data/`.

- `tests/<id>/report.json` and one CSV per chart are the source. Fields: [`SCHEMA.md`](SCHEMA.md).
- `python3 libraries/test_data/build_test_data.py` checks them and writes `explorer/tests.json` and `explorer/reports/`. Commit both.
- The actuator page reads `explorer/tests.json` ([`../explorer/tested.js`](../explorer/tested.js)): a ring and "tested" on the chart, a badge in the gallery, the main numbers in the opened product, and a line above the filters, each leading to the report. A report leads back with `/libraries/actuators/#id=<record id>`, which opens the product on a chart that can place it.

**Add a test:** a new folder, `<maker>-<model>-<last 4 of the serial number>`. The serial number comes from the part itself (firmware or label), so the same unit can be found again.
