---
id: "cas5-practice-7"
exam: "Exam 5"
topic: "Case Outstanding Development Method"
learning_objective: "Estimating Claim Liabilities (Reserving)"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/Case+Outstanding+Development+Method
  - Concepts/Chain+Ladder+Method
points: 2.25
verification:
  status: disputed
  confidence: null
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:c8880cbbb633d721eaf2bde8e6b83032d87a5547e46e00c8af71beb42037af1f
  sources:
    - "CAS Exam 5 sample items and solutions (September 2025), sheets Item 7, Answer Item 7, Item 8 and Answer Item 8, sha256:969057c808ad614cef7d6f1efa97f8949cdc7b1cd027daa008cd2eb981b634da — https://www.casact.org/sites/default/files/2025-09/Exam_5_Prep_Booklet_2025.xlsx"
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques (3rd version, July 2010), Ch. 12, pp. 265-269, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-5/cas5-practice-7.md
---

Given the following:

**Cumulative Reported Claims as of (months)**

| Accident Year | 12 | 24 | 36 | 48 |
|---|---|---|---|---|
| 2020 | 28,199 | 36,043 | 39,165 | 39,892 |
| 2021 | 28,703 | 37,310 | 40,498 |  |
| 2022 | 29,439 | 37,097 |  |  |
| 2023 | 29,665 |  |  |  |

**Cumulative Paid Claims as of (months)**

| Accident Year | 12 | 24 | 36 | 48 |
|---|---|---|---|---|
| 2020 | 9,524 | 21,850 | 30,082 | 34,442 |
| 2021 | 9,869 | 22,620 | 30,949 |  |
| 2022 | 10,198 | 22,858 |  |  |
| 2023 | 10,032 |  |  |  |

## Part a (1.75 points)

Estimate the cumulative reported claims for accident year 2023 at 24 months of development using the incremental paid to previous case outstanding technique.

### Explanation

**Solution 1:**

**Case Outstanding**

| Accident Year | 12 | 24 |
|---|---|---|
| 2020 | 18,675 | 14,193 |
| 2021 | 18,834 | 14,691 |
| 2022 | 19,241 | 14,238 |
| 2023 | 19,633 |  |

| Accident Year | 12-24 |
|---|---|
| 2020 | 0.76 |
| 2021 | 0.78 |
| 2022 | 0.74 |
| Selected | 0.76 |

**Incremental Paid Loss**

| Accident Year | 12 | 24 |
|---|---|---|
| 2020 | 9,524 | 12,326 |
| 2021 | 9,869 | 12,751 |
| 2022 | 10,198 | 12,661 |
| 2023 | 10,032 |  |

**Incremental Paid to Case Oustanding**

| Accident Year | 24 |
|---|---|
| 2020 | 0.660 |
| 2021 | 0.677 |
| 2022 | 0.658 |
| Selected | 0.665 |

**Case Outstanding**

|  | 24 |
|---|---|
| AY 2023 | 14,921 |

**Incremental Paid**

|  | 24 |
|---|---|
| AY 2023 | 13,056 |

**Cumulative Reported**

|  | 24 |
|---|---|
| AY 2023 | 38,009 |

**Solution 2:**

**Reported Claims Age to Age Factors**

| Accident Year | 12-24 | 24-36 | 36-48 |
|---|---|---|---|
| 2020 | 1.278 | 1.087 | 1.019 |
| 2021 | 1.300 | 1.085 |  |
| 2022 | 1.260 |  |  |
| straight avg. | 1.279 | 1.086 | 1.019 |
| cumulative | 1.415 | 1.106 | 1.019 |

**Paid Claims Age to Age Factors**

| Accident Year | 12-24 | 24-36 | 36-48 |
|---|---|---|---|
| 2020 | 2.294 | 1.377 | 1.145 |
| 2021 | 2.292 | 1.368 |  |
| 2022 | 2.242 |  |  |
| straight avg. | 2.276 | 1.372 | 1.145 |
| cumulative | 3.576 | 1.571 | 1.145 |

**Case Outstanding**

| Accident Year | 12 | 24 | 36 | 48 |
|---|---|---|---|---|
| 2020 | 18,675 | 14,193 | 9,084 | 5,450 |
| 2021 | 18,834 | 14,691 | 9,549 |  |
| 2022 | 19,241 | 14,238 |  |  |
| 2023 | 19,633 |  |  |  |

Case Outstanding Development Factor for AY2023 1.69

Unpaid Amount for AY2023 33,124

AY2023 Ultimate Loss 43,156

Use AvE formula to get expected reported in next period 9,077

Cumulative reported at 24 months 38,743

## Part b (0.5 points)

Describe a situation where the incremental paid to previous case outstanding technique is not applicable.

### Explanation

In cases where there are many late reported claims, the technique may not be appropriate because a key assumption is that IBNR is related to claims already reported.

When the IBNR is not closely related to case reserves. Since the estimate of IBNR is derived upon the case reserve amounts, if this relationship is not appropriate the method will NOT produce a reasonable estimate.

Both responses are acceptable.

### Examiner Report

Reference: Estimating Unpaid Claims Using Basic Techniques, 3rd edition (July 2010) Friedland, J.F./Casualty Actuarial Society
