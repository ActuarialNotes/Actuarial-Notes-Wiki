---
id: "ila201i-ilalfmc-2024f-q5"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "Regulatory Capital"
learning_objective: "Capital Management"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Regulatory+Capital
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9f00ad5efd5c83f120f438d30de3526a5a23bcc0fe9c45370aff5071a14208c1
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 140–141, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 250–253, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
    - "SOA, ILA 201-I curated past exam workbook, tabs F24 Q5 Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2024f-q5.md
---

## Part a (3 points)

A US-domiciled insurance company is redomiciling to Bermuda. On the effective date, the assets have a book value lower than the market value. The conservatism in the US liability reserves has been reconciled to a risk margin using the cost of capital approach with a 10% cost of capital rate.

(i) Explain the impact on the assets on the statutory accounting balance sheet.

(ii) Explain the impact on the liabilities on the statutory accounting balance sheet.

(iii) Describe the implications for the surplus on the statutory accounting balance sheet.

### Explanation

(i) US statutory accounting for assets and liabilities is on a book value basis, Bermuda statutory accounting for assets is based on market values and liabilities are based on a fair value approach, which is the sum of the "Best Estimate Liability" and a "Risk Margin" (i.e., Reserves equal Best Estimate Liability plus Risk Margin). Once the company is redomiciled to Bermuda, it can take a gain from marking to market the assets which increases the available capital.

(ii) The US liabilities are held on a conservative basis using a discount rate set at issue of the policy. EBS liabilities are based on a fair value approach, which is the sum of the "Best Estimate Liability" and a "Risk Margin" (i.e., Reserves equal Best Estimate Liability plus Risk Margin). Bermuda Risk margin is based on a cost of capital approach with a 6% prescribed CoC rate. The company would be able to release reserves from the less conservative risk margin.

(iii) The increase in assets and decrease in liabilities will increase the surplus.

### Examiner Report

This question tested the candidates' understanding of the impacts of changing the accounting basis. Most candidates correctly identified that the company is transitioning from a book value basis to a market value basis for reporting. However, some candidates overlooked that this change would result in an increase in reported assets.

## Part b (4 points)

You are given the following information for a block of business in Bermuda:

| Year | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Best Estimate Liability (BEL) | 900 | 800 | 720 | 560 | 340 | 0 |
| Market risk free rate | | 4.5% | 4.5% | 4.5% | 4.5% | 4.5% |

| BSCR capital | Time 0 |
|---|---|
| $C_{\mathrm{Market}}$ | 40 |
| $C_{P\&C}$ | 0 |
| $C_{\mathrm{LT}}$ | 10 |
| $C_{\mathrm{Credit}}$ | 0 |
| Operational risk charge (%) | 2% |
| Loss absorbing capacity adjustment | 0 |
| Bermuda Solvency Capital Requirement (BSCR) | 175% |

| Correlation Matrix | $C_{\mathrm{Market}}$ | $C_{P\&C}$ | $C_{\mathrm{LT}}$ | $C_{\mathrm{Credit}}$ |
|---|---|---|---|---|
| $C_{\mathrm{Market}}$ | 1 | 0.25 | 0.125 | 0.125 |
| $C_{P\&C}$ | 0.25 | 1 | 0.5 | 0.25 |
| $C_{\mathrm{LT}}$ | 0.125 | 0.5 | 1 | 0 |
| $C_{\mathrm{Credit}}$ | 0.125 | 0.25 | 0 | 1 |

Assume the following:

- The required capital is a constant ratio of BEL throughout the projection period.
- The risk margin is based on non-market risk.

(i) (2 points) Calculate the required capital at time 0. Show all work.

(ii) (2 points) Calculate the technical provision at time 0. Show all work.

### Explanation

(i)

$$\text{BSCR before operational risk}=\sqrt{C_{Market}^2+C_{LT}^2+2\times C_{Market}\times C_{LT}\times Corr(C_{Market},C_{LT})}$$

$$\sqrt{40^2+10^2+2\times40\times10\times0.125}=42.43$$

Operational risk = BSCR before operational risk × Operational risk charge (%) = 42.43 × 2% = 0.85

BSCR = BSCR before operational risk + Operational risk = 42.43 + 0.85 = 43.27

BSCR at 175% = BSCR × 175% = 43.27 × 175% = 75.73

(ii) Required capital (exc. Market) as % of BEL:

$$\frac{C_{LT}\times(1+\text{Operational risk charge (\%)})}{\text{BEL at time 0}}=\frac{10\times(1+2\%)}{900}=1.13\%$$

Required capital (exc. Market) = Required capital as % of BEL × BEL

| | Time 0 | Year 1 | Year 2 | Year 3 | Year 4 |
|---|---|---|---|---|---|
| Required capital (exc. Market) | 1.13% × 900 = 10.2 | 9.07 | 8.16 | 6.35 | 3.85 |

CoC Rate = 6% (prescribed)

$$RM=CoC\times\sum_t\frac{SCR(t)}{(1+r(t+1))^{t+1}}$$

Where:

- CoC denotes the Cost-of-Capital rate;
- SCR(t) denotes the Solvency Capital Requirement after t years;
- r(t + 1) denotes the basic risk-free interest rate for the maturity of t + 1 years.

The basic risk-free interest rate (r(t+1)) shall be chosen in accordance with the currency used for the financial statements of the insurance and reinsurance undertaking.

$$\text{RM at time 0}=10.2+\frac{9.07}{1+4.5\%}+\frac{8.16}{(1+4.5\%)^2}+\frac{6.35}{(1+4.5\%)^3}+\frac{3.85}{(1+4.5\%)^4}=2.02$$

Technical Provision at time 0 = RM at time 0 + BEL at time 0 = 2.02 + 900 = 902.02

> [!note] Editor's note
> The line for the risk margin leaves out the 6% cost of capital and one year of discounting. In full it is $6\% \times \left(\frac{10.2}{1.045} + \frac{9.07}{1.045^2} + \frac{8.16}{1.045^3} + \frac{6.35}{1.045^4} + \frac{3.85}{1.045^5}\right) = 2.02$.

### Examiner Report

This part of the question tested the candidates' understanding of how to calculate Bermuda's capital requirements using a specified correlation matrix. Candidates either understood the requirements and earned nearly full credit or struggled significantly and earned little credit.
