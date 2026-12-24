---
id: "ret301-retfrc-2024s-q4"
exam: "Exam RET-301"
originally_exam: "Exam RETFRC"
topic: "Actuarial Equivalence"
learning_objective: "Methods"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Actuarial+Equivalence
  - Concepts/Commuted+Value
points: 11
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:05e3a929dea415172981c513656a5bacb65bf7f3492a623680d5ecc6a9448341
  sources:
    - "Exam RET 301 curated past exam questions, pp. 48-50, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf"
    - "Exam RET 301 curated past exam solutions, pp. 79-80, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
    - "Exam RET 301 curated past exam workbook, tabs FRC-Spring24-Q4, FRC-Spring24-Q4Ans, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-301/ret301-retfrc-2024s-q4.md
---

You are given the following information for two members who have terminated from a single-employer defined benefit pension plan registered in Ontario:

**Personal Information:**

| | Member A | Member B |
|---|---|---|
| Date of birth: | January 1, 1974 | January 1, 1989 |
| Date of termination: | January 1, 2024 | January 1, 2024 |
| Pensionable service (years): | 5 | 15 |
| Eligibility service (years): | 6 | 15 |
| Contribution with interest at date of termination: | 25,000 | 100,000 |

| Year | Member A: pensionable service | Member A: salary | Member B: pensionable service | Member B: salary | ITA maximum DB pension limit | YMPE |
|---|---|---|---|---|---|---|
| 2009 | | | 1 | 75,000 | 2,444.44 | 46,300 |
| 2010 | | | 1 | 77,500 | 2,494.44 | 47,200 |
| 2011 | | | 1 | 80,000 | 2,552.22 | 48,300 |
| 2012 | | | 1 | 82,400 | 2,646.67 | 50,100 |
| 2013 | | | 1 | 83,000 | 2,696.67 | 51,100 |
| 2014 | | | 1 | 85,200 | 2,770.00 | 52,500 |
| 2015 | | | 1 | 85,700 | 2,818.89 | 53,600 |
| 2016 | | | 1 | 85,900 | 2,890.00 | 54,900 |
| 2017 | | | 1 | 86,400 | 2,914.44 | 55,300 |
| 2018 | | | 1 | 84,800 | 2,944.44 | 55,900 |
| 2019 | 1 | 210,000 | 1 | 84,800 | 3,025.56 | 57,400 |
| 2020 | 1 | 215,000 | 1 | 85,100 | 3,092.22 | 58,700 |
| 2021 | 1 | 245,000 | 1 | 85,400 | 3,245.56 | 61,600 |
| 2022 | 1 | 255,500 | 1 | 86,000 | 3,420.00 | 64,900 |
| 2023 | 1 | 230,000 | 1 | 86,500 | 3,506.67 | 66,600 |

**Plan Provisions:**

| | |
|---|---|
| Normal retirement age (NRA): | Age 65 |
| Normal retirement benefit: | 2% of the average of the best 5 years of salary multiplied by pensionable service |
| Eligibility for early retirement: | Age 55 |
| Early retirement benefit: | Unreduced at age 62, otherwise 3% reduction per year from age 62. Bridge pension: \$500 annual pension multiplied by years of pensionable service payable on or after age 62 to the earlier of age 65 or death. |
| Termination benefit: | Deferred pension starting at the NRA reduced by 4% per year from age 65 |
| Portability: | Lump sum commuted value option permitted at all ages |
| Cost-of-living adjustments: | 2% per year, pre-retirement and post-retirement |
| ITA maximum pension test: | Calculated at pension commencement date |

You are given the following bond yields:

| Month | V122542 (7 year) | V122544 (long) | V122553 (real) | Mid-Term Provincial Bond Index | Long-Term Provincial Bond Index |
|---|---|---|---|---|---|
| November 2023 | 3.37% | 3.30% | 1.35% | 4.01% | 4.34% |
| December 2023 | 2.90% | 3.04% | 1.34% | 3.58% | 4.09% |
| January 2024 | 2.92% | 3.06% | 1.37% | 3.65% | 4.15% |

