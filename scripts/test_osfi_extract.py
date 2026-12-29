"""Tests for scripts/osfi_extract.py, on real rows saved from the portal's API (fixtures/osfi_pc_sample.json)."""

import json
import tempfile
import unittest
from pathlib import Path

import osfi_extract as ox

SAMPLE = json.loads((Path(__file__).parent / "fixtures" / "osfi_pc_sample.json").read_text())


def pages(code: str, size: int = 2) -> list[dict]:
    """The sample's rows for one return, cut into pages the way the API serves them."""
    recs = SAMPLE["records"][code]
    return [
        {"total": len(recs), "fields": SAMPLE["fields"], "records": recs[i:i + size], "read_at": "2026-11-09T00:00:00+00:00"}
        for i in range(0, len(recs), size)
    ]


class Periods(unittest.TestCase):
    def test_round_trip(self):
        self.assertEqual(ox.api_period("2026Q2"), "Q2 - 2026")
        self.assertEqual(ox.our_period("Q2 - 2026"), "2026Q2")

    def test_rejects_other_spellings(self):
        for bad in ("2026-Q2", "Q2 2026", "2026Q5"):
            with self.assertRaises(ValueError):
                ox.api_period(bad)

    def test_quarters_cross_a_year(self):
        self.assertEqual(ox.quarters("2025Q3", "2026Q2"), ["2025Q3", "2025Q4", "2026Q1", "2026Q2"])


class Reading(unittest.TestCase):
    def test_finds_every_field_on_the_real_headers(self):
        fm = ox.field_map(SAMPLE["fields"])
        self.assertEqual(fm["value"], "Measure Value/Valeur de mesure")
        self.assertEqual(fm["name_en"], "Total P&C Companies/FIs")
        self.assertEqual(fm["label_fr"], "Libelle de l'adresse du point de donnees")

    def test_values_are_numbers_or_an_error(self):
        self.assertEqual(ox.parse_value("191.75"), 191.75)
        self.assertEqual(ox.parse_value(" -156.00 "), -156.0)
        for bad in ("", "n/a", "NaN", "1,000"):
            with self.assertRaises(ValueError):
                ox.parse_value(bad)

    def test_rows_must_belong_to_the_period_and_return(self):
        rows = ox.read_rows(pages("PC4"), "2026Q2", "PC4")
        self.assertEqual(len(rows), 6)
        with self.assertRaises(RuntimeError):
            ox.read_rows(pages("PC4"), "2026Q1", "PC4")
        with self.assertRaises(RuntimeError):
            ox.read_rows(pages("PC4"), "2026Q2", "PC1")

    def test_hash_ignores_order(self):
        rows = ox.read_rows(pages("PC4"), "2026Q2", "PC4")
        self.assertEqual(ox.content_hash(rows), ox.content_hash(list(reversed(rows))))
        changed = [dict(r) for r in rows]
        changed[0]["value_text"] = "0.01"
        self.assertNotEqual(ox.content_hash(rows), ox.content_hash(changed))

    def test_precision_is_read_off_the_text(self):
        self.assertEqual(ox.decimals("228.50"), 2)
        self.assertEqual(ox.decimals("228.5"), 1)
        self.assertEqual(ox.decimals("12"), 0)
        # The API pads to two places, so a whole number may have been filed whole.
        self.assertEqual(ox.decimals("7063.00"), 0)


