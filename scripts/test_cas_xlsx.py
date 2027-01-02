"""`cas_xlsx.py`: a CAS workbook's cells, read as they stand on the sheet."""
import unittest

import cas_xlsx as K


class Render(unittest.TestCase):
    def test_a_word_beginning_with_o_is_no_bullet(self):
        self.assertEqual(K.text_of("opening LRC"), "opening LRC")
        self.assertEqual(K.text_of("o opening LRC"), "- opening LRC")
        self.assertEqual(K.text_of("• Mean"), "- Mean")

    def test_column_numbers_are_not_negative_figures(self):
        md = K.table_md({1: {1: "Premium", 2: "Loss", 3: "Ratio"}, 2: {1: "- 1", 2: "- 2", 3: "- 3"}, 3: {1: "100", 2: "- 60", 3: "0.6"}})
        self.assertIn("| (1) | (2) | (3) |", md)
        self.assertIn("| 100 | - 60 | 0.6 |", md)

    def test_a_year_heading_a_column_has_no_comma(self):
        md = K.table_md({1: {1: "Group", 2: "2,022", 3: "2,023"}, 2: {1: "A", 2: "2,022", 3: "50%"}})
        self.assertIn("| Group | 2022 | 2023 |", md)
        self.assertIn("| A | 2,022 | 50% |", md)

    def test_the_markers_quarter_points_are_left_out(self):
        cells = {(1, 1): "0.25", (1, 2): "Any two", (2, 2): "Lower tax"}
        self.assertEqual(K.without_marks(cells), {(1, 2): "Any two", (2, 2): "Lower tax"})
        figures = {(1, 1): "0.25", (2, 1): "0.31"}
        self.assertEqual(K.without_marks(figures), figures)


class Body(unittest.TestCase):
    def rec(self) -> dict:
        return {"id": "x-1", "stem": {(1, 1): "A case."}, "parts": [], "points": 1.0, "lead": {(1, 1): "It is 4."}, "answers": [], "note": {}}

    def test_the_ask_of_a_question_with_no_lettered_parts_is_kept(self):
        rec = {"id": "x", "stem": {}, "lead": {}, "note": {}, "points": None, "parts": [], "answers": []}
        tag = {"pieces": {"": {"ask": [{"text": "Calculate the premium."}], "answer": [{"text": "551,823"}]}}}
        body, _ = K.body_of(rec, tag)
        self.assertLess(body.index("Calculate the premium."), body.index("551,823"))

    def test_a_note_stands_after_the_answer_it_is_about(self):
        body, _ = K.body_of(self.rec(), {"notes": {"": "It is 5."}})
        self.assertLess(body.index("It is 4."), body.index("[!warning] Errors in this answer"))

    def test_a_note_or_a_correction_that_lands_nowhere_stops_the_run(self):
        with self.assertRaises(SystemExit):
            K.body_of(self.rec(), {"notes": {"c": "Wrong."}})
        with self.assertRaises(SystemExit):
            K.body_of(self.rec(), {"replace": [["not there", "x"]]})


if __name__ == "__main__":
    unittest.main()
