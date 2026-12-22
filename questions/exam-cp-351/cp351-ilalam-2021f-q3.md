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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:98eb11c445b843bf80ff6781797a43397a5f0a10e326722d47c57c5e6e704d79
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-ilalam-2021f-q3.md
---

## Part b (3 points)

PBJ Life is a life insurance company with several lines of business.

You are given the following information on one of PBJ Life's asset segments supporting a single liability payment in Year 19:

| | | MV (\$million) |
|---|---|---|
| Liability | Single payout in Yr 19 | 100 |
| | 5yr ZCB | 20 |
| Assets | | |
| | 10yr ZCB | 30 |
| (Zero Coupon | | |
| | 30yr ZCB | 50 |
| Bonds (ZCB)) | | |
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

| | | KRD - | KRD - | KRD - | KRD - | Effective |
|---|---|---|---|---|---|---|
| | MV (\$million) | 5yr | 10yr | 19yr | 30yr | Duration |
| Liability | 100 | | | 19 | | 19 |
| Asset | 100 | 1 | 3 | | 15 | 19 |

**5yr 10yr 19yr 30yr Change**

Parallel shock -

| Scenario 1 | 50bp | -0.005 | -0.005 | -0.005 | -0.005 | in MV |
|---|---|---|---|---|---|---|
| | Change in | | | | | |
| | liability | 0 | 0 | 9.5 | 0 | 9.5 |
| | Change in assets | 0.5 | 1.5 | 0 | 7.5 | 9.5 |
| | Change in net | | | | | |
| | surplus | | | | | 0 |

| | | 5yr | 10yr | 19yr | 30yr | Change |
|---|---|---|---|---|---|---|
| Scenario 2 | Unparallel shock | -0.005 | -0.0025 | 0.005375 | 0.015 | in MV |

Change in

| liability | 0 | 0 | -10.2125 | 0 | -10.2125 |
|---|---|---|---|---|---|
| Change in assets | 0.5 | 0.75 | 0 | -22.5 | -21.25 |

Change in net surplus -11.0375

Conclusion:

Scenario 1: Immunized to parallel shocks given no mismatch in total duration.

Scenario 2: Mismatch in KRD causes income volatility under unparallel interest rate movements. Asset & liability are NOT fully immunized.

**Part (ii):**

It is true that the assets and liability have the same effective duration, however effective duration assumes that spot curve shifts will be parallel. As demonstrated in part (i), the portfolio is immunized to parallel shocks in the yield curve (scenario 1); however, the portfolio is not immunized to non-parallel shocks (scenario 2) due to mismatched KRDs (key rate durations).

### Examiner Report

For part (i) the candidate must estimate the rate shock for year 19 by Linearly interpolating the year 10 and 30 shocks; to earn the fully credits, the candidates need to calculate the impact for each scenario and show all work. For example, for scenario #1, Candidates only get partial credit if candidate skip the calculation and jump to the conclusion of no impact because of the parallel shock and matched duration.
