---
id: "inv101-qfipm-2023f-q8"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Asset Allocation"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Asset+Allocation
  - Concepts/Real+Estate
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:510b3571121fe07822ac488798812095b2b5d86178fda88fe51434da6c21aaca
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 30, pp. 123-125, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 30, pp. 205-207, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2023f-q8.md
---

You are an investment actuary at ABC Insurance Company, reviewing an investment portfolio, $P_{0}$ (with return $R_{0}$) recommended by your predecessor. You are given the following information:

Portfolio $P_{0}$ information

- Expected return for $P_{0}$ is 10%
- Standard deviation of return is 0.16

Other information

- ABC's risk aversion scale, $R_{A}$ is 4

ABC's targeted risk objective criteria

- Targeted expected utility is 5%, using the generic formula $U_{m}$ = E($R_{m}$) - $0.5R_A(\sigma_m)^2$
- Targeted safety-first ratio is 0.4 with a corresponding minimal return level of 4%

## Part a

(i) Calculate the minimum expected return required to satisfy the risk objectives.

(ii) Explain how ABC's risk objectives would be impacted if ABC's risk tolerance increased.

### Explanation

(i) $U_{m}$ = E($R_{m}$) - 0.5$R_{A}$$\sigma _{m}^{2}$ to get 5% = X - 0.5\*4\*0.16^2, where X is the expected minimum return. X = 10.12% for the expected utility risk objective.

Safety-first ratio = (E($R_{m}$) – $R_{L}$)/$\sigma _{m}$ to get 0.4 = (Y-4%)/0.16, where Y is the expected minimum return. Y= 10.4% for the safety-first ratio objective.

10.4% is minimum return needed to meet both objectives.

(ii) Higher risk tolerance implies a lower risk aversion scale hence a higher expected utility. It is more likely to meet the first criteria. It has no impact on safety-first ratio.

### Examiner Report

This question tests the candidates understanding of asset allocation and the associated risks.

Candidates performed as expected on this section. For part (i), some candidates only calculated the minimum expected return for one of the risk objectives, and they only received partial points. For part (ii), many candidates simply commented that higher risk tolerance means taking more risks without explaining the implication to ABC's risk objectives, and they received no points.

## Part b

You are constructing a new portfolio consisting of equities, real estate, and bonds; however, your colleague does not understand why real estate is treated as a separate asset class.

Explain how real estate meets two of the criteria of being categorized as a separate asset class.

### Explanation

(1) Assets within an asset class should be relatively homogeneous. Real estate and equities/bonds are not homogeneous because they do not have similar attributes.

(2) Asset classes should be mutually exclusive. Real estate and the other assets are exclusive in that there are different markets for each one.

(3) Asset classes should be diversifying. Real estate and equities/bonds are diversifying. Real estate has almost a 0 correlation with Equities and Bonds.

(4) Asset classes should have the capacity to absorb a significant fraction of the investor's portfolio without seriously affecting the portfolio's liquidity. There is more real estate than could be invested by ABC.

### Examiner Report

Candidates performed as expected on this section. Most candidates identified and explained the diversification criteria properly. Only identifying the criteria without any explanation received no points. Candidates only needed to properly explain two criteria in order to receive full points.

## Part c

You identify corner portfolios CP1 and CP2, and your team proposes two other portfolios P1 and P2.

| | Equities | Real Estate | Bonds |
|---|---|---|---|
| CP1 | 100% | - | - |
| CP2 | 33.4% | 66.6% | - |
| P1 | 50% | 50% | - |
| P2 | - | 25% | 75% |

Explain whether P1 and P2 could potentially be corner portfolios.

### Explanation

P1 can be constructed by 25% of CP1 and 75% of CP2. It can be constructed by corner portfolios, so it is not a corner portfolio.

As the minimum-variance frontier passes through a corner portfolio, an asset weight either changes from zero to positive or from positive to zero. Bonds weight goes from 0 to positive and equities weight goes from positive to 0. P2 could potentially be a CP.

### Examiner Report

Candidates performed below average on this section. Many candidates failed to point out P1 is a linear combination of two existing corner portfolios and hence not a corner portfolio itself. A few candidates correctly identified and explained P2 as a potential corner portfolio and received partial points.

## Part d

You want to explore using Monte Carlo simulation in asset allocating process as the portfolio back Universal Life liabilities.

Explain why using Monte Carlo simulation in the asset allocating process would be beneficial to ABC.

### Explanation

ABC's UL liabilities have cash inflow and outflow over time. Future wealth incorporates the interaction of risk and return, and terminal wealth will be path dependent. Also, UL liabilities are long term. In a multiperiod world, the portfolio will predictably be rebalanced, triggering the realization of capital gains and losses. As ABC is a taxable investor, given a specific rebalancing rule, different strategic asset allocations will result in different patterns of tax payments (and different transaction costs too). These can be easily incorporated in a Monte Carlo simulation. Other reasonable answers were given points.

### Examiner Report

Candidates performed below average on this section. Most candidates identified that UL portfolio has inflow and outflow but fail to properly articulate other points. Other reasonable answers were given points too.
