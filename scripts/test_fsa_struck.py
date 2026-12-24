import unittest

import fsa_struck as S


class Struck(unittest.TestCase):
    def test_a_rule_through_a_word_strikes_it_and_an_underline_does_not(self):
        word = (100, 200, 160, 212)
        self.assertTrue(S.is_struck(word, [(90, 300, 206)]))
        self.assertFalse(S.is_struck(word, [(90, 300, 211.5)]))   # an underline
        self.assertFalse(S.is_struck(word, [(150, 300, 206)]))    # a rule that starts past most of it

    def test_the_share_of_each_part(self):
        words = [(w, False) for w in "calculate the incurred but not reported reserve".split()]
        words += [(w, True) for w in "list considerations of the standard of practice".split()]
        body = ("## Part a (4 points)\n\nCalculate the incurred but not reported reserve.\n\n### Explanation\n\nx\n\n"
                "## Part b\n\nList considerations of the standard of practice.\n\nShow your work.\n")
        self.assertEqual(S.shares(body, words), {"a": 0.0, "b": 1.0})


if __name__ == "__main__":
    unittest.main()
