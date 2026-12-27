---
id: "f3ila-an-001"
exam: "Exam F3ILA"
topic: "Data Issues"
learning_objective: "ERM concept, framework, and process"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Data+Issues
  - Concepts/Morbidity
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:8a0da860abfcd7ba5318e51284dfccb67f6e98d5a1c6301933e3d447b746a3b7
  sources:
    - "CIA, Use of Models (January 2017), sections 2.1, 4.1, sha256:45c5af8ea1cbe24ccff430365d8aa14be1b6d5be22be10744566267af0b5abb9 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35195&fid=14694"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/f3ila-an-001.md
---

A life insurer is setting the morbidity assumption for its economic capital model from its own group disability claims. All amounts are numbers of new claims.

| Year | Expected | Actual, as recorded |
| :--- | ---: | ---: |
| 2021 | 400 | 380 |
| 2022 | 420 | 411 |
| 2023 | 440 | 455 |
| 2024 | 450 | 333 |

The claims team adds three facts:

1. Since a new system was installed at the start of 2023, the count includes claims that were later denied: 45 in 2023 and 30 in 2024. Expected claims are approved claims only.
2. The data was extracted on December 31, 2024. Past experience shows that 78% of a year's approved claims are recorded by the end of that year.
3. The expected claims come from a table that is applied to the lives insured on January 1 each year.

## Part a (3 points)

Identify a data issue in each of the three facts, and state which way it could bias the ratio of actual to expected claims.

### Explanation

- **Fact 1: a changed definition.** Counts from 2023 include denied claims, so the ratio is too **high** in 2023 and 2024 compared with the earlier years and with the expected claims.
- **Fact 2: incomplete data.** Claims from late 2024 have not all been recorded, so the 2024 ratio is too **low**.
- **Fact 3: exposure that doesn't match the claims.** Lives who join or leave during the year are missed. The ratio is too high if the groups are growing and too low if they are shrinking.

## Part b (3 points)

Correct the counts for facts 1 and 2. Calculate the ratio of actual to expected claims for each year and for the four years together.

### Explanation

| Year | Corrected count | Ratio |
| :--- | ---: | ---: |
| 2021 | 380 | 95.0% |
| 2022 | 411 | 97.9% |
| 2023 | ${}455 - 45 = 410$ | 93.2% |
| 2024 | ${}(333 - 30)/0.78 = 388.5$ | 86.3% |
| **Total** | **1,589.5** | **93.0%** |

The total is ${}1{,}589.5/1{,}710 = 93.0\%$.

## Part c (2 points)

With the counts as recorded, the ratio for the four years together is 92.3%, close to your answer in part b. Explain why the corrections still matter to the model.

### Explanation

- The two errors happen to offset in the total. They don't offset by year: the recorded ratios are 103.4% for 2023 and 74.0% for 2024, against 93.2% and 86.3% after correction.
- The recorded figures suggest that claims swing far more from year to year than they do, so the model's **volatility** would be too high.
- A **trend** fitted to the recorded ratios would also be wrong, because the drop in 2024 is mostly late recording. A favourable trend would lower the capital that the model asks for.

Source: figures calculated from the table. For comparison of data with a model's requirements: CIA, *Use of Models* educational note (January 2017), sections 2.1 and 4.1.
