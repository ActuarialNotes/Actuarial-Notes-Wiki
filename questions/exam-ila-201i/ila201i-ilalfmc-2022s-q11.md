---
id: "ila201i-ilalfmc-2022s-q11"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "Regulatory Capital"
learning_objective: "Capital Management"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Regulatory+Capital
  - Concepts/Annuity+Contract
  - Concepts/Longevity+Risk
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:57198f6dd72f79bb1e1aacdf35a427b701c225d0e21090f35b1b96d953930a43
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 80–81, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 144–147, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2022s-q11.md
---

Company AWH sells annuities which have a guaranteed payout for the life of the policyholder. The investment portfolio is comprised of corporate bonds.

## Part a (3 points)

Describe the calculation of the components of the aggregate capital requirements in the Base Solvency Buffer used in the LICAT Total Ratio for company AWH.

### Explanation

Interest risk:

The insurance risk on annuities is longevity risk and expense risk.

The longevity risk component = level risk component + trend risk component. The level risk component is calculated as the difference between the present value of the shocked cash flows and the present value of the best estimate cashflows. The required shock is a permanent decrease in best estimate assumptions for mortality rate based on geography at each age.

The Trend risk component is calculated as the difference between the present value of the shocked cash flows and the present value of the best estimate cashflows. For the trend risk component, the required shock is a 75% increase in best estimate assumption for mortality improvement.

The discount rates are level rates and are prescribed by geography.

Expense risk required capital is calculated in aggregate for level, trend and volatility. The combined shock is an increase of 20% in the first year followed by a permanent increase of 10% in all subsequent policy years applied to maintenance expenses. The required capital for expense risk is the difference between the present value of best estimate cashflows and the shocked cashflows.

Interest rate risk:

The most significant aspect of the interest rate risk is the net effect of potential changes in interest rates on the values of assets and liabilities whose cashflows may be mismatched. The required capital for interest rate risk is calculated as the maximum loss under the four different prescribed stress scenarios. The net position used to measure the loss in each scenario is equal to the difference between the present value of asset cashflow and liability cashflows. The discount rate is changed from those of the initial scenario to those of the 4 stress scenarios; where the discount rates are defined in term of risk-free interest rates plus a spread. The stress scenarios test out changes in short term, long term, and ultimate reinvestment rates.

Credit risk:

For credit risk, credit risk factors that differ by bond rating and effective maturity are applied to the balance sheet carrying amounts.

### Examiner Report

This question tested the candidates' knowledge of LICAT and ICS.

This part of the question focused on aggregating the Base Solvency Buffer components specific to AWH, which is a company that sells annuities. However, most candidates answered this question by providing all of the LICAT BSB components for a life insurance company. Full credit was received if candidates described the key characteristics of longevity risk, expense risk, Interest Rate risk and Credit risk

## Part b (2 points)

Describe the calculation of the capital requirements for company AWH under the International Capital Standard (ICS).

### Explanation

The capital requirement for ICS is based on the impact of adverse changes to the company's qualifying capital resources. The target criterion is 99.5% value at risk over a one year time horizon of adverse changes in the company's net assets calculated by taking the difference between the current balance sheet and the post-stress balance sheet.

Longevity risks will be stress tested using unexpected changes in the level, trend or volatility of mortality rates. Expense risk should be tested using changes in the incidences of expenses incurred. The interest rate risk should be tested using unexpected changes in the level or volatility of interest rates.

The changes are tested using current estimates only. Current estimates are calculated using probability weighted average of the present values of future cashflows. An adjusted risk-free yield curve is used to discount the current estimates.

### Examiner Report

Candidates generally did not do well on this part of the question.

## Part c (3 points)

Discuss why the level of the following required capital components may change if the company were to move from LICAT to ICS:

(i) Insurance risk component

(ii) Interest rate risk component

(iii) Credit risk component

### Explanation

Insurance Risk:

For the insurance risks (longevity and expense risks) that the insurer is exposed to, stress tests are used under both LICAT and ICS. The LICAT capital required could be more or less than the ICS capital required depending on how close the LICAT factors align to the CTE 99 level for the block of business that the company sells.

Interest Rate risk:

The ICS interest rate risk is based on the change in balance sheet net value (ie value of both the payout liability and bonds) stemming from the changes in level or volatility of interest rates from the stress test. The current estimate of insurance liabilities will change as the adjusted risk-free yield curve changes from the stress test. The bond market values will change as well due to the interest rate shocks from the stress test.

The change in net balance sheet position from the interest rate change approach is therefore similar to the LICAT discounting approach using risk-free rates. ICS and LICAT should produce similar interest rate impacts, if the highest of the 4 prescribed scenarios under LICAT aligns to the CTE 99 level for this particular block of business.

Credit risk component

Both LICAT and ICS use factors for credit risk. The difference between LICAT and ICS will stem from the difference in factors.

### Examiner Report

Candidates generally did not do well on this part of the question, especially part (ii). Full credit was received if candidates provided the key differences / similarities with reasonable explanations.
