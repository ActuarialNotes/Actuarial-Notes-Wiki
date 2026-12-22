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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:42a21ba64415f9c6797ad617c86f55a7afacb257905a5e1b287884cbacc29f91
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghvru-2023f-q4.md
---

You are provided the following information for a group of 1,000 policies written on 1/1/20X1:

| Year 20X1 | Policies In Force E | Per Policy Claims D | Net Level Premium Policy Reserve \$824,071.11 | Net Level Premium A |
|---|---|---|---|---|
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

From the SOA's solutions workbook, tab *LO3 A2*:

|  |  |  |  |  |  | Interest decrement |  |  |
|---|---|---|---|---|---|---|---|---|
| Year | Policies In Force | Per Policy Claims | Net Level Premium Policy Reserve | Net Level Premium | Duration | BOY Premium | Mid Yr Claims | EOY Policy Res. Per Survivor Basis |
|  | 1000 |  |  |  | 0 | 1 | 0.9759000729 | \$915.63 |
| 20X1 | 900 | \$5,000.00 | \$824,071.11 | \$5,664.33 | 1 | 0.9523809524 | 0.9294286409 | \$1,202.13 |
| 20X2 | 700 | \$5,830 | \$841,491.40 | \$5,664.33 | 2 | 0.9070294785 | 0.8851701342 | \$1,448.99 |
| 20X3 | 300 | \$6,430 | \$434,696.00 | \$5,664.33 | 3 | 0.8638375985 | 0.8430191754 | \$1,410.95 |
| 20X4 | 100 | \$6,830 | \$141,094.55 | \$5,664.33 | 4 | 0.8227024748 | 0.8028754052 | 0 |
| 20X5 | 0 | \$7,250 | \$0 | \$5,664.33 |  |  |  |  |

<---- Step #2, On a per survivor basis this must be = Total \$\$ reserve / Policies in force

<---- Step #1, we know that the final reserve must be zero

\$16,049.81: \$16,049.81

| A | \$5,664.33 |  |  |
|---|---|---|---|
| B | \$434,696.00 |  |  |
| C | \$841,491.40 | <---- same the formula above |  |
| D | \$5,000.00 | <--- Total reserve @ time 1 = NP * 1,000 * (1.05) - Claims *1,000 * 1.05^(1/2) |  |
| E | 900 |  |  |
|  |  |  | \$0.00 |

<---- the final reserve + the NP must cover the final claim payment (adjusted for decrements) ... 0 = V +C - NP

<---- the general iterative formula (before adjusting for decrements) is V at time t+1 = V at time t + C - NP

<---- Solve by using the fact that APV of C and NP at time 0 must equal each other, then use algebra or goal seek to solve for the policies inforce at time 1

<---- goal seek this cell to be 0 by changing cell J23

Another way to set up the table for this problem which for some people may be easier to work with

|  |  |  |  |  |  |  |  | Interest decrement |  |  |  |  |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Duration | Year | Policies In Force (BOY) | Per Policy Claims (Mid Year) | Net Level Premium Policy Reserve (EOY) | Net Level Premium (BOY) | Duration | Continuance | BOY Premium | Mid Yr Claims | BOY Res. | Cash flows @ EOY | EOY Res. |
| 0 | 20X1 | 1000 | \$5,000.00 | \$824,071.11 | \$5,664.33 | 0 | 1.0000 | 1.0000 | 0.9759 | \$0 | \$824,071 | \$824,071 |
| 1 | 20X2 | 900 | \$5,830 | \$841,491.40 | \$5,664.33 | 1 | 0.9000 | 0.9524 | 0.9294 | \$824,071 | -\$23,783 | \$841,491 |
| 2 | 20X3 | 700 | \$6,430 | \$434,696.00 | \$5,664.33 | 2 | 0.7000 | 0.9070 | 0.8852 | \$841,491 | -\$448,870 | \$434,696 |
| 3 | 20X4 | 300 | \$6,830 | \$141,094.55 | \$5,664.33 | 3 | 0.3000 | 0.8638 | 0.8430 | \$434,696 | -\$315,336 | \$141,095 |
| 4 | 20X5 | 100 | \$7,250 | \$0 | \$5,664.33 | 4 | 0.1000 | 0.8227 | 0.8029 | \$141,095 | -\$148,149 | -\$0 |

\$16,049.81: \$16,049.81

|  |  |  |  |  |  |  |  | Interest decrement |  |  |  |  |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Duration | Year | Policies In Force BOY | Per Policy Claims | Net Level Premium Policy Reserve (EOY) | Net Level Premium | Duration | Continuance | BOY Premium | Mid Yr Claims | BOY Res. | Cash flows @ EOY | EOY Res. |
| 0 | 20X1 | 1000 |  | \$0.00 |  | 0 | 1.0000 | 1.0000 | 0.9759 | 0 | \$0.00 | \$0.00 |
| 1 | 20X2 | 900 |  | \$0 |  | 1 | 0.9000 | 0.9524 | 0.9294 | \$0.00 | \$0.00 | \$0.00 |
| 2 | 20X3 | 700 | \$6,430 | \$125,717.80 | \$6,446 | 2 | 0.7000 | 0.9070 | 0.8852 | \$0.00 | \$125,717.80 | \$125,717.80 |
| 3 | 20X4 | 300 | \$6,830 | \$62,919.34 | \$6,446 | 3 | 0.3000 | 0.8638 | 0.8430 | \$125,717.80 | -\$69,084.35 | \$62,919.34 |
| 4 | 20X5 | 100 | \$7,250 | -\$0 | \$6,446 | 4 | 0.1000 | 0.8227 | 0.8029 | \$62,919.34 | -\$66,065.31 | -\$0.00 |

| APV Prem | APV Claims |
|---|---|
| 0.976342162 | 6293.581733 |

\$6,293.58: \$6,293.58

\$6,446.08: NP

### Examiner Report

Part A was a straight calculation question where the candidate had to apply the prospective reserve formula and the retrospective reserve formula in order to solve for the unknowns. Candidate performance varied widely on part A with several candidates solving the entire question while many other candidates were unable to develop an answer to any component. Common candidate problems included not placing timeline correctly (premiums paid at beginning of year, claims paid in middle of year, lapses occurring at end of year) and not applying retrospective reserve formula to solve for D and E.

Part B requested a calculation of the year 3 reserve using a two-year full preliminary term method. In this case all information necessary to calculate the reserve was in the original data. Candidates performed poorly on this part with the majority of the candidates not scoring any points. Many candidates identified that under the 2YFPT method, reserves for time 1 and time 2 would be zero but failed to recognize the need to recalculate a net premium using data for just years 3 forward.

Several candidates indicated they ran out of time to complete the answer. It was unclear whether this was the time they allocated for this question or whether they put this question off until the end of the exam and this was time for the total exam.

## Part b (1 point)

Calculate the two-year full preliminary term liability (2YFPT) as of 12/31/20X3. Show your work.

### Explanation

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx), tab *LO3 A2*.