| Month | Mid-Term Corporate Bond Index | Long-Term Corporate Bond Index | Mid-Term Federal Non- Agency Bond Index | Long-Term Federal Non- Agency Bond Index |
|---|---|---|---|---|
| November 2023 | 5.17% | 5.29% | 3.38% | 3.05% |
| December 2023 | 4.95% | 5.12% | 2.92% | 3.05% |
| January 2024 | 5.00% | 5.15% | 2.95% | 3.05% |

**Annuity factors:**

[Provided in the Excel worksheet]

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx), tab *FRC-Spring24-Q4*.

## Part a (4 points)

Calculate the non-indexed commuted value interest rates under Section 3500 of the Canadian Institute of Actuaries' Standards of Practice as at the date of termination.

### Explanation

Non-Indexed 1-10 = 4.10%

Non-Indexed 10+ = 4.50%

From the SOA's workbook, tab *FRC-Spring24-Q4Ans*:

Rates for January 2024 termination should use December 2023 rates to reflect the one month lag. Published rates need to be annualized.

| Annualized rate | |
|---|---|
| i 7 | 2.9210% |
| i L | 3.0631% |
| Mid-Term Provincial Bond Index | 3.6120% |
| Long-Term Provincial Bond Index | 4.1318% |
| Mid-Term Corporate Bond Index | 5.0113% |
| Long-Term Corporate Bond Index | 5.1855% |
| Mid-Term Federal Non-Agency Bond Index | 2.9413% |
| Long-Term Federal Non-Agency Bond Index | 3.0733% |

| Spread | |
|---|---|
| PS 1-10 (Last Wed) | 0.6707% |
| CS 1-10 (Last Wed) | 2.0699% |
| PS 10+ (Last Wed) | 1.0586% |
| CS 10+ (Last Wed) | 2.1123% |
| S 1-10 (Last Wed) | 1.1367% |
| S 10+ (Last Wed) | 1.4095% |

| Interest rate, rounded | |
|---|---|
| Non-Indexed 1-10 | 4.10% |
| Non-Indexed 10+ | 4.50% |

### Examiner Report

Commentary listed underneath question component.

Most candidates did well on this part of the question and calculated the rates correctly. Some candidates did not round their final rates.

## Part b (1 point)

Calculate the implied inflation rates under Section 3500 of the Canadian Institute of Actuaries' Standards of Practice as at the date of termination.

### Explanation

C 1-10 = 1.70%

C 10+ = 1.70%

From the SOA's workbook, tab *FRC-Spring24-Q4Ans*:

| | |
|---|---|
| r L | 1.3445% |
| r 7 | 1.2048% |
| C1-10 | 1.70% |
| C10+ | 1.70% |
| Indexed 1-10 | 2.40% |
| Indexed 10+ | 2.80% |

| | Select | Ultimate |
|---|---|---|
| Non-indexed rates | 4.10% | 4.50% |
| Indexed rates | 2.40% | 2.80% |
| Pension escalation rates | 1.70% | 1.70% |

### Examiner Report

Same commentary as part (a)

## Part c (6 points)

Calculate the commuted value at the members' date of termination assuming the members terminated:

(i) Voluntarily; and

(ii) Involuntarily

### Explanation

From the SOA's workbook, tab *FRC-Spring24-Q4Ans*:

**Member A**

Grow-in eligible: Y. Best average earnings (BAE): \$231,100. Increase DB limit at CPI + 1%: 2.70% (select and ultimate are the same rate).

**Plan and ITA maximum pensions**

