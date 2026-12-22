"""`fsa_sitting.py`: what it leaves out of a paper, and whose words an answer is."""
import unittest
from pathlib import Path

import fsa_layout as L
import fsa_sitting as S

ROOT = Path(__file__).resolve().parent.parent


def line(md: str, marker: str = "", **kw) -> L.Block:
    given = dict(page=0, x0=144, x1=500, y0=100, y1=112, kind="text", md=md, marker=marker, size=12.0, bold=False, italic=False)
    known = L.Block.__dataclass_fields__
    return L.Block(**{k: v for k, v in {**given, **kw}.items() if k in known})


class Cleaned(unittest.TestCase):
    def test_the_papers_notices_are_no_part_of_a_question(self):
        said = ["**Questions 2 through 5 pertain to the Case Study.**", "Question 5 pertains to the Case Study.",
                "The Excel spreadsheet has additional data and information applicable to this question."]
        self.assertEqual(S.cleaned([line(x) for x in said]), [])
        kept = "You notice the question pertains to the Case Study of ABC."
        self.assertEqual([b.md for b in S.cleaned([line(kept)])], [kept])

    def test_a_roman_list_set_as_a_table_is_a_list(self):
        out = S.cleaned([line("| II. | Supplier risk |\n|---|---|\n| III. | Market risk |", kind="table")])
        self.assertEqual([(b.marker, b.md) for b in out], [("II.", "Supplier risk"), ("III.", "Market risk")])

    def test_the_blanks_under_answer_are_left_out(self):
        body = [line("Explain two.", "(a)"), line("ANSWER:"), line("1:"), line("2:"), line("Assess it.", "(b)")]
        self.assertEqual([b.md for b in S.without_blanks(body)], ["Explain two.", "ANSWER:", "Assess it."])


class Tidied(unittest.TestCase):
    def part(self, answer: str, stem: str = "Calculate the duration of the bond portfolio.") -> dict:
        rec = {"stem": "", "parts": [{"stem": stem, "answer": answer, "commentary": ""}]}
        S.tidied(rec)
        return rec["parts"][0]

    def test_the_questions_words_do_not_open_its_answer(self):
        self.assertEqual(self.part("(b) Calculate the duration of the bond portfolio.\n\n4.2 years")["answer"], "4.2 years")

    def test_what_is_said_of_candidates_is_commentary(self):
        p = self.part("Candidates did poorly on this question.\n\n4.2 years")
        self.assertEqual((p["answer"], p["commentary"]), ("4.2 years", "Candidates did poorly on this question."))

    def test_an_answer_is_never_emptied_of_its_only_words(self):
        self.assertEqual(self.part("Successful candidates said 4.2 years.")["answer"], "Successful candidates said 4.2 years.")


class Bank(unittest.TestCase):
    def test_every_sitting_adds_up_to_its_paper(self):
        import re
        from collections import Counter
        total: Counter = Counter()
        for f in ROOT.glob("questions/exam-*/*.md"):
            m = re.match(r"([a-z]+\d+[a-z]?-202[56](?:nov|mar|jul))-q\d+$", f.stem)
            if m:
                total[m.group(1)] += float(re.search(r"^points: ([\d.]+)", f.read_text(), re.M).group(1))
        self.assertEqual(len(total), 62)
        self.assertEqual({k: v for k, v in total.items() if v != 50}, SHORT)


# a part the SOA threw out, and one with nothing to work from
SHORT = {"ila201i-2026mar": 46, "ret101-2026mar": 45}


if __name__ == "__main__":
    unittest.main()