class Checks(unittest.TestCase):
    def setUp(self):
        rows = {code: ox.read_rows(pages(code), "2026Q2", code) for code in ("PC1", "PC4")}
        self.inst, self.labels, self.values, self.findings, self.tallies = ox.build(rows)

    def test_institutions_carry_both_languages(self):
        intact = self.inst["27906"]
        self.assertEqual(intact["name"], {"en": "Intact Insurance Company", "fr": "Intact Compagnie d'assurance"})
        self.assertIsNone(intact["inactive"])
        self.assertFalse(intact["aggregate"])

    def test_filed_mct_ratios_reproduce(self):
        # Intact: 5,076,308 / 2,647,415.49 = 191.75 % exactly. Wausau files 7,063 over 228.50
        # → 3,091.03 against a filed 3,090.97, which the inputs' precision allows.
        self.assertEqual(self.tallies["mct_ratio"], {"filed": 2, "exact": 1, "within_rounding": 1, "mismatch": 0, "incomplete": 0})

    def test_a_branch_is_tested_on_line_25(self):
        # Europ Assistance, Q1 2024, as filed: line 10 is 2,742, line 25 28,354, line 130 1.11.
        # Its ratio (2,562,031 %) is line 25's, within what a 1.11 minimum's rounding allows.
        texts = {"220818": {"P100001001": "2742.00", "P100002501": "28354.00",
                            "P100013001": "1.11", "P100014001": "2562031.00"}}
        _, tally = ox.check_mct(texts, self.labels["PC4"])
        self.assertEqual(tally["within_rounding"], 1)

    def test_a_ratio_filed_to_a_whole_percent(self):
        # N.V. Hagelunie, Q4 2023: "5020.00" filed (a whole percent), 5,019.92 % recomputed.
        self.assertEqual(ox.decimals("5020.00"), 0)
        self.assertGreaterEqual(ox.rounding_band(1.0, 2, 1.0, 2, ratio_dp=0), 0.5)

    def test_a_ratio_beyond_rounding_is_a_finding(self):
        texts = {"x": {"P100001001": "1000.00", "P100013001": "500.00", "P100014001": "210.00"}}
        findings, tally = ox.check_mct(texts, self.labels["PC4"])
        self.assertEqual(tally["mismatch"], 1)
        self.assertEqual(findings[0]["recomputed"], 200.0)

    def test_a_branch_balances_on_its_own_total_line(self):
        # AXIS (a branch) files both 799 (705,384) and 999 (1,057,909); 999 is its total, and it
        # is $3k off total assets as filed. A finding, never a correction.
        self.assertEqual(self.tallies["balance_sheet"]["unbalanced"], 1)
        f = next(f for f in self.findings if f["check"] == "balance")
        self.assertEqual((f["total_assets"], f["total_liabilities_and_equity"]), (1057912.0, 1057909.0))
        self.assertEqual(self.values["PC1"]["28117"]["P20108901"], 1057912.0)

    def test_a_label_two_versions_of_the_form_disagree_on_is_one_finding(self):
        rows = ox.read_rows(pages("PC4"), "2026Q2", "PC4")
        ratio = [r for r in rows if r["address"] == "P100014001"]
        ratio[1]["label_en"] = "Ratio, restated form"
        _, labels, _, findings, _ = ox.build({"PC4": rows})
        conflicts = [f for f in findings if f["check"] == "label"]
        self.assertEqual(len(conflicts), 1)
        self.assertEqual([v["rows"] for v in conflicts[0]["variants"]], [1, 1])
        self.assertEqual(labels["PC4"]["P100014001"]["en"], "Ratio (Line 10 or line 25 as a % of line 130)")

    def test_aggregate_rows_are_marked(self):
        self.assertTrue(ox.is_aggregate({"name_en": "Total Canadian Property & Casualty"}))
        self.assertFalse(ox.is_aggregate({"name_en": "Intact Insurance Company"}))


class FakeApi(ox.Api):
    """Serves the sample's PC4 rows two to a page, as the datastore would."""

    def __init__(self, cache, **kw):
        super().__init__(cache, log=lambda *_: None, **kw)
        self.calls = 0

    def _get(self, action, params):
        self.calls += 1
        recs = SAMPLE["records"]["PC4"]
        off, lim = int(params["offset"]), min(int(params["limit"]), 2)
        return {"total": len(recs), "fields": [{"id": f} for f in SAMPLE["fields"]], "records": recs[off:off + lim]}


class Paging(unittest.TestCase):
    def test_reads_every_page_then_the_cache(self):
        with tempfile.TemporaryDirectory() as d:
            ox.PAGE, saved = 2, ox.PAGE
            try:
                api = FakeApi(Path(d))
                got = api.all_pages("r", {"Fiscal Quarter": "Q2 - 2026"}, Path(d) / "c")
                self.assertEqual(sum(len(p["records"]) for p in got), 6)
                self.assertEqual(api.calls, 3)
                again = FakeApi(Path(d), offline=True)
                again.all_pages("r", {"Fiscal Quarter": "Q2 - 2026"}, Path(d) / "c")
                self.assertEqual(again.calls, 0)
            finally:
                ox.PAGE = saved

    def test_offline_refuses_what_is_not_cached(self):
        with tempfile.TemporaryDirectory() as d:
            with self.assertRaises(FileNotFoundError):
                FakeApi(Path(d), offline=True).page("r", {}, 0, Path(d) / "none.json")


