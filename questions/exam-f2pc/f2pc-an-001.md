---
id: "f2pc-an-001"
exam: "Exam F2PC"
topic: "Best-Estimate Reserve"
learning_objective: "Estimating unpaid claims – basic topics"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Best-Estimate+Reserve
  - Concepts/Risk+Adjustment+for+Non-Financial+Risk
points: 4.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ec150454d4e25f3eeefe235a18758951f30e6e27265e37e689d5ada2eda8cd47
  sources:
    - "CIA Standards of Practice (effective April 1, 2026), subsection 1120, paragraph 1630.01, section 2210, PDF pp. 6, 10, 69, 85, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c"
    - "CAS study note, An Introduction to IFRS 17 for P&C Actuaries, section 5.1, PDF pp. 3, 13, https://www.casact.org/sites/default/files/2021-09/6I_IFRS_Study_Note.pdf, sha256:d8104bec2eb382f390ee944aed28ac02da57dc24469628c4826379d0095e127d"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2pc/f2pc-an-001.md
---

An actuary estimates unpaid claims for a liability portfolio. The possible outcomes, without discounting, are:

| Unpaid claims (\$ millions) | 30 | 36 | 42 | 70 |
|---|---|---|---|---|
| Probability | 25% | 45% | 20% | 10% |

## Part a (1.5 points)

Calculate the best estimate of unpaid claims, and compare it with the most likely outcome.

### Explanation

$$0.25(30) + 0.45(36) + 0.20(42) + 0.10(70) = \$39.1 \text{ million}$$

The most likely outcome is \$36 million. The best estimate is \$3.1 million higher, because it includes the possible outcome of \$70 million in proportion to its probability.

## Part b (1.5 points)

Management books \$42 million "to be prudent". State the amount above the best estimate, and explain how the CIA Standards of Practice describe it.

### Explanation

The amount is 42 - 39.1, or \$2.9 million.

The CIA Standards define a best estimate as one without statistical bias. The difference between the result of a calculation and the result on best estimate assumptions is a provision for adverse deviations. An actuary includes one only to the extent required by the terms of the engagement, by law or by practice-specific standards.

Source: CIA Standards of Practice, subsection 1120 and paragraph 1630.01.

## Part c (1.5 points)

Explain how uncertainty in these claims is recognized under IFRS 17, and why the \$42 million would not be the estimate of future cash flows.

### Explanation

IFRS 17 requires an explicit, unbiased and probability-weighted estimate of future cash flows. Before discounting, that is \$39.1 million here. The compensation the insurer requires for bearing uncertainty about the amount and timing of the cash flows from non-financial risk is a separate risk adjustment.

An estimate of \$42 million would put a margin inside the cash flows. With a risk adjustment added, the insurer would count its allowance for uncertainty twice. The CIA Standards also state that the IFRS 17 risk adjustment is not a provision for adverse deviations.

Source: CAS study note on IFRS 17 (Caramagno et al.), section 5; CIA Standards of Practice, section 2210.
