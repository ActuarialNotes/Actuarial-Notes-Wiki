---
id: "cp321-ghvru-2023f-q4"
exam: "Exam CP-321"
originally_exam: "Exam GHVRU"
topic: "Policy Value"
learning_objective: "Reserving"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Policy+Value
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:df9bebf7075a93534505757d8788ac48546763b452b7f727ffb4242e5e37a75f
  sources:
    - "SOA, Course CP 321 Curated Past Exam Questions, p. 74-74, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf"
    - "SOA, Course CP 321 Curated Past Exam Solutions, p. 110-111, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf"
    - "SOA, Course CP 321 curated questions workbook, tabs LO3 Q2 and LO3 A2, sha256:3b5381668184b138c5594695ceb99aadf45e930767c8eb13049db8928f297b86 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghvru-2023f-q4.md
---

You are provided the following information for a group of 1,000 policies written on 1/1/20X1:

| Year | Policies In Force | Per Policy Claims | Net Level Premium Policy Reserve | Net Level Premium |
|---|---|---|---|---|
| 20X1 | E | D | \$824,071.11 | A |

| 20X2 | 700 | \$5,830 | C | A |
| 20X3 | 300 | \$6,430 | B | A |
| 20X4 | 100 | \$6,830 | \$141,094.55 | A |
| 20X5 | 0 | \$7,250 | \$0 | A |

Assume the following:

- Policies in force are as of the end of the year
- Premiums are paid at the beginning of the year
- Claims are paid in the middle of the year
- Lapses occur at the end of the year
- Reserves are calculated as of the end of the year
- Interest rate is 5% per year

## Part a (4 points)

Calculate the missing values A through E in the above table using prospective and retrospective formulas as necessary. Show your work.

### Explanation

Work backwards from the last year.

- **Step 1.** The final reserve must be zero, so the final reserve + the net premium must cover the final claim payment: 141,094.55 / 100 = 1,410.95 per policy at the end of 20X4, and A × 1.05 = 7,250 × 1.05^(1/2) - 1,410.95 × 1.05, so **A = \$5,664.33**.
- **Step 2.** The reserves at the end of each year follow one another: total reserve + net premium × policies in force at the start of the year, accumulated at 5%, less claims accumulated for half a year. Working back from 20X4, **B = \$434,696.00** (20X3) and **C = \$841,491.40** (20X2).
- **Step 3.** The same formula for 20X2, solved for the policies in force at the end of 20X1, gives **E = 900**.
- **Step 4.** Total reserve at time 1 = NP × 1,000 × 1.05 - claims × 1,000 × 1.05^(1/2), so **D = \$5,000.00**.

| Duration | Year | Policies In Force (BOY) | Per Policy Claims (Mid Year) | Net Level Premium Policy Reserve (EOY) | Net Level Premium (BOY) | Interest: BOY Premium | Interest: Mid Yr Claims | BOY Res. | Cash flows @ EOY | EOY Res. |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 20X1 | 1,000 | \$5,000.00 | \$824,071.11 | \$5,664.33 | 1.0000 | 0.9759 | \$0 | \$824,071 | \$824,071 |
| 1 | 20X2 | 900 | \$5,830.00 | \$841,491.40 | \$5,664.33 | 0.9524 | 0.9294 | \$824,071 | -\$23,783 | \$841,491 |
| 2 | 20X3 | 700 | \$6,430.00 | \$434,696.00 | \$5,664.33 | 0.9070 | 0.8852 | \$841,491 | -\$448,870 | \$434,696 |
| 3 | 20X4 | 300 | \$6,830.00 | \$141,094.55 | \$5,664.33 | 0.8638 | 0.8430 | \$434,696 | -\$315,336 | \$141,095 |
| 4 | 20X5 | 100 | \$7,250.00 | \$0.00 | \$5,664.33 | 0.8227 | 0.8029 | \$141,095 | -\$148,149 | -\$0 |

Check: the present value of net premiums and of claims at issue are both \$16,049.81 per policy.

The SOA's full working is in its [workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx), tab *LO3 A2*.

### Examiner Report

Part A was a straight calculation question where the candidate had to apply the prospective reserve formula and the retrospective reserve formula in order to solve for the unknowns. Candidate performance varied widely on part A with several candidates solving the entire question while many other candidates were unable to develop an answer to any component. Common candidate problems included not placing timeline correctly (premiums paid at beginning of year, claims paid in middle of year, lapses occurring at end of year) and not applying retrospective reserve formula to solve for D and E.

Part B requested a calculation of the year 3 reserve using a two-year full preliminary term method. In this case all information necessary to calculate the reserve was in the original data. Candidates performed poorly on this part with the majority of the candidates not scoring any points. Many candidates identified that under the 2YFPT method, reserves for time 1 and time 2 would be zero but failed to recognize the need to recalculate a net premium using data for just years 3 forward.

Several candidates indicated they ran out of time to complete the answer. It was unclear whether this was the time they allocated for this question or whether they put this question off until the end of the exam and this was time for the total exam.

## Part b (1 point)

Calculate the two-year full preliminary term liability (2YFPT) as of 12/31/20X3. Show your work.

### Explanation

Under two-year full preliminary term the reserve is zero for the first two years, and a level premium is set over the claims of 20X3 to 20X5.

| | |
|---|---|
| Present value at issue of claims from 20X3 | \$6,293.58 |
| Present value at issue of a premium of 1 from 20X3 | 0.97634 |
| Net premium | \$6,446.08 |

| Duration | Year | Policies In Force (BOY) | Per Policy Claims | Reserve (EOY) | Net Level Premium | BOY Res. | Cash flows @ EOY | EOY Res. |
|---|---|---|---|---|---|---|---|---|
| 2 | 20X3 | 700 | \$6,430.00 | \$125,717.80 | \$6,446.08 | \$0 | \$125,718 | \$125,718 |
| 3 | 20X4 | 300 | \$6,830.00 | \$62,919.34 | \$6,446.08 | \$125,718 | -\$69,084 | \$62,919 |
| 4 | 20X5 | 100 | \$7,250.00 | \$0.00 | \$6,446.08 | \$62,919 | -\$66,065 | \$0 |

2YFPT liability as of 12/31/20X3 = **\$125,717.80**

The SOA's full working is in its [workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx), tab *LO3 A2*.
