---
id: "cas6i-sample-49"
exam: "Exam 6I"
topic: "IFRS 17"
learning_objective: "Financial Reporting"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/IFRS+17
  - Concepts/Risk+Adjustment+for+Non-Financial+Risk
  - Concepts/Bootstrap
points: 2.25
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:90498cfd51063572071a8ea2c3db8bc2dd566602f74b69190a08f2055c9abf7b
  sources:
    - "CAS, IFRS 17 Sample Questions workbook, December 2024, question 23, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934)"
    - "CIA educational note on the risk adjustment, June 2022, p.6, 19-24, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_IFRS_17_Risk_Adjustment_for_NonFinancial_Risk.pdf (sha256:aa87e24eae02972e88e769255682279dab70f020076df1fecc05e1823efd6ac8)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-sample-49.md
---

An actuarial workforce in a start-up specialty insurance company has been tasked with determining the Risk Adjustment for non-financial risk (RA) for IFRS 17 implementation. The specialty insurance company writes the following lines of businesses:

Lines of Business:

Cyber first and third party liability

Medical malpractice liability

## Part a (0.75 points)

Compare the lines of business above and determine the line that requires a higher RA.

### Explanation

IFRS 17 Risk Adjustment for Non-Financial Risk for Property and Casualty Insurance Contracts pg 6

1. risks with low frequency and high severity will result in higher risk adjustments for non-financial risk than risks with high frequency and low severity

2. for similar risks, contracts with a longer duration will results in higher risk adjustments for non-financial risk than contracts with a shorter duration

3. risks with a wider probability distribution will results in higher risk adjustments for non-financial risk than risks with a narrower distribution

4. the less that is known about the current estimate and its trend, the higher will be the risk adjustment for non-financial risk

5. to the extent that emerging experience reduces uncertainty about the amount and timing of cash flows, risk adjustments for non-financial risk will decrease and vice versa

Cyber First and Third Party Liability requires higher RA

using point 4

Cyber risks are emerging risks and there are a lot of uncertainties around this line of business, the models used to model cyber risks are still immature, and there are not enough experience in history to produce an estimate with very minimal deviations

Medical malpractice liability has been in the market for a longer period of time and we are more aware about the amount and timing of cashflows for this line of business

Any answers that make sense and where candidates are able to use the 5 points above to compare and describe can get credit

## Part b (1 point)

Briefly describe one advantage and one disadvantage of using the following methods to determine the RA:

i. Quantile method

ii. Cost of capital method

### Explanation

IFRS 17 Risk Adjustment for Non-Financial Risk for Property and Casualty Insurance Contracts pg 20 & 24

Quantile advantage: Satisfies the IFRS 17 disclosure requirements regarding confidence level corresponding to the RA

Quantile disadvantage: If the distribution used misrepresents the RA, it may introduce spurious accuracy (wrong)

CoC advantage: This method is conceptually close to the definition of RA

or

potentially allows allocation of the RA at a more granular level assuming a more granular allocation method of capital amounts

CoC disadvantage: Operationally complex (As the projection of capital requirements and its underwriting projection are an input to the RA calculation

## Part c (0.5 points)

The actuarial workforce is contemplating using bootstrapping to determine the RA. Discuss whether it is appropriate to use this method.

### Explanation

IFRS 17 Risk Adjustment for Non-Financial Risk for Property and Casualty Insurance Contracts pg 22

Support

Since this is a specialty company,

This method will produce results that more closely resemble what historical data of this company has shown can happen - not the same as all other generalist companies

or

This method also does not restrict the recognition of heavy tails or other observations that depart from theoretical distribution

Against

Since this is a start-up company, there is not a lot of historical data.

The variability of outcomes for future cash flows may not be adequately represented by historical observations in a particular data set, particularly for low frequency, high severity outcomes or other unusual events.

or

It may be a poor approximation for small samples and it relies heavily on the fact that each sampled variable is independent from another

Points given to support/against only if the supporting solution makes sense
