---
id: "cp351-ilalam-2021f-q3"
exam: "Exam CP-351"
originally_exam: "Exam ILALAM"
topic: "Interest Rate Risk"
learning_objective: "Measuring Risks from Assets and Liabilities"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Interest+Rate+Risk
  - Concepts/Asset-Liability+Management
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9df2f411aaeed1220a3c1dc1088cb25efa42a6387f9d968624bfcb22ff4188a7
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.40-41, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.56-58, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
    - "CP 351 curated past exam workbook, tab ILA LAM F21 Q3-Solution, sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-ilalam-2021f-q3.md
---

*Part (a) is no longer on this exam and left out.*

## Part b (3 points)

PBJ Life is a life insurance company with several lines of business.

You are given the following information on one of PBJ Life's asset segments supporting a single liability payment in Year 19:

| | | MV (\$million) |
|---|---|---|
| Liability | Single payout in Yr 19 | 100 |
| Assets (Zero Coupon Bonds (ZCB)) | 5yr ZCB | 20 |
| | 10yr ZCB | 30 |
| | 30yr ZCB | 50 |
| | Total | 100 |

You are given the following interest rate shock scenarios:

| Interest Rate Shock | 5yr | 10yr | 30yr |
|---|---|---|---|
| Scenario 1 (parallel shock) | -50bp | -50bp | -50bp |
| Scenario 2 (Steepening shock)\* | -50bp | -25bp | +150bp |

\*Linearly interpolate shock at different terms, if necessary.

(i) (2 points) For each of the given interest rate shock scenarios, calculate the impact on surplus. Show all work.

(ii) (1 point) Critique the following statement:

"The asset portfolio has the same effective duration as the liability, therefore exposure to interest rate risk is perfectly immunized."

### Explanation

**Part (i):**

Assets:

MV(1) = 20

MV(2) = 30

MV(3) = 50

Duration:

D(1) = 5

D(2) = 10

D(3) = 30

Liability:

MV(L) = 100

D(L) = 19

Key Rate Duration (KRD)

KRD(i)

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-ilalam-2021f-q3-1.png)

Change in (Asset or Liability)

= - KRD \* Shock

Change in net Surplus = Change in Asset - Change in Liability

Linearly interpolate Shock for year 19

= 30yr Shock × (19-10) / (30-10) + 10yr Shock × (30-19) / (30-10)

= 0.015 × 0.45 + (-0.0025) × 0.55

= 0.005375

| | MV (\$million) | KRD - 5yr | KRD - 10yr | KRD - 19yr | KRD - 30yr | Effective Duration |
|---|---|---|---|---|---|---|
| Liability | 100 | | | 19 | | 19 |
| Asset | 100 | 1 | 3 | | 15 | 19 |

| Scenario 1 | 5yr | 10yr | 19yr | 30yr | Change in MV |
|---|---|---|---|---|---|
| Parallel shock - 50bp | -0.005 | -0.005 | -0.005 | -0.005 | |
| Change in liability | 0 | 0 | 9.5 | 0 | 9.5 |
| Change in assets | 0.5 | 1.5 | 0 | 7.5 | 9.5 |
| Change in net surplus | | | | | 0 |

| Scenario 2 | 5yr | 10yr | 19yr | 30yr | Change in MV |
|---|---|---|---|---|---|
| Unparallel shock | -0.005 | -0.0025 | 0.005375 | 0.015 | |
| Change in liability | 0 | 0 | -10.2125 | 0 | -10.2125 |
| Change in assets | 0.5 | 0.75 | 0 | -22.5 | -21.25 |
| Change in net surplus | | | | | -11.0375 |

Conclusion:

Scenario 1: Immunized to parallel shocks given no mismatch in total duration.

Scenario 2: Mismatch in KRD causes income volatility under unparallel interest rate movements. Asset & liability are NOT fully immunized.

**Part (ii):**

It is true that the assets and liability have the same effective duration, however effective duration assumes that spot curve shifts will be parallel. As demonstrated in part (i), the portfolio is immunized to parallel shocks in the yield curve (scenario 1); however, the portfolio is not immunized to non-parallel shocks (scenario 2) due to mismatched KRDs (key rate durations).

### Examiner Report

For part (i) the candidate must estimate the rate shock for year 19 by Linearly interpolating the year 10 and 30 shocks; to earn the fully credits, the candidates need to calculate the impact for each scenario and show all work. For example, for scenario #1, Candidates only get partial credit if candidate skip the calculation and jump to the conclusion of no impact because of the parallel shock and matched duration.
