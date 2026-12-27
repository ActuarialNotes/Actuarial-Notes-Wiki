---
id: "ret301-retfrc-2022f-q7"
exam: "Exam RET-301"
originally_exam: "Exam RETFRC"
topic: "Actuarial Equivalence"
learning_objective: "Methods"
difficulty: medium
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Actuarial+Equivalence
  - Concepts/Commuted+Value
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:37ebc0c7c4d5d395e1e0dd0080d7e2e095eb61b4a3917001e686e901423291a1
  sources:
    - "Exam RET 301 curated past exam questions, pp. 38-40, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf"
    - "Exam RET 301 curated past exam solutions, p. 69, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
    - "Exam RET 301 curated past exam workbook, tabs FRC-Fall22-Q7, FRC-Fall22-Q7Ans, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-301/ret301-retfrc-2022f-q7.md
---

You are given the following information for two members who have terminated from a single-employer defined benefit pension plan registered in Ontario:

**Personal Information:**

| | Member A | Member B |
|---|---|---|
| Date of Birth: | March 1, 1970 | March 1, 1975 |
| Date of Termination: | March 1, 2022 | March 1, 2022 |
| Pensionable Service: | 12 years | 5 years |
| Eligibility Service: | 13 years | 5 years |
| Accrued Benefit: | \$25,000 per year | \$15,000 per year |

**Plan Details:**

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret301-retfrc-2022f-q7-1.png)

You are given the following bond yields:

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret301-retfrc-2022f-q7-2.png)

| Month | Long-Term Provincial Bond Index | Long-Term Corporate Bond Index | Long-Term Federal Non-Agency Bond Index |
|---|---|---|---|
| Feb 2022 | 3.20% | 4.03% | 2.24% |
| Mar 2022 | 3.35% | 4.29% | 2.45% |
| Apr 2022 | 3.78% | 4.83% | 2.82% |

## Part a (4 points)

Calculate the commuted value discount rates under section 3500 of the Canadian Institute of Actuaries' Standards of Practice as at the members' date of termination.

### Explanation

From the SOA's solutions workbook, tab *FRC-Fall22-Q7Ans*:

Rates for March termination, reflect a one month lag - Use February 2022 rates

Published rates need to be annualized

| February 2022, annualized | |
|---|---|
| Government of Canada 7-year Bond (V122542) | 1.8182% |
| Government of Canada Long-term Bond (V122544) | 2.2424% |
| Government of Canada 10-year Bond (V122553), real | 0.5608% |
| Mid-Term Provincial Bond Index | 2.5511% |
| Mid-Term Corporate Bond Index | 3.4401% |
| Mid-Term Federal Non-Agency Bond Index | 1.9282% |
| Long-Term Provincial Bond Index | 3.2246% |
| Long-Term Corporate Bond Index | 4.0716% |
| Long-Term Federal Non-Agency Bond Index | 2.2485% |

| Spreads | |
|---|---|
| PS | 0.6229% |
| CS | 1.5119% |
| PS10 | 0.9761% |
| CS10 | 1.8231% |
| S | 0.92% |
| S10 | 1.26% |

Real mid-term rate: 0.1435%

| March 2022 rates | Raw: non-indexed | Raw: implied CPI | Raw: 50% indexed | CIA rate: non-indexed | CIA rate: 50% indexed |
|---|---|---|---|---|---|
| Select | 2.7382% | 1.6723% | 1.8863% | **2.7%** | **1.9%** |
| Ultimate | 3.7146% | 1.6723% | 2.8546% | **3.7%** | **2.9%** |

### Examiner Report

Overall the question was generally well answered, with most candidates demonstrating knowledge of section 3500 of the CIA ASOP and the ability to determine commuted value interest rates and commuted values.

Candidates had a good understanding of determining non-indexed rates under the new standard. However, most did not correctly calculate the mid-duration real return rate, which resulted in incorrect indexed rates. That issue aside, the question was generally well answered.

## Part b (5 points)

You are given the following annuity factors:

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret301-retfrc-2022f-q7-3.png)

Calculate the commuted values for Member A and Member B at their date of termination assuming the members terminated:

