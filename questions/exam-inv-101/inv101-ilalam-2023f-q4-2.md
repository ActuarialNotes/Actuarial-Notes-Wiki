---
id: "inv101-ilalam-2023f-q4-2"
exam: "Exam INV-101"
originally_exam: "Exam ILALAM"
topic: "Asset Allocation"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Asset+Allocation
  - Concepts/Portfolio+Management+Process
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:5aa894b19ddabbe1228be41e8fea41e3788be993a0dfb958c4d59c36506a908a
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 44, pp. 152-153, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 44, pp. 263-265, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-ilalam-2023f-q4-2.md
---

NDV Life sells a portfolio of fixed annuities. They recently experienced an excess cash inflow of 320 million and are evaluating asset mixes to reinvest the cash.

The below asset mixes are being considered. All assets pay annual coupons and have no principal repayments within the next five years.

| Asset Mix | Expected Return | Standard Deviation of Return |
|---|---|---|
| W | 9.0% | 19% |
| X | 4.5% | 10% |
| Y | 7.9% | 14% |
| Z | 6.9% | 12% |

NDV anticipates an excess cash outflow of 15 million in one year due to a large block of deferred annuities exiting their surrender charge period. They want to fund the cashflow with coupons from the selected asset mix rather than sell assets.

NDV recently underwent an internal risk tolerance review by surveying key stakeholders and aggregating the results based on a tolerance scale of 1 (minimal risk aversion) to 8 (significant risk aversion). The resulting company score was 4 out of 8.

## Part a

(i) Calculate NDV's expected utility (also referred to as "risk-adjusted return") for each asset mix.

(ii) Calculate the safety-first ratio from Roy's safety-first criterion for each asset mix.

(iii) Recommend an optimal asset mix. Justify your answer.

### Explanation

(i)

$$U_m = E(R_m) - 0.005 \times R_A \times \sigma_m^2$$

where

- $U_m$ = the investor's expected utility for asset mix $m$
- $E(R_m)$ = expected return for mix $m$
- $R_A$ = the investor's risk aversion
- $\sigma_m^2$ = variance of return for mix $m$

Given that $R_A = 4$, then

$$U_m = E(R_m) - 0.005 \times R_A \times \sigma_m^2 = E(R_m) - 0.005 \times 4 \times \sigma_m^2 = E(R_m) - 0.02 \times \sigma_m^2$$

NDV's expected utility, or risk-adjusted return for each asset mix:

$$U_{W} = E(R_{W}) - 0.02 \times \sigma_{W}^2 = 9 - 0.02 \times 19^2 = 1.8$$

$$U_{X} = E(R_{X}) - 0.02 \times \sigma_{X}^2 = 4.5 - 0.02 \times 10^2 = 2.5$$

$$U_{Y} = E(R_{Y}) - 0.02 \times \sigma_{Y}^2 = 7.9 - 0.02 \times 14^2 = 4.0$$

$$U_{Z} = E(R_{Z}) - 0.02 \times \sigma_{Z}^2 = 6.9 - 0.02 \times 12^2 = 4.0$$

*(Alternative solution if candidate converts table to percentage)*

NDV's expected utility, or risk-adjusted return for each asset mix:

$$U_{W} = E(R_{W}) - 0.02 \times \sigma_{W}^2 = 9\% - 0.02 \times (19\%)^2 = 8.9\%$$

$$U_{X} = E(R_{X}) - 0.02 \times \sigma_{X}^2 = 4.5\% - 0.02 \times (10\%)^2 = 4.5\%$$

$$U_{Y} = E(R_{Y}) - 0.02 \times \sigma_{Y}^2 = 7.9\% - 0.02 \times (14\%)^2 = 7.9\%$$

$$U_{Z} = E(R_{Z}) - 0.02 \times \sigma_{Z}^2 = 6.9\% - 0.02 \times (12\%)^2 = 6.9\%$$

(ii)

$$\text{Safety-first ratio} = \frac{E(R_P) - R_L}{\sigma_P}$$

Shortfall level required for safety-first ratio is $R_L = \$15\text{M} / 320\text{M} = 4.69\%$ based on stated requirement to fund upcoming liability cashflow

The safety-first ratio from Roy's safety-first criterion for each asset mix:

- W: (9% - 4.69%) / 19% = 22.7%
- X: (4.5% - 4.69%) / 10% = -1.9%
- Y: (7.9% - 4.69%) / 14% = 22.9%
- Z: (6.9% - 4.69%) / 12% = 18.4%

(iii)

I recommend asset mix Y. Asset mix Y would be the most optimal as it has the highest safety-first ratio. While asset mix W provides the highest expected return, asset mix Y's lower volatility increases expected utility and provides same utility as asset mix Z but with a higher safety-first ratio. Unlike asset mix X, still provides enough expected income to meet the excess liability cash flow in 12 months as indicated by the positive safety-first ratio.

> [!note] Editor's note
> The alternative solution to (i) is wrong, though the SOA gave it full credit. The factor 0.005 is for returns in percent. With decimals it is 0.5, so the penalty is $0.5 \times 4 \times \sigma_m^2 = 2\sigma_m^2$. For W that gives $0.09 - 2 \times 0.19^2 = 1.8\%$, and X, Y and Z come to 2.5%, 4.0% and 4.0%, as in the first solution. W has the lowest utility, not the highest.

### Examiner Report

For part (i), there is an alternative solution if candidate converts to percentages, Full credit is given for arriving at either solution.

For part (ii), full credit is given for correctly state and use the formulas for safety first ratio, identify the shortfall level based on the upcoming cash flow requirements stated in the problem, and arrive at correct calculation. For part (iii), if candidates provided the alternative solution in (i), then asset mix W would show the highest expected utility and similar SF ratio as mix Y. Full credit is given to candidates who arrives at the alternative solution and recommends mix W with appropriate justification.

Most candidates were able to calculate utility and safety first ratio. Subsequently, most candidates were also able to identify the optimum asset allocation based on their calculations regardless if they calculated the utility/SF Ratio correctly.
