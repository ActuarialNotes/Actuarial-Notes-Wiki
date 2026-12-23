---
id: "cp351-ilalam-2024f-q6"
exam: "Exam CP-351"
originally_exam: "Exam ILALAM"
topic: "Interest Rate Risk"
learning_objective: "Measuring Risks from Assets and Liabilities"
difficulty: medium
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Interest+Rate+Risk
  - Concepts/Modified+Duration
  - Concepts/Convexity
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:0b54150e5e789f24fbb71054cf628da74fc2823e1bab69dd15345b6580df0707
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.47, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.71-72, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
    - "CP 351 curated past exam workbook, tab ILA LAM F24 Q6(b) Solution, sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-ilalam-2024f-q6.md
---

*Part (a) is no longer on this exam and left out.*

You are given the following information about a bond:

| Time to Maturity | 15 years |
|---|---|
| Annual Coupon Rate | 6.5% |
| Par Value | 1,000,000 |
| Market Value | 1,000,000 |

## Part b (4 points)

(i) Calculate the modified duration of the bond.

(ii) Calculate the convexity of the bond.

(iii) Estimate the change in market value of a 1% increase in interest rates using the information calculated in (i) and (ii).

Show all work.

### Explanation

The primary objective of this question is to calculate the modified duration and convexity of the bond. A key assumption is that when the bond's par value equals its market value, the yield is equal to the coupon rate. For part (iii), candidates are required to use both duration and convexity to calculate the change in the bond's market value. It is important to note that when interest rates rise, the market value of bonds will always decrease.

Please see the Excel solution for detailed calculations

From the [SOA's workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx), tab *ILA LAM F24 Q6(b) Solution*:

| t | (t +1) | Cash Flows | v^t | v^t\*CF(t) | t\*v^t\*CF(t) | t\*(t+1)\*CF\*v^(t+2) |
|---|---|---|---|---|---|---|
| 1 | 2 | 65,000 | 0.94 | 61,033 | 61,033 | 107,620 |
| 2 | 3 | 65,000 | 0.88 | 57,308 | 114,616 | 303,156 |
| 3 | 4 | 65,000 | 0.83 | 53,810 | 161,431 | 569,307 |
| 4 | 5 | 65,000 | 0.78 | 50,526 | 202,104 | 890,934 |
| 5 | 6 | 65,000 | 0.73 | 47,442 | 237,211 | 1,254,837 |
| 6 | 7 | 65,000 | 0.69 | 44,547 | 267,280 | 1,649,551 |
| 7 | 8 | 65,000 | 0.64 | 41,828 | 292,795 | 2,065,166 |
| 8 | 9 | 65,000 | 0.60 | 39,275 | 314,200 | 2,493,158 |
| 9 | 10 | 65,000 | 0.57 | 36,878 | 331,902 | 2,926,242 |
| 10 | 11 | 65,000 | 0.53 | 34,627 | 346,272 | 3,358,232 |
| 11 | 12 | 65,000 | 0.50 | 32,514 | 357,652 | 3,783,924 |
| 12 | 13 | 65,000 | 0.47 | 30,529 | 366,353 | 4,198,977 |
| 13 | 14 | 65,000 | 0.44 | 28,666 | 372,659 | 4,599,818 |
| 14 | 15 | 65,000 | 0.41 | 26,917 | 376,831 | 4,983,551 |
| 15 | 16 | 1,065,000 | 0.39 | 414,100 | 6,211,504 | 87,622,879 |
| Sum | | | | 1,000,000 | 10,013,842 | 120,807,352 |

(i) Macaulay duration: 10.01. Modified duration: 9.40

(ii) Convexity: 120.81

(iii) Change in interest rate: 1%

- Duration Impact: -\$94,027
- Convexity Impact: \$6,040
- Total change in MV: -\$87,986

### Examiner Report

Candidates generally performed well when calculating the bond's duration. Common mistakes included using an incorrect interest rate or assuming semi-annual coupon payments. Partial credit was awarded in these cases. For part (ii), many candidates struggled with deriving the correct formula for convexity, leading to a higher frequency of errors. Candidates performed well in part (iii), where most candidates correctly applied the calculated duration and convexity from parts (i) and (ii).
