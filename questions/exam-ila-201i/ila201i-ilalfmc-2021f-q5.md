---
id: "ila201i-ilalfmc-2021f-q5"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "Investment Income Tax"
learning_objective: "Advanced Product Management"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Investment+Income+Tax
  - Concepts/Life+Insurance+Company+Taxation
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:414fb21e71647e97144134f8e5df472038934c127d7a4be8075a44eaab83bb23
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 48–49, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 91–93, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
    - "SOA, ILA 201-I curated past exam workbook, tabs F21 Q5 Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2021f-q5.md
---

You are given the following information for a Canadian life insurance company for 2019 (in millions):

| Income Item | Total |
|---|---|
| Direct Written Premium | 400 |
| Premium Ceded | 50 |
| Premium Assumed | 40 |
| Foreign Insurance Premium | 150 |
| Refunded Premiums | 15 |
| Cash Value of Policy Dividends – Cash | 30 |
| Cash Value of Policy Dividends – Paid-up Additions | 45 |
| Loan Repayment | 20 |
| Loan Interest Repayment | 5 |

| Balance Sheet Item | Tax Basis | Statutory Basis |
|---|---|---|
| Beginning of Year Reserves – Direct Written | 140 | 100 |
| End of Year Reserves – Direct Written | 180 | 130 |

| Maximum Taxable Actuarial Reserve (MTAR) | |
|---|---|
| Mean MTAR - Reinsurance Assumed | 10 |
| Mean MTAR - Reinsurance Ceded | 30 |

| Taxable income attributable to policyholders | 2 |
|---|---|
| Premium Tax Rate | 4% |
| Yield on Investments | 3% |
| IIT rate | 2.5% |
| Corporate tax rate | 20% |

Calculate the following:

(i) (1 point) Premium tax payable.

(ii) (2 points) Investment income tax (IIT) payable.

(iii) (4 points) Net after-tax statutory income.

### Explanation

(i) Net Premium = Direct Written premium - Refunded Premiums - Dividend Cash - Dividends Paid-up Additions

Net Premium = 400 – 15 – 30 – 45 = 310

Premium Tax Payable = Net Premium × Premium Tax Rate

Premium Tax Payable = 310 × 4% = 12.40

(ii) Total Mean Reserves = Mean Reserves Direct + Mean Reserves Assumed

(Ignoring Mean Reserves Ceded)

Total Mean Reserves = 160+10=170

Life Investment Income = Total Mean Reserves × IIT Interest Rate

Life Investment Income = 170 × 2.5% = 4.25

Include amounts reported to policyholders in income to calculate the Base Base to apply IIT Rate = 4.25 – 2.00 = 2.25

IIT payable = IIT rate × Base

IIT payable = 0.15% × 2.25 = 0.3375

(iii) Taxable Income includes:

Direct Written Premium = 400

Assumed Premium = 40

Ceded Premium = -50

Repayment of policy loans = 20

Repayment interest on policy loans = 5 (Ignoring foreign insurance premiums)

Change in tax reserves = -40

Investment income = 3% rate × average stat reserves = 3% rate × (100+130)/2 =3.45

Premium tax = -12.4 (from i)

IIT payable = -0.3375 (from ii)

Sum the above components to calculate Taxable Income = 365.7125

Corporate Tax Payable = Corporate Tax Rate × Taxable Income

Corporate Tax Payable = 20% × 365.71 = 73.14

Adjust for difference in change in tax reserves compared to change in statutory reserves Adjustment = (100-130) - (140-180) = 10

Gross Statutory Income = Taxable Income + Adjustment for difference in change in tax reserves vs statutory reserves

Gross Statutory Income = 365.71 + 10 = 375.71

Net Statutory Income = Gross Statutory Income - Corporate Tax Payable

Net Statutory Income = 375.71 - 73.14 = 302.57

> [!note] Editor's note
> In (ii), the 0.15% should be 15%, the investment income tax rate, and $15\% \times 2.25 = 0.3375$. The 2.5% that the question calls the IIT rate is the interest rate applied to the reserves.

### Examiner Report

This question tested the candidates' knowledge of Canadian policyholder taxation considerations.

For part (i), candidates generally understood to apply the Premium Tax Rate to the Net Premium for Premium Tax Payable; some candidates did not calculate the Net Premium correctly.

For part (ii), candidates generally did not use the correct Investment Income Tax (IIT) rate, using the IIT Interest Rate instead. Candidates generally struggled with the calculation of the Base to apply IIT rate.

For part (iii), candidates generally understood what components of the taxable income calculation to use and applied the correct corporate tax rate. Most candidates failed to include the correct investment income in the taxable income and adjusted the difference in change in tax reserves versus statutory reserves for the Gross Statutory Income calculation.