class Summary(unittest.TestCase):
    """The PC4 page 10.00 file the Actuarial Tools read (export-summary)."""

    def test_addresses_split_into_page_line_and_column(self):
        self.assertEqual(ox.address_parts("P100014001"), ("10.00", "140", "01"))
        self.assertEqual(ox.address_parts("P602017510"), ("60.20", "175", "10"))
        with self.assertRaises(ValueError):
            ox.address_parts("100014001")

    def test_keeps_page_10_only_and_leaves_out_the_total_rows(self):
        rows = ox.read_rows(pages("PC4"), "2026Q2", "PC4")
        institutions, dictionary, values, _, _ = ox.build({"PC4": rows})
        source = {"resource_last_modified": None, "read_at": "x", "content_sha256": ox.content_hash(rows)}
        s = ox.build_summary({"2026Q2": (institutions, dictionary["PC4"], values["PC4"], source)})
        self.assertTrue(all(line["address"].startswith("P1000") for line in s["lines"]))
        self.assertTrue(all(not institutions[i]["aggregate"] for i in s["institutions"]))
        ratio = next(k for k, line in enumerate(s["lines"]) if line["address"] == ox.MCT_RATIO)
        for inst, row in s["periods"][0]["values"].items():
            self.assertEqual(len(row), len(s["lines"]))
            self.assertEqual(row[ratio], ox.number(values["PC4"][inst][ox.MCT_RATIO]))

    def test_a_line_relabelled_between_quarters_stops_the_export(self):
        labels = {ox.MCT_RATIO: {"en": "Ratio", "fr": "Ratio"}}
        inst = {"1": {"aggregate": False, "name": {"en": "A", "fr": "A"}, "group": {"en": "g", "fr": "g"}}}
        src = {"resource_last_modified": None, "read_at": "x", "content_sha256": "sha256:0"}
        with self.assertRaises(RuntimeError):
            ox.build_summary({
                "2026Q1": (inst, labels, {"1": {ox.MCT_RATIO: 150.0}}, src),
                "2026Q2": (inst, {ox.MCT_RATIO: {"en": "Other", "fr": "Autre"}}, {"1": {ox.MCT_RATIO: 151.0}}, src),
            })


class CommittedSummary(unittest.TestCase):
    """The committed file against the committed manifests: same PC4 content, and its own hashes hold."""

    def setUp(self):
        if not ox.SUMMARY_OUT.exists():
            self.skipTest("no summary file")
        self.summary = json.loads(ox.SUMMARY_OUT.read_text())

    def test_every_quarter_is_the_pc4_its_manifest_hashed(self):
        for p in self.summary["periods"]:
            manifest = ox.OUT / "pc" / p["period"] / "manifest.json"
            self.assertTrue(manifest.exists(), p["period"])
            recorded = json.loads(manifest.read_text())["returns"]["PC4"]["content_sha256"]
            self.assertEqual(p["pc4_sha256"], recorded, p["period"])

    def test_each_quarter_hashes_to_what_it_records(self):
        for p in self.summary["periods"]:
            rows = {inst: {"_cells": cells} for inst, cells in p["values"].items()}
            self.assertEqual(ox.summary_hash(p["period"], rows), p["sha256"], p["period"])

    def test_every_filed_ratio_reproduces_from_its_own_lines(self):
        at = {line["address"]: k for k, line in enumerate(self.summary["lines"])}
        n = 0
        for p in self.summary["periods"]:
            for inst, row in p["values"].items():
                ratio = row[at[ox.MCT_RATIO]]
                if ratio is None:
                    continue
                num = row[at["P100002501"]] or row[at["P100001001"]]
                den = row[at[ox.MCT_DENOMINATOR]]
                # Held to what the filed precision allows, as the extract's own check is.
                band = ox.rounding_band(num, ox.decimals(str(num)), den, ox.decimals(str(den)), ox.decimals(str(ratio)))
                self.assertLessEqual(abs(100 * num / den - ratio), band + 0.005, f"{p['period']} {inst}")
                n += 1
        self.assertGreater(n, 1900)