| Age | Continuous service | Age + continuous service | Plan lifetime benefit | ITA maximum lifetime pension | ITA maximum bridge pension | ITA reduction factor | ITA maximum lifetime pension, reduced |
|---|---|---|---|---|---|---|---|
| 55 | 11 | 66 | \$25,515 | \$20,032 | \$2,626 | 85% | \$17,027 |
| 56 | 12 | 68 | \$26,026 | \$20,573 | \$2,697 | 88% | \$18,104 |
| 57 | 13 | 70 | \$26,546 | \$21,128 | \$2,770 | 91% | \$19,226 |
| 58 | 14 | 72 | \$27,077 | \$21,698 | \$2,845 | 94% | \$20,397 |
| 59 | 15 | 74 | \$27,619 | \$22,284 | \$2,922 | 97% | \$21,616 |
| 60 | 16 | 76 | \$28,171 | \$22,886 | \$3,001 | 100% | \$22,886 |
| 61 | 17 | 78 | \$28,734 | \$23,504 | \$3,082 | 100% | \$23,504 |
| 62 | 18 | 80 | \$29,309 | \$24,138 | \$3,165 | 100% | \$24,138 |
| 63 | 19 | 82 | \$29,895 | \$24,790 | \$3,250 | 100% | \$24,790 |
| 64 | 20 | 84 | \$30,493 | \$25,460 | \$3,338 | 100% | \$25,460 |
| 65 | 21 | 86 | \$31,103 | \$26,147 | \$3,428 | 100% | \$26,147 |

**Voluntary**

| Age | Plan reduction factor | Lifetime plan benefit (reduced) | Lifetime benefit | Lifetime factor | CV |
|---|---|---|---|---|---|
| 55 | 60% | \$15,309 | \$15,309 | 22.3 | \$341,395 |
| 56 | 64% | \$16,656 | \$16,656 | 21.5 | \$358,112 |
| 57 | 68% | \$18,051 | \$18,051 | 20.7 | \$373,663 |
| 58 | 72% | \$19,495 | \$19,495 | 19.9 | \$387,960 |
| 59 | 76% | \$20,990 | \$20,990 | 19.1 | \$400,911 |
| 60 | 80% | \$22,537 | \$22,537 | 18.3 | \$412,423 |
| 61 | 84% | \$24,137 | \$23,504 | 17.6 | \$413,668 |
| 62 | 88% | \$25,792 | \$24,138 | 16.8 | \$405,527 |
| 63 | 92% | \$27,504 | \$24,790 | 16.1 | \$399,123 |
| 64 | 96% | \$29,273 | \$25,460 | 15.4 | \$392,077 |
| 65 | 100% | \$31,103 | \$26,147 | 14.7 | \$384,361 |

**Involuntary (grow-in)**

| Age | Plan reduction factor | Lifetime benefit | Bridge benefit | Lifetime factor | Bridge factor | CV |
|---|---|---|---|---|---|---|
| 55 | 79% | \$17,027 |  | 22.3 |  | \$379,700 |
| 56 | 82% | \$18,104 |  | 21.5 |  | \$389,232 |
| 57 | 85% | \$19,226 |  | 20.7 |  | \$397,988 |
| 58 | 88% | \$20,397 |  | 19.9 |  | \$405,891 |
| 59 | 91% | \$21,616 |  | 19.1 |  | \$412,861 |
| 60 | 94% | \$22,886 |  | 18.3 |  | \$418,813 |
| 61 | 97% | \$23,504 |  | 17.6 |  | \$413,668 |
| 62 | 100% | \$24,138 | \$3,165 | 16.8 | 2.4 | \$413,122 |
| 63 | 100% | \$24,790 | \$3,234 | 16.1 | 1.6 | \$404,297 |
| 64 | 100% | \$25,460 | \$3,299 | 15.4 | 0.8 | \$394,716 |
| 65 | 100% | \$26,147 | \$3,365 | 14.7 | 0.0 | \$384,361 |

