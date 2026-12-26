---
id: "ila201i-ilalfmc-2024s-q3"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "IFRS 17"
learning_objective: "International Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/IFRS+17
  - Concepts/Risk+Diversification
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a0eb15196a03ed3eb8b00c7134677d121c432cfba2b787680d64de6d35596628
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 117–118, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 209–212, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
    - "SOA, ILA 201-I curated past exam workbook, tabs S24 3b i Question, S24 3b i Solution, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2024s-q3.md
---

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx), tab *S24 3b i Question*.

## Part a (5 points)

Critique the following statements with respect to IFRS 17:

A. All liability cash flows should be discounted at a rate that reflects the variability of cash flows.

B. The risk adjustment reflects impacts of aggregation and therefore may reduce liability cash flows after accounting for diversification benefits.

C. Insurance profits under IFRS 17 are calculated and earned at initial recognition.

D. When the underlying contract uses the variable fee approach (VFA), the associated reinsurance contracts held must also use the VFA to avoid measurement mismatches.

E. The premium allocation approach is a simplified alternative to the general measurement model and can only be used for contracts with coverage periods 12 months or less.

### Explanation

A. Cashflows that do not vary should be discounted at rates that do not reflect variability.

Cashflows that do vary based on returns on the any financial underlying items, should be discounted at :

1) Discount rates that reflect the variability

2) Or cashflows should be adjusted for the effect of the variability and discounted at a rate that reflects the adjustment made

Nominal cashflows are to be discounted at rates that include the effect of inflation. Real cashflows are to be discounted at rates that exclude the effect of inflation.

B. The Risk Adjustment (RA) only adjusts valuation of liabilities where the adjustment is positive, otherwise the risk adjustment would be zero. So the RA would never reduce liability cash flows. Aggregation does impact the RA. Diversification does impact RA.

C. Expected profits are calculated at initial recognition. Expected profits are calculated at initial recognition. Positive profits are earned over time (not at initial recognition). If profits are negative, the loss is recognized immediately.

D. Underlying contracts may use the Variable Fee approach, while associated reinsurance held contracts are not eligible to use the Variable Fee approach. This can create measurement mismatches due to significant differences in treatment of investment related impacts.

An area of possible economic mismatch: For reinsurance contracts held, the contract boundary definition means that the measurement of reinsurance contracts held will typically extend to include cash flows associated with future projected cessions up to the point at which the reinsurance contract can be exited for new business. The valuation of underlying insurance contracts will not include any cash flows related to these future projected cessions, since the underlying insurance contracts are only valued as written. This creates a mismatch in terms of timing of recognition of cessions versus underlying contracts.

An area of possible economic mismatch: For underlying contracts, losses are recognised at inception when contracts are onerous at inception, whereas any offsetting net gain on related reinsurance contracts held will be reflected in the CSM and recognised over the lifetime of the reinsurance contract held. This can create a mismatch in terms of timing of profit and loss on contracts that may be economically linked (e.g., pricing of underlying contracts frequently reflects impact of associated reinsurance, particularly for proportionate coverages).

E. The described main approach of IFRS 17 is referred to as General Measurement Approach (GMA). IFRS17 allows for a simplified alternative approach to be used for contracts of short coverage period (typically not more than 12 months), known as the Premium Allocation Approach (PAA). The PAA is similar to the unearned premium method in that the measurement of the liability for remaining coverage of short duration contracts might be simplified by distributing premiums over the coverage period in line with passage of time or in proportion to expected benefits. The PAA only applies to the part of the total measurement of the contract referred to as liability for remaining coverage, with the liability of incurred claims following the GMA.

### Examiner Report

This question tested the candidates' knowledge on IFRS 17. Candidates generally did well in part a, as they were able to provide explanation and justifications on the statements. Many candidates had difficulty with the calculation for part b.

Candidates generally did well on this part of the question.

## Part b (5 points)

You are given the following about DJS, a Canadian life insurance company:

- DJS uses the cost-of-capital approach to determine its risk adjustment
- There are two product lines: life insurance and life annuities.
- The risk adjustment is calculated from annual cash flows.

| Target rate of return on capital for life business | 6% |
|---|---|
| Target rate of return on capital for annuity business | 10% |
| Discount rate | 5% |

- Required capital for both life insurance and annuities is given on a quarterly basis over four years in the Excel spreadsheet.

(i) (3 points) Calculate the risk adjustment for DJS.

(ii) (1 point) Describe the disadvantages of using the cost-of-capital approach for determining the risk adjustment.

(iii) (1 point) Explain why the target return on capital may be different for life insurance and annuity contracts.

### Explanation

Part (i)

The solution to this part of the question is in Excel.

From the SOA's workbook, tab *S24 3b i Solution*:

WACC = 7.78%

| t | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| (a) Average Capital at t | 177.75 | 225 | 267.75 | 292.5 |
| (b) Wacc | 7.78% | 7.78% | 7.78% | 7.78% |
| (c) a\*b at t | 13.83 | 17.50 | 20.83 | 22.75 |
| (d) vt | 0.9524 | 0.9070 | 0.8638 | 0.8227 |
| c\*d | 13.17 | 15.87 | 17.99 | 18.72 |

Summation = 65.75

Part (ii)

Required Capital for a Canadian insurer is LICAT. LICAT uses a total asset requirement, which may increase complexity in the calculation of Ct. Ct may rely on the Risk Adjustment, which it's trying to calculate.

Part (iii)

Risk aversion = Risk aversion can be described as the preference to avoid or mitigate the impact of unfavourable outcomes as compared to favourable outcomes. Risk appetite = Risk appetite can be described as the decision-making preferences for taking risk to achieve a return.

Risk tolerance = Risk tolerance considers the measure of unfavourable results and the probabilistic measure of risk.

Level of Risk aversion could be different for the two products in question.

### Examiner Report

Candidates generally had difficulty with this part of the question. Many candidates did not reflect the weighted average cost of capital and did not properly reflect discount rates.