class Pages(unittest.TestCase):
    """Every other page of PC1 and PC4, one file each (export-pages)."""

    INST = {"1": {"aggregate": False, "name": {"en": "A", "fr": "A"}, "group": {"en": "g", "fr": "g"}},
            "9": {"aggregate": True, "name": {"en": "Total", "fr": "Total"}, "group": {"en": "g", "fr": "g"}}}
    SRC = {"resource_last_modified": None, "read_at": "x", "content_sha256": "sha256:0"}

    def test_a_two_digit_line_splits_too(self):
        self.assertEqual(ox.address_parts("P20108901"), ("20.10", "89", "01"))
        self.assertEqual(ox.address_parts("P201199901"), ("20.11", "999", "01"))

    def test_one_file_a_page_without_the_summary_or_the_total_rows(self):
        labels = {"P20100101": {"en": "Cash", "fr": "Encaisse"}, "P20110101": {"en": "Provisions", "fr": "Provisions"}}
        values = {"1": {"P20100101": 5.0, "P20110101": 7.5}, "9": {"P20100101": 99.0}}
        pc4 = ({**self.INST}, {ox.MCT_RATIO: {"en": "Ratio", "fr": "Ratio"}, "P200000101": {"en": "Shares", "fr": "Actions"}},
               {"1": {ox.MCT_RATIO: 150.0, "P200000101": 3.0}}, self.SRC)
        pages = ox.build_pages({"2026Q2": {"PC1": (self.INST, labels, values, self.SRC), "PC4": pc4}})
        self.assertEqual(sorted(pages), ["P2000", "P2010", "P2011"])
        self.assertEqual(pages["P2010"]["return"], "PC1")
        self.assertEqual(pages["P2010"]["periods"][0]["values"], {"1": {"0": 5}})
        self.assertEqual(pages["P2011"]["periods"][0]["values"], {"1": {"0": 7.5}})
        self.assertEqual([p["key"] for p in ox.pages_index(pages)["pages"]], ["P2010", "P2011", "P2000"])

    def test_a_reworded_line_keeps_each_wording_with_its_last_quarter(self):
        old = {"P20100103": {"en": "Cash, Prior Period Restated", "fr": "x"}}
        new = {"P20100103": {"en": "Cash, Prior Period", "fr": "y"}}
        values = {"1": {"P20100103": 1.0}}
        pages = ox.build_pages({
            "2024Q2": {"PC1": (self.INST, old, values, self.SRC)},
            "2024Q3": {"PC1": (self.INST, old, values, self.SRC)},
            "2024Q4": {"PC1": (self.INST, new, values, self.SRC)},
        })
        line = pages["P2010"]["lines"][0]
        self.assertEqual(line["en"], "Cash, Prior Period")
        self.assertEqual(line["earlier"], [{"until": "2024Q3", "en": "Cash, Prior Period Restated", "fr": "x"}])

    def test_a_page_filed_at_year_end_has_no_slice_for_the_other_quarters(self):
        labels = {"P20100101": {"en": "Cash", "fr": "c"}, "P201401001": {"en": "Opening", "fr": "o"}}
        pages = ox.build_pages({
            "2024Q3": {"PC1": (self.INST, {"P20100101": labels["P20100101"]}, {"1": {"P20100101": 1.0}}, self.SRC)},
            "2024Q4": {"PC1": (self.INST, labels, {"1": {"P20100101": 1.0, "P201401001": 2.0}}, self.SRC)},
        })
        self.assertEqual([p["period"] for p in pages["P2014"]["periods"]], ["2024Q4"])

    def test_one_page_number_in_two_returns_stops_the_export(self):
        label = {"P20100101": {"en": "Cash", "fr": "c"}}
        with self.assertRaises(RuntimeError):
            ox.build_pages({"2026Q2": {"PC1": (self.INST, label, {}, self.SRC), "PC4": (self.INST, label, {}, self.SRC)}})


