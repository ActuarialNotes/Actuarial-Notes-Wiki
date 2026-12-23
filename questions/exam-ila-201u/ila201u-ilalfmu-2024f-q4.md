---
id: "ila201u-ilalfmu-2024f-q4"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Principles-Based Reserving"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Principles-Based+Reserving
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:35199a8b507d06ae410c689c36c8ceebd794aebbbf72fb6863da102f4b5e7b30
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 15-17, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 22-25, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2024f-q4.md
---

Company A is performing margin analysis on their 20-year term life product under VM-20.

## Part a (2 points)

Determine if the policy passes the Stochastic Exclusion Test given the following information. Show all work.

| Scenario | Gross Premium Reserve |
|---|---|
| 01- Pop Up, High Equity | 280 |
| 02- Pop Up, Low Equity | 280 |
| 03- Pop Down, High Equity | 470 |
| 04- Pop Down, Low Equity | 470 |
| 05- Up/Down, High Equity | 315 |
| 06- Up/Down, Low Equity | 315 |
| 07- Down/Up, High Equity | 330 |
| 08- Down/Up, Low Equity | 330 |
| 09- Baseline Scenario | 325 |
| 10- Inverted Yield Curves | 320 |
| 11- Volatile Equity Returns | 322 |
| 12- Deterministic for Valuation | 344 |
| 13- Delayed Pop Up, High Equity | 280 |
| 14- Delayed Pop Up, Low Equity | 280 |
| 15- Delayed Pop Down, High Equity | 355 |
| 16- Delayed Pop Down, Low Equity | 355 |

PV(Benefits) for Scenario 09 = 2,500

### Explanation

a = 325 = Scenario 9 Reserve

(Scenario 9 = Baseline Scenario as specified in VM-20)

b = 470 = Max Reserve

b – a = 145 = Max Excess

c = 2,500 = Scenario 9 PV(Benefits)

Exclusion Ratio = (b – a) / c = (470 – 325) / 2,500 = 5.8%

Ratio &lt; 6.0%? Yes. PASS the Stochastic Exclusion Ratio Test. Company is not required to model the stochastic reserve for the respective group of policies.

### Examiner Report

This question tested the candidates' knowledge of U.S. Statutory valuation principles, particularly Principles Based Reserves (PBR).

This part of the question tested the candidates' knowledge of the Stochastic Exclusion Ratio Test (SERT) calculation. Candidates generally did well on this part of the question. Some candidates failed to identify 'a' as Scenario 9, which is the baseline scenario. A few candidates used 'b-a' as the maximum difference between all the scenarios or the difference between Scenario 01 and Scenario 16.

## Part b (3 points)

Company B and Company C both decide to sell a 20-year term life product. Company C offers a lower premium than Company B. Both companies have implemented the VM-20 reserving methodology. You are given:

- Mortality Credibility (Limited Fluctuation Method)

| Company B | 95% |
|---|---|
| Company C | 50% |

Explain which component of VM-20 reserves will likely dominate for each company.

(i) Company B

(ii) Company C

### Explanation

(i) Company B

- Has higher premiums, which leads to lower deterministic reserve.
- Has higher credibility, which leads to lower margin and lower deterministic reserve.
- Will be more likely to have NPR dominate.

(ii) Company C

- Has lower premiums, which leads to higher deterministic reserve.
- Has lower credibility, which leads to higher margin and higher deterministic reserve.
- Will be more likely to have the deterministic reserve dominate.

### Examiner Report

Most candidates recognized that higher premium versus lower premium would have an effect on the level of reserve. Some candidates recognized credibility may be a factor in determining the likely controlling reserve among the various Life PBR components. Some candidates mentioned only one of premium level or credibility level when mention of both was expected. Many candidates had difficulty recognizing drivers of the Deterministic Reserve vs Net Premium Reserve.

## Part c (3 points)

For an indexed universal life insurance contract, you were given the following information:

Indexed Fund

| Initial Premium | 150,000 |
|---|---|
| Expense charge | 9% |
| Minimum guaranteed interest rate | 3.5% |
| Participation Rate | 80% |
| Participation period | 1 year |

Call Option Terms

| Index | S&P 500 |
|---|---|
| Volatility | 13% |
| Dividend rate | 2.5% |
| Risk free rate | 5% |
| Option cost (per contract) | 50 |
| Number of option contracts | 50 |

Statutory valuation interest rate: 4%

Determine the credited interest rate for the indexed universal life insurance contract by using the Implied Guaranteed Rate Method (IGRM). Show all work.

### Explanation

IC (0) = IC Guaranteed (0) + Option Cost % (0) \* (1 + Valuation Interest Rate)

IC (0) = Interest Credited for Implied Guaranteed Rate Method (IRGM) at time 0

IC Guaranteed (0) = 3.5% = Guaranteed credited interest on indexed portion (0)

Valuation Interest Rate = 4.0%.

Option Cost % (0) = Option cost as a % of Indexed portion

Option Cost \$ (0) = Option Cost (per contract) \* Count of option contracts

Option Cost \$ (0) = 50 \* 50 = \$2,500

Indexed portion = \$150,000 \* (1 – 9%) = \$136,500

Option Cost % (0) = 2,500 / 136,500 = 1.83%

IC (0) = 5.4% = 3.5% + 1.83% \* (1 + 4%)

### Examiner Report

Few candidates did well on this part of the question. Some candidates attempted to adjust by participation rate, volatility, or dividend rate. Some candidates used the risk-free rate instead of Statutory valuation interest rate. Some candidates calculated Indexed Fund value without expense charge.

The question did not specify Implied Guaranteed Rate Method (IGRM) should be calculated at initial period (t=0) or future period (t>0). Full credit was received if the candidate had the correct formula for either t=0 or t>0.
