---
id: "f2pc-an-003"
exam: "Exam F2PC"
topic: "Best-Estimate Reserve"
learning_objective: "Estimating unpaid claims – basic topics"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Best-Estimate+Reserve
  - Concepts/Actual+vs+Expected+Analysis
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:8ce32d23449841789daa924a87d5816a84a0215ff420bc15ca94692adc586d0b
  sources:
    - "CIA Standards of Practice (effective April 1, 2026), subsection 1120, PDF p. 6, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c"
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques, Chapter 15, PDF pp. 351-353, https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2pc/f2pc-an-003.md
---

An insurer compares its original estimate of ultimate claims for each accident year with the current estimate. Amounts are in \$ millions.

| Accident year | Original estimate | Current estimate |
|---|---|---|
| 2019 | 50 | 47 |
| 2020 | 52 | 50 |
| 2021 | 55 | 51 |
| 2022 | 58 | 55 |
| 2023 | 60 | 57 |

The actuary described each original estimate as a best estimate.

## Part a (2 points)

Calculate the total difference as a percentage of the original estimates, and discuss whether the estimates look like best estimates.

### Explanation

The differences are 3, 2, 4, 3 and 3, a total of \$15 million. The original estimates total \$275 million, so they were too high by

$$\frac{15}{275} = 5.5\%$$

A best estimate has no statistical bias, so differences in both directions are expected over time. Here all five years have developed favourably by a similar percentage. This suggests a consistent upward bias, though five years are not proof.

## Part b (2 points)

Give two possible causes of this pattern, and state how the actuary could test one of them.

### Explanation

Any two of these are acceptable:

- An assumption contains a margin that was not disclosed, such as a loss ratio chosen above the actuary's own expectation.
- A tail factor or trend was selected on the high side each year.
- A lasting change made claims lower than history implied, such as a legal reform or better claims handling. It affects all five years because each was open when it took effect.

The first two can be tested by recalculating each original estimate with the averages the data showed at the time. The third can be tested by comparing the actual with the expected claims in each calendar year. A change of this kind would appear in one group of calendar years for all accident years.

Source: CIA Standards of Practice, subsection 1120 (definition of best estimate); Friedland, *Estimating Unpaid Claims Using Basic Techniques*, Chapter 15.