class CommittedPages(unittest.TestCase):
    """The committed page files against the committed manifests, the index and their own hashes."""

    def setUp(self):
        if not ox.PAGES_INDEX.exists():
            self.skipTest("no page files")
        self.index = json.loads(ox.PAGES_INDEX.read_text())
        read = lambda key: json.loads((ox.PAGES_DIR / f"osfi-pc-{key}.json").read_text())
        self.grids = [p for p in self.index["pages"] if "columns" in p]
        self.pages = {p["key"]: read(p["key"]) for p in self.index["pages"] if "columns" not in p}
        # A provincial page is one file a column.
        self.columns = {ox.grid_file_key(p["key"], c["column"]): read(ox.grid_file_key(p["key"], c["column"]))
                        for p in self.grids for c in p["columns"]}

    def test_the_index_lists_exactly_the_files(self):
        self.assertEqual(sorted(f.name for f in ox.PAGES_DIR.glob("*.json")),
                         sorted(f"osfi-pc-{k}.json" for k in [*self.pages, *self.columns]))
        for entry in self.index["pages"]:
            if "columns" in entry:
                continue
            page = self.pages[entry["key"]]
            self.assertEqual(entry["lines"], len(page["lines"]))
            self.assertEqual(entry["periods"], [p["period"] for p in page["periods"]])
            self.assertNotEqual(entry["key"], self.index["summary"])

    def test_every_quarter_is_the_return_its_manifest_hashed(self):
        for key, page in self.pages.items():
            for p in page["periods"]:
                recorded = json.loads((ox.OUT / "pc" / p["period"] / "manifest.json").read_text())["returns"]
                self.assertEqual(p["return_sha256"], recorded[page["return"]]["content_sha256"], f"{key} {p['period']}")

    def test_each_slice_hashes_to_what_it_records_and_holds_no_total_row(self):
        for key, page in self.pages.items():
            self.assertFalse([i for i in page["institutions"].values() if i["en"].startswith("Total ")], key)
            for p in page["periods"]:
                rows = {inst: {page["lines"][int(k)]["address"]: v for k, v in cells.items()} for inst, cells in p["values"].items()}
                self.assertEqual(ox.page_hash(p["period"], rows), p["sha256"], f"{key} {p['period']}")

    def test_total_assets_equal_liabilities_and_equity_where_the_snapshot_found_them_balanced(self):
        """The two pages agree with each other: read apart, they still make the balance sheet the checks saw."""
        assets, liabilities = self.pages["P2010"], self.pages["P2011"]
        a = next(k for k, line in enumerate(assets["lines"]) if line["address"] == ox.TOTAL_ASSETS)
        at = {line["address"]: k for k, line in enumerate(liabilities["lines"])}
        n = 0
        for pa in assets["periods"]:
            pl = next(p for p in liabilities["periods"] if p["period"] == pa["period"])
            tallies = json.loads((ox.OUT / "pc" / pa["period"] / "manifest.json").read_text())["checks"]["balance_sheet"]
            balanced = 0
            for inst, cells in pa["values"].items():
                total = cells.get(str(a))
                other = pl["values"].get(inst, {})
                sides = [other.get(str(at[x])) for x in ox.TOTAL_LIABILITIES_AND_EQUITY if x in at]
                if total is not None and any(s is not None and abs(s - total) <= ox.BALANCE_TOLERANCE for s in sides):
                    balanced += 1
            self.assertEqual(balanced, tallies["balanced"], pa["period"])
            n += balanced
        self.assertGreater(n, 1500)