| Member A | Voluntary | Involuntary |
|---|---|---|
| Best age | \$413,668 | \$418,813 |
| Earliest unreduced retirement date (EURD) | \$413,668 | \$418,813 |
| CV | \$413,668 | \$418,813 |
| 50% of CV | \$206,834 | \$209,407 |
| 50% rule refund | \$0 | \$0 |
| **Total CV** | **\$413,668** | **\$418,813** |

**Member B**

Grow-in eligible: N. Best average earnings (BAE): \$85,600.

**Plan and ITA maximum pensions**

| Age | Continuous service | Age + continuous service | Plan lifetime benefit | ITA maximum lifetime pension | ITA maximum bridge pension | ITA reduction factor | ITA maximum lifetime pension, reduced |
|---|---|---|---|---|---|---|---|
| 55 | 35 | 90 | \$38,159 | \$89,618 | \$11,750 | 100% | \$89,618 |
| 56 | 36 | 92 | \$38,922 | \$92,038 | \$12,067 | 100% | \$92,038 |
| 57 | 37 | 94 | \$39,701 | \$94,523 | \$12,393 | 100% | \$94,523 |
| 58 | 38 | 96 | \$40,495 | \$97,075 | \$12,728 | 100% | \$97,075 |
| 59 | 39 | 98 | \$41,305 | \$99,696 | \$13,071 | 100% | \$99,696 |
| 60 | 40 | 100 | \$42,131 | \$102,388 | \$13,424 | 100% | \$102,388 |
| 61 | 41 | 102 | \$42,973 | \$105,152 | \$13,787 | 100% | \$105,152 |
| 62 | 42 | 104 | \$43,833 | \$107,991 | \$14,159 | 100% | \$107,991 |
| 63 | 43 | 106 | \$44,710 | \$110,907 | \$14,541 | 100% | \$110,907 |
| 64 | 44 | 108 | \$45,604 | \$113,901 | \$14,934 | 100% | \$113,901 |
| 65 | 45 | 110 | \$46,516 | \$116,977 | \$15,337 | 100% | \$116,977 |

**Voluntary**

| Age | Plan reduction factor | Lifetime plan benefit (reduced) | Lifetime benefit | Lifetime factor | CV |
|---|---|---|---|---|---|
| 55 | 60% | \$22,895 | \$22,895 | 7.2 | \$164,847 |
| 56 | 64% | \$24,910 | \$24,910 | 6.8 | \$169,390 |
| 57 | 68% | \$26,997 | \$26,997 | 6.5 | \$175,477 |
| 58 | 72% | \$29,156 | \$29,156 | 6.1 | \$177,853 |
| 59 | 76% | \$31,392 | \$31,392 | 5.7 | \$178,932 |
| 60 | 80% | \$33,705 | \$33,705 | 5.4 | \$182,005 |
| 61 | 84% | \$36,098 | \$36,098 | 5.1 | \$184,098 |
| 62 | 88% | \$38,573 | \$38,573 | 4.9 | \$189,007 |
| 63 | 92% | \$41,133 | \$41,133 | 4.5 | \$185,097 |
| 64 | 96% | \$43,780 | \$43,780 | 4.2 | \$183,874 |
| 65 | 100% | \$46,516 | \$46,516 | 4.0 | \$186,063 |

Member B is not eligible for grow-in, so the commuted value is the same under both scenarios.

| Member B | Voluntary and involuntary |
|---|---|
| Best age | \$189,007 |
| Earliest unreduced retirement date (EURD) | \$186,063 |
| CV | \$187,535 |
| 50% of CV | \$93,768 |
| 50% rule refund | \$6,232 |
| **Total CV** | **\$193,768** |

### Examiner Report

Generally, candidates struggled with calculating the commuted value for Member

A. Candidates failed to correctly calculate the ITA reduction, the maximum bridge and applying the combined maximum pension. Most candidates did not increase the maximum lifetime pension by CPI+1%. Candidates did better on the calculation of Member B recognizing that the member was not eligible for grow-in benefits and the commuted value was the same under both scenarios. Most candidates failed to calculate the 50% rule refund for Member B.
