---
id: "inv101-qfipm-2021f-q2"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Fixed Income Portfolio"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Fixed+Income+Portfolio
  - Concepts/Government+Bond
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:c4ec97c60ab453f258251c1bd64701959f9f1a600b7b28111cd703b640b077e4
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 10, pp. 84-85, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 10, pp. 139-142, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2021f-q2.md
---

A US based insurance company XYZ is considering an investment in a USD-denominated global sovereign bond fund with an absolute return target. The portfolio manager for the fund provides the following composition for the portfolio:

| Bond | Currency | Maturity (years) | Yield to Maturity (AEY) | Country Beta | Annual Coupon | Duration | Par Amount | Price |
|---|---|---|---|---|---|---|---|---|
| A | USD | 5 | 0.85% | 1.00 | 3.00% | 4.71 | 3,000,000.00 | 110.47% |
| B | EUR | 4 | -0.34% | 0.42 | 0.20% | 3.99 | 3,000,000.00 | 102.18% |
| C | CAD | 3 | 0.89% | 0.47 | 2.25% | 2.92 | 4,000,000.00 | 104.00% |

The current spot currency rates are quoted as EURUSD = 1.2161 (1.2161 USD per EUR) and USDCAD = 1.2120 (1.2120 CAD per USD). Assume that at any point in time the yield curve is flat, yields are in annual equivalents, and the bonds have no credit risk. The bonds pay annual coupons with the first coupon due one year from today.

(part c is no longer covered by the syllabus)

## Part a

Calculate the US dollar duration of the portfolio.

### Explanation

$$MV^A = 3MM \times 110.45\% \times 1 = \$3{,}314{,}155.68$$

$$MV^B = 3MM \times 102.18\% \times 1.2161 = \$3{,}727{,}734.58$$

$$MV^C = 4MM \times 104.00\% \times 0.8251 = \$3{,}432{,}423.96$$

$$Dur^A = MV^A \times \frac{4.71}{100} \times 1.00 = 156{,}114.76$$

$$Dur^B = MV^B \times \frac{3.99}{100} \times 0.42 = 62{,}547.06$$

$$Dur^C = MV^C \times \frac{2.92}{100} \times 0.47 = 47{,}147.18$$

\$ duration = 265,809.00

### Examiner Report

Candidates performed as expected on this question. Some candidates did not use the correct direction for the currency conversion to USD, and many candidates did not consider the foreign country betas. Another common mistake was not dividing duration by 100, which showed a fundamental misunderstanding of the dollar duration measure.

## Part b

You ask the portfolio manager about his outlook on the economy. He provides the following projections for 1 year into the future.

| Bond | Local Yield Curve Shift | Duration |
|---|---|---|
| A | +0.15% | 3.82 |
| B | +0.07% | 3.00 |
| C | +0.08% | 1.97 |

The portfolio manager also expects EURUSD to be at 1.10 and USDCAD at 1.30 in one year.

Each country's beta is also assumed to remain unchanged at the end of the year.

At that time, he would like to maintain the US dollar duration of the portfolio equal to today's.

Calculate the rebalancing ratio for the portfolio given the stated goals.

### Explanation

$$Price^A = 3\% \times (1 + 1.00\%)^{-1} \times \frac{1-(1 + 1.00\%)^{-4}}{1-(1 + 1.00\%)^{-1}} + 1 \times (1 + 1.00\%)^{-4} = 107.80\%$$

$$Price^B = 0.2\% \times (1 - .27\%)^{-1} \times \frac{1-(1 - .27\%)^{-3}}{1-(1 - .27\%)^{-1}} + 1 \times (1 - .27\%)^{-3} = 101.42\%$$

$$Price^C = 2.25\% \times (1 + 0.97\%)^{-1} \times \frac{1-(1 + 0.97\%)^{-2}}{1-(1 + 0.97\%)^{-1}} + 1 \times (1 + 0.97\%)^{-2} = 102.52\%$$

$$MV^A = 3MM \times 107.80\% \times 1 = \$3{,}234{,}117.97$$

$$MV^B = 3MM \times 101.42\% \times 1.10 = \$3{,}346{,}764.09$$

$$MV^C = 4MM \times 102.52\% \times 0.7692 = \$3{,}154{,}415.48$$

$$Dur^A = MV^A \times \frac{3.82}{100} \times 1.00 = 123{,}435.92$$

$$Dur^B = MV^B \times \frac{3.00}{100} \times 0.42 = 42{,}142.66$$

$$Dur^C = MV^C \times \frac{1.97}{100} \times 0.47 = 29{,}187.69$$

\$ duration = 194,767.86

Rebalancing Ratio = 265,809 / 194,767.86 = 1.365

### Examiner Report

Candidates performed below average on this question. Two common mistakes were estimating the bond prices at year 1 (instead of calculating the future bond prices from first principles using the projections), and subtracting 1 from the rebalancing ratio. Successful candidates used the provided information to calculate the new bond prices at year 1 before following similar steps to part (a) to derive the new dollar duration and the consequent rebalancing ratio.