class GridPages(unittest.TestCase):
    """PC2's provincial pages: asked for by address, split by column, named in OSFI's words."""

    LABELS = {
        "P93300306": {"en": "PC2: Property, - Personal, Ontario", "fr": "PC2:  Biens, - personnels, Ontario"},
        "P93301406": {"en": "PC2: Automobile: Subtotal - Private Passenger, Ontario", "fr": "PC2:  Automobile : Total partiel, Ontario"},
        "P93300319": {"en": "PC2: Property, - Personal, Total", "fr": "PC2:  Biens, - personnels, Total"},
        # OSFI left the comma out of one label; the column's name is still its ending.
        "P93301419": {"en": "PC2: Automobile: Subtotal - Private Passenger Total", "fr": "PC2:  Automobile : Total partiel, Total"},
    }
    INST = {"1": {"name": {"en": "A", "fr": "A"}, "group": {"en": "Canadian", "fr": "Canadiennes"}, "aggregate": False},
            "9": {"name": {"en": "Total Canadian", "fr": "Total"}, "group": {"en": "Canadian", "fr": "Canadiennes"}, "aggregate": True}}
    SRC = {"resource_last_modified": "2026-11-23", "read_at": "2026-12-28T00:00:00+00:00", "content_sha256": "sha256:page"}

    def test_a_page_is_asked_for_by_every_address_its_numbering_allows(self):
        grid = ox.grid_addresses("P9330")
        self.assertEqual(len(grid), len(set(grid)))
        for address in ("P93300301", "P93307919", "P933010020"):
            self.assertIn(address, grid)
        self.assertTrue(all(a.startswith("P9330") and ox.address_parts(a)[0] == "93.30" for a in grid))
        self.assertEqual(ox.grid_key("67.40"), "P6740")
        with self.assertRaises(ValueError):
            ox.grid_key("20.10")

    def test_a_label_splits_into_its_class_and_its_column(self):
        columns, classes = ox.split_labels(self.LABELS)
        self.assertEqual(columns, {"06": {"en": "Ontario", "fr": "Ontario"}, "19": {"en": "Total", "fr": "Total"}})
        self.assertEqual(classes["P93301406"], {"en": "Automobile: Subtotal - Private Passenger", "fr": "Automobile : Total partiel"})
        self.assertEqual(classes["P93301419"]["en"], classes["P93301406"]["en"])
        self.assertEqual(classes["P93300319"]["en"], "Property, - Personal")

    def test_a_shared_ending_that_starts_mid_word_keeps_whole_words(self):
        labels = {"P93300306": {"en": "PC2: Home Warranty, Ontario", "fr": "PC2: Garantie, Ontario"},
                  "P93300406": {"en": "PC2: Liability, Ontario", "fr": "PC2: Responsabilité, Ontario"}}
        columns, classes = ox.split_labels(labels)
        self.assertEqual(columns["06"]["en"], "Ontario")
        self.assertEqual(classes["P93300306"]["en"], "Home Warranty")

    def test_a_column_with_one_line_stops_the_export(self):
        with self.assertRaises(RuntimeError):
            ox.split_labels({"P93300306": self.LABELS["P93300306"]})

    def test_a_whole_read_records_each_pages_hash_as_a_read_by_address_would(self):
        row = lambda address, value: {"id": "1", "address": address, "value_text": value, "label_en": "l", "label_fr": "l",
                                      "name_en": "A", "inactive": "9999-12-31"}
        rows = [row("P93300306", "5.00"), row("P674001001", "7.00"), row("P400801005", "1.00")]
        slices = ox.grid_slices(rows)
        self.assertEqual(set(slices), {"93.30", "67.40"})
        self.assertEqual(slices["93.30"], {"rows": 1, "content_sha256": ox.content_hash(rows[:1])})

    def test_a_page_becomes_one_file_a_column(self):
        values = {"1": {"P93300306": 5.0, "P93301406": 7.0, "P93300319": 5.0, "P93301419": 7.5}, "9": {"P93300319": 99.0}}
        files, entries = ox.build_grid_pages({"2026Q3": {"P9330": (self.INST, self.LABELS, values, self.SRC)}})
        self.assertEqual(sorted(files), ["P933006", "P933019"])
        ontario = files["P933006"]
        self.assertEqual((ontario["page_key"], ontario["column"], ontario["column_label"]["en"]), ("P9330", "06", "Ontario"))
        self.assertEqual([l["address"] for l in ontario["lines"]], ["P93300306", "P93301406"])
        self.assertEqual(ontario["lines"][1]["class"]["en"], "Automobile: Subtotal - Private Passenger")
        period = ontario["periods"][0]
        self.assertEqual(period["values"], {"1": {"0": 5, "1": 7}})  # the total row is left out
        self.assertEqual(period["page_sha256"], "sha256:page")
        self.assertEqual(period["sha256"], ox.page_hash("2026Q3", {"1": {"P93300306": 5, "P93301406": 7}}))
        (entry,) = entries
        self.assertEqual((entry["key"], entry["lines"], entry["periods"], entry["title"]),
                         ("P9330", 2, ["2026Q3"], "Provincial and territorial exhibit of premiums written"))
        self.assertEqual([c["column"] for c in entry["columns"]], ["19", "06"])  # Total first

    def test_a_pages_total_is_matched_to_a_pc1_line_only_when_nearly_every_insurer_agrees(self):
        labels = {"P202211001": {"en": "PC1: Insurance service expenses, Current Period", "fr": "fr"}}
        total = {str(i): 100.0 + i for i in range(20)}
        statements = {i: {"P202211001": v, "P202209901": v * 2} for i, v in total.items()}
        statements["0"]["P202211001"] = 5.0
        found = ox.matching_line(total, statements, labels)
        self.assertEqual((found["address"], found["insurers"], found["of"]), ("P202211001", 19, 20))
        statements["1"]["P202211001"] = 5.0
        self.assertIsNone(ox.matching_line(total, statements, labels))


