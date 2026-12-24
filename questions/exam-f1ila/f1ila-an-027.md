---
id: "f1ila-an-027"
exam: "Exam F1ILA"
topic: "Range of Indications"
learning_objective: "Principles of valuation – advanced topics"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Range+of+Indications
  - Concepts/Scenario+Analysis
  - Concepts/Best-Estimate+Reserve
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:5ebb0393b40a99d88af502bf6e186180f237b72edf7b9f02b9ebf43647c882ee
  sources:
    - "CIA, Standards of Practice (April 1, 2026), subsections 1120 and 1620, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
    - "IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, paragraphs 33, 37 and 119 — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-027.md
---

An actuary has valued a block of level term insurance. The present value of the future cash flows under different assumptions is, in \$ millions:

| Assumptions | Value |
| :--- | ---: |
| Best estimate | 120.0 |
| Mortality 5% higher | 127.5 |
| Mortality 5% lower | 112.7 |
| Lapses 10% higher | 117.0 |
| Lapses 10% lower | 123.4 |
| Severe pandemic: mortality 60% higher for one year, with fewer lapses | 139.0 |

The actuary judges that the company's experience supports any mortality assumption within 5% of the best estimate, and any lapse assumption within 10% of it.

## Part a (2 points)

State a range of reasonable estimates, changing one assumption at a time. Explain which row doesn't belong in it.

### Explanation

**Sample answer**

The range is \$112.7 million to \$127.5 million. Its ends come from mortality, which matters more than lapses here. Each value in it is an estimate of the mean on assumptions that the data support.

The pandemic row doesn't belong. It shows what the block could cost if a particular severe event happened. That is one possible outcome and not another estimate of the mean.

## Part b (4 points)

Compare three ways of producing a range for this block: alternative sets of assumptions, scenario tests, and a stochastic model. Give one use, one advantage and one disadvantage of each.

### Explanation

**Sample answer**

| Approach | Use | Advantage | Disadvantage |
| :--- | :--- | :--- | :--- |
| Alternative assumptions | Shows how far the best estimate depends on judgment | Easy to run and to explain, and each value ties to a choice | Gives no probability for the range, and moving one assumption at a time misses how they act together |
| Scenario tests | Shows the effect of a described event on the block and the company | Risk factors move together, so management can discuss what it would do | The choice of events is a matter of judgment and has no stated probability |
| Stochastic model | Gives a distribution, percentiles and tail measures for capital and the risk adjustment | Puts a probability on each outcome | Needs assumed distributions and correlations, takes more work, and can look more precise than its inputs allow |

## Part c (3 points)

After hearing the range, a director says: "So the block can't cost more than \$127.5 million." Write a reply for the board, and say what else the actuary should tell it.

### Explanation

A full answer corrects the reading of the range, names the sources of uncertainty outside it, and says what the figure in the accounts is based on.

**Sample answer**

"It could cost more. The range shows where the average cost could reasonably lie, given what we know about our policyholders. The actual cost will be higher or lower than any average, because the number of deaths varies from year to year. A severe event could take it further, and our pandemic scenario gives \$139 million."

The board should also know:

- the accounts use the best estimate of \$120 million, with a separate risk adjustment for the uncertainty
- the range moves one assumption at a time, and higher mortality with lower lapses would give a wider one
- the confidence level of the risk adjustment is disclosed in the notes
- what would lead the actuary to change the best estimate, such as another year of mortality above the assumption.

Source: CIA, [*Standards of Practice*](https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005) (April 1, 2026), subsections 1120 and 1620. IFRS 17, paragraphs 33, 37 and 119, as adopted in [Commission Regulation (EU) 2021/2036](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036). The figures and the comparison are the solution's own.
