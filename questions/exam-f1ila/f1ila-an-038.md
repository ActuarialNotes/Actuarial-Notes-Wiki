---
id: "f1ila-an-038"
exam: "Exam F1ILA"
topic: "Latent Liability"
learning_objective: "Principles of valuation – advanced topics"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Latent+Liability
  - Concepts/Liability+for+Remaining+Coverage
  - Concepts/Contractual+Service+Margin
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:0994b8da53094750fdc20c8261bd11231f5c9cfc7c1e3c1c120c7597c068e7bd
  sources:
    - "IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, paragraphs 34, 44(c), 47, 48, B96(b) and Appendix A — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-038.md
---

This month a life insurer sold ten-year critical illness contracts to people who once worked in a mineral processing plant. It has just learned that the dust they breathed causes a covered illness many years later. None of them has been diagnosed with it. Each contract pays \$80,000 on diagnosis.

A medical study gives these yearly rates of diagnosis:

| Years since exposure at the start of the year | Diagnoses per 1,000 people a year |
| :--- | ---: |
| Under 15 | 0 |
| 15 to 19 | 2 |
| 20 to 24 | 6 |
| 25 or more | 9 |

The insured workers are:

| Group | Insured workers | Years since exposure today |
| :--- | ---: | ---: |
| A | 1,200 | 6 |
| B | 1,500 | 12 |
| C | 900 | 18 |

Premiums are guaranteed for the ten years. Ignore deaths, lapses, discounting and the small fall in numbers from the diagnoses themselves.

## Part a (3 points)

Calculate the expected number of diagnoses of this illness over the next ten years. Give your answer to one decimal place.

### Answer
90.3

### Explanation

Follow each group through the table for ten years.

| Group | Years at each rate | Diagnoses per 1,000 | Expected number |
| :--- | :--- | ---: | ---: |
| A | 9 years at 0, 1 at 2 | 2 | 2.4 |
| B | 3 years at 0, 5 at 2, 2 at 6 | 22 | 33.0 |
| C | 2 years at 2, 5 at 6, 3 at 9 | 61 | 54.9 |

The total is **90.3** diagnoses. At \$80,000 each, they cost about \$7.22 million.

## Part b (2 points)

A colleague waits two years, sees about the number of diagnoses that the study predicts for those years, and projects the same yearly number for the whole ten years. Calculate the ten-year number that this gives and explain why it is wrong.

### Explanation

**Sample answer**

In the first two years only group C is past 15 years since exposure, at a rate of 2 per 1,000. That is ${}900 \times 0.002 = 1.8$ diagnoses a year. Ten years at that rate give 18, about a fifth of the 90.3 in part (a).

Claims from a latent cause don't come at a level rate. They depend on the time since exposure. Early claims are the first few of a wave, so an average of recent claims, or a development pattern taken from them, understates what is to come. The estimate should start from the number of people exposed and the time since their exposure.

## Part c (3 points)

The contracts are one group under the general measurement model. The estimates made at issue included \$1.44 million for claims from this illness. The insurer now adopts the estimate in part (a). The contractual service margin of the group is \$5.00 million before the change. Explain where the change belongs, and calculate its effect on the margin and on profit, ignoring the risk adjustment.

### Explanation

A full answer names the right liability, compares the change with the margin, and splits it between the two.

**Sample answer**

The insured event is the diagnosis. Nobody has been diagnosed, so these are claims for future service. They belong in the liability for remaining coverage, and nothing is added to the liability for incurred claims.

The estimate rises by ${}7.224 - 1.440 = 5.784$, or \$5.78 million. A change for future service adjusts the contractual service margin first. The margin falls from \$5.00 million to zero. The other \$0.78 million is more than the margin can absorb, so the group is onerous. The insurer recognizes that amount as a loss now and sets up a loss component.

The premiums are guaranteed, so the insurer can't raise them to recover the cost. All ten years are inside the contract boundary.

Source: IFRS 17, paragraphs 34, 44(c), 47, 48 and B96(b), and the definition of the liability for remaining coverage in Appendix A, as adopted in [Commission Regulation (EU) 2021/2036](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036). The rates and the other figures are the solution's own.