class CommittedGridPages(unittest.TestCase):
    """The committed provincial files against the manifests and their own hashes."""

    def setUp(self):
        if not ox.PAGES_INDEX.exists():
            self.skipTest("no page files")
        self.index = json.loads(ox.PAGES_INDEX.read_text())
        self.grids = [p for p in self.index["pages"] if "columns" in p]
        if not self.grids:
            self.skipTest("no provincial pages")
        self.files = {(p["key"], c["column"]): json.loads((ox.PAGES_DIR / f"osfi-pc-{ox.grid_file_key(p['key'], c['column'])}.json").read_text())
                      for p in self.grids for c in p["columns"]}

    def test_every_quarter_is_the_page_its_manifest_hashed(self):
        for (key, column), f in self.files.items():
            for p in f["periods"]:
                recorded = json.loads((ox.OUT / "pc" / p["period"] / "manifest.json").read_text())["returns"]["PC2"]["by_page"]
                self.assertEqual(p["page_sha256"], recorded[f["page"]]["content_sha256"], f"{key} {column} {p['period']}")

    def test_the_columns_of_a_page_hold_every_row_its_manifest_counted(self):
        """Split by column, nothing is lost: a quarter's cells and OSFI's total rows add up to the rows read."""
        for entry in self.grids:
            for period in entry["periods"]:
                cells = sum(len(row) for (key, _), f in self.files.items() if key == entry["key"]
                            for p in f["periods"] if p["period"] == period for row in p["values"].values())
                recorded = json.loads((ox.OUT / "pc" / period / "manifest.json").read_text())["returns"]["PC2"]["by_page"][entry["page"]]
                self.assertLessEqual(cells, recorded["rows"])
                self.assertGreater(cells, 0.9 * recorded["rows"], f"{entry['key']} {period}")

    def test_each_slice_hashes_to_what_it_records_and_every_line_is_in_its_column(self):
        for (key, column), f in self.files.items():
            self.assertFalse([i for i in f["institutions"].values() if i["en"].startswith("Total ")], key)
            for line in f["lines"]:
                self.assertEqual((line["address"][:5], line["column"]), (key, column))
                self.assertTrue(line["en"].endswith(f["column_label"]["en"]), line["address"])
                self.assertTrue(line["class"]["en"])
            for p in f["periods"]:
                rows = {inst: {f["lines"][int(k)]["address"]: v for k, v in cells.items()} for inst, cells in p["values"].items()}
                self.assertEqual(ox.page_hash(p["period"], rows), p["sha256"], f"{key} {column} {p['period']}")

    def test_the_index_names_each_page_and_its_total_column_first(self):
        self.assertEqual(self.index["titles_source"], ox.GRID_TITLES_SOURCE)
        for entry in self.grids:
            total = self.files[(entry["key"], ox.GRID_TOTAL_COLUMN)]
            self.assertEqual(entry["columns"][0]["column"], ox.GRID_TOTAL_COLUMN)
            self.assertEqual(entry["title"], ox.GRID_PAGES[entry["key"]]["title"])
            self.assertEqual((entry["lines"], entry["periods"]), (len(total["lines"]), [p["period"] for p in total["periods"]]))


if __name__ == "__main__":
    unittest.main()