(i) Voluntarily; and

(ii) Involuntarily.

### Explanation

From the SOA's solutions workbook, tab *FRC-Fall22-Q7Ans*:

**Member A**

| Pension start | Annuity factor | Grow-in (involuntary): points | Grow-in (involuntary): reduction | Grow-in (involuntary): reduced factor | No grow-in: points | No grow-in: reduction | No grow-in: reduced factor |
|---|---|---|---|---|---|---|---|
| Deferred to 55 | 20.9 | 71 | 0.80 | 16.7 | 68 | 0.80 | 16.7 |
| Deferred to 56 | 20.0 | 73 | 0.82 | 16.4 | 69 | 0.82 | 16.4 |
| Deferred to 57 | 19.2 | 75 | 0.84 | 16.1 | 70 | 0.84 | 16.1 |
| Deferred to 58 | 18.3 | 77 | 0.86 | 15.7 | 71 | 0.86 | 15.7 |
| Deferred to 59 | 17.5 | 79 | 0.88 | 15.4 | 72 | 0.88 | 15.4 |
| Deferred to 60 | 16.7 | 81 | 0.90 | 15.0 | 73 | 0.90 | 15.0 |
| Deferred to 61 | 15.9 | 83 | 0.92 | 14.6 | 74 | 0.92 | 14.6 |
| Deferred to 62 | 15.1 | 85 | 1.00 | 15.1 | 75 | 0.94 | 14.2 |
| Deferred to 63 | 14.4 | 87 | 1.00 | 14.4 | 76 | 0.96 | 13.8 |
| Deferred to 64 | 13.6 | 89 | 1.00 | 13.6 | 77 | 0.98 | 13.3 |
| Deferred to 65 | 12.9 | 91 | 1.00 | 12.9 | 78 | 1.00 | 12.9 |

| | Involuntary termination | Voluntary termination |
|---|---|---|
| Best age | 55 | 55 |
| EURA | 62 | 65 |
| **CV** | **\$397,500** | **\$370,000** |

**Member B**

| Pension start | Annuity factor | Not grow-in eligible (involuntary): points | Not grow-in eligible (involuntary): reduction | Not grow-in eligible (involuntary): reduced factor | No grow-in: points | No grow-in: reduction | No grow-in: reduced factor |
|---|---|---|---|---|---|---|---|
| Deferred to 55 | 18.4 | 60 | 0.80 | 14.7 | 60 | 0.80 | 14.7 |
| Deferred to 56 | 17.6 | 61 | 0.82 | 14.4 | 61 | 0.82 | 14.4 |
| Deferred to 57 | 16.8 | 62 | 0.84 | 14.1 | 62 | 0.84 | 14.1 |
| Deferred to 58 | 16.0 | 63 | 0.86 | 13.8 | 63 | 0.86 | 13.8 |
| Deferred to 59 | 15.3 | 64 | 0.88 | 13.5 | 64 | 0.88 | 13.5 |
| Deferred to 60 | 14.6 | 65 | 0.90 | 13.1 | 65 | 0.90 | 13.1 |
| Deferred to 61 | 13.9 | 66 | 0.92 | 12.8 | 66 | 0.92 | 12.8 |
| Deferred to 62 | 13.2 | 67 | 0.94 | 12.4 | 67 | 0.94 | 12.4 |
| Deferred to 63 | 12.5 | 68 | 0.96 | 12.0 | 68 | 0.96 | 12.0 |
| Deferred to 64 | 11.9 | 69 | 0.98 | 11.7 | 69 | 0.98 | 11.7 |
| Deferred to 65 | 11.3 | 70 | 1.00 | 11.3 | 70 | 1.00 | 11.3 |

| | Involuntary termination | Voluntary termination |
|---|---|---|
| Best age | 55 | 55 |
| EURA | 65 | 65 |
| **CV** | **\$195,000** | **\$195,000** |

### Examiner Report

Candidates had good knowledge of grow-in and the retirement assumptions under the new standard. Some candidate had confusion around how the indexation was applied or did not correctly apply the early retirement subsidies in their calculations
