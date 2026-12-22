"""The comparison finds each kind of conversion fault when it is put there, and nothing when it isn't.

No PDF is read: the "document" is lines of text, as pdftotext hands them over.
"""
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import fsa_compare as F  # noqa: E402

ASK_A = "Describe three risks the insurer takes on when it guarantees a minimum crediting rate to policyholders."
ASK_B = "Calculate the reserve at the end of the second year using the assumptions given in the table above."
ANS_A = "The insurer bears reinvestment risk when market yields fall below the guaranteed rate for a prolonged period."
ANS_A2 = "Policyholders may also surrender early if competitors offer noticeably better terms on similar contracts."
ANS_B = "The reserve equals the present value of future benefits, 48,250, less the present value of premiums, 31,775."
QUESTION = [f"(a) (2 points) {ASK_A}", f"(b) (3 points) {ASK_B}"]
SOLUTION = ["Learning Objectives:", "(1a) Describe product guarantees.", "Solution:", f"(a) {ASK_A}", ANS_A, ANS_A2,
            f"(b) {ASK_B}", ANS_B]


def page(ask_a=ASK_A, ask_b=ASK_B, ans_a=f"{ANS_A}\n\n{ANS_A2}", ans_b=ANS_B) -> str:
    return (f"---\nid: gh101-ghdp-2022s-q4\npoints: 5\n---\n\n## Part a (2 points)\n\n{ask_a}\n\n### Explanation\n\n{ans_a}\n\n"
            f"## Part b (3 points)\n\n{ask_b}\n\n### Explanation\n\n{ans_b}\n")


class Compare(unittest.TestCase):
    def leads(self, text: str) -> list[dict]:
        root = F.ROOT
        with tempfile.TemporaryDirectory() as d:
            F.ROOT = Path(d)
            try:
                path = Path(d) / "gh101-ghdp-2022s-q4.md"
                path.write_text(text, encoding="utf-8")
                q = F.read_question(path)
            finally:
                F.ROOT = root
        region = lambda lines: [{"exam": "ghdp", "sit": "2022s", "num": 4, "at": 0, "lines": lines}]
        return F.compare(q, region(QUESTION), region(SOLUTION), set(), set())

    def kinds(self, text: str) -> set[str]:
        return {l["kind"] for l in self.leads(text)}

    def test_a_faithful_file_has_nothing_to_look_at(self):
        self.assertEqual(self.leads(page()), [])

    def test_a_dropped_paragraph(self):
        self.assertIn("missing", self.kinds(page(ans_a=ANS_A)))

    def test_a_changed_number(self):
        self.assertIn("number", self.kinds(page(ans_b=ANS_B.replace("48,250", "48,520"))))

    def test_added_words(self):
        self.assertIn("extra", self.kinds(page(ans_b=ANS_B + "\n\nNobody printed these particular words anywhere inside either booklet whatsoever.")))

    def test_answers_under_the_wrong_part(self):
        self.assertIn("part", self.kinds(page(ans_a=ANS_B, ans_b=f"{ANS_A}\n\n{ANS_A2}")))

    def test_an_answer_that_opens_with_the_question(self):
        self.assertIn("repeat", self.kinds(page(ans_b=f"{ASK_B}\n\n{ANS_B}")))

    def test_a_power_is_read_with_its_whole_number(self):
        self.assertIn("8804", F.tokens(F.plain("= 60 + [8,$804^{2}$ + 5]")))


if __name__ == "__main__":
    unittest.main()
