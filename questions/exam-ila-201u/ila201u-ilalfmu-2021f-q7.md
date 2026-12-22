---
id: "ila201u-ilalfmu-2021f-q7"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Regulatory Capital"
learning_objective: "Capital Management"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Regulatory+Capital
  - Concepts/State+and+Federal+Insurance+Regulation
points: 5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:c11b35bb78678442a16b119d7b26e72ea2ed430849ec29db5e9be2b916ca245d
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2021f-q7.md
---

LGA Life is a US based insurer with a diverse book of business.

*Parts (b), (d) are no longer on this exam and left out.*

## Part a (1 point)

Describe how existing US capital standards differ from an International alternative such as Solvency II.

### Explanation

- US System is static formula and ratio-based whereas the European systems are dynamic and model-based
- US RBC takes a "one-size fits all" approach, Solvency II and Swiss Solvency Test can be geared to individual company characteristics
- US RBC omits some risks that can be quantified (operational and catastrophe)
- A model-based approach has the desirable attributes of compelling insurers to take a more forward-looking and comprehensive view
- Capital Calibration = RBC: VaR 95, Solvency II: VaR 99.5

### Examiner Report

This question tested the candidates' knowledge of U.S. and international capital standards.

Full credit was received if at least four of the differences below were described.

## Part c (4 points)

You are given the following information on LGA's Year End balance sheet entries:

| Assets | STAT | GAAP |
|---|---|---|
| Bonds | 112 | 117.60 |
| Mortgage Loans | 45 | 47.25 |
| Stocks | 30 | 30 |
| Stocks in Subsidiary | 10 | 10 |
| Cash | 15 | 15 |
| Premiums Due | 2 | 2 |
| Separate Account | 40 | 40 |

| Liabilities | STAT | GAAP |
|---|---|---|
| Term Life Reserves | 75 | 71.25 |
| Income Annuity Reserves | 120 | 114 |
| Claims Payable | 1 | 1 |
| Policyholder Dividends Payable | 4 | 2 |
| Separate Account Liabilities | 40 | 40 |
| AVR | 3 | 0 |
| IMR | 2 | 0 |

| Other Information | Values |
|---|---|
| Life Insurance Face Amount In Force | 900 |
| Policy Count | 3000 |
| Annual Premiums | 8 |
| Subsidiary RBC Amount | 2 |

| Aggregate RBC Factors | Factor |
|---|---|
| C1 – Bonds | 1% |
| C1 – Mortgages | 1.50% |
| C1 – Stocks | 30% |
| C1 – Cash | 0% |
| C2 – Life Insurance | 0.05% |
| C3 – Life Reserves | 1.54% |
| C3 – Annuity Reserves | 0.77% |
| C4 – Operational | 3.08% |
| Tax Rate | 21% |

Authorized Control Level Risk-Based Capital Formula:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ila201u-ilalfmu-2021f-q7-1.png)

Determine whether your company has triggered any regulatory action level. Show all work.

### Explanation

Calculate Statutory Surplus = Assets – Liabilities

Assets = sum of all Statutory Assets = 254

Liabilities = sum of all Statutory Liabilities = 245

Statutory Surplus = 254 – 245 = 9

Calculate Total Adjusted Capital (TAC) = Surplus + AVR + 1/2 Div Liab

TAC = 9 + 3 +0.5\*4 = 14

Calculate the Authorized Control Level (ACL)

C0 = Subsidiary RBC Amount = 2

C1o = 1%\*Bonds + 1.5%\*Mortgages = 1%\*112+1.5%\*45 = 1.795

C1cs = 30%\*Stocks = 9

C2 = 0.05%\*NAR = 0.05%\*(Face - Term Reserves)

= 0.05%\*(900-75) = 0.4125

C3a = 1.54%\*Term Reserves + 0.77%\*Annuity Reserves

= 1.54%\*75 + 0.77%\*120 = 2.079

C3b = 0

C3c = 0

C4a = 3.08%\*Annual Premium = 3.08%\*8 = 0.2464

ACL =

= 6.0267

RBC Ratio = TAC / ACL = 14 / 6.0267 = 232%

Regulatory Action Level = 200-300% = Trend Test Corridor

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ila201u-ilalfmu-2021f-q7-2.png)

| | Company must submit RBC action plan to |
|---|---|
| Company Action Level | 150-200% commissioner |

Commissioner works with insurer and an RBC

Regulatory Action Level 100-150%

actional plan

| | Commissioner can take control or any other steps |
|---|---|
| Authorized Control | 70-100% necessary |

Commissioner is mandated to take control of

Authorized Control &lt;70%

insurance company

### Examiner Report

Partial credit was received if the candidate identified the correct action level for the RBC ratio calculated. For example, if a candidate erroneously calculated an RBC ratio of 150%, but correctly identified the action level of regulatory action level, no credit was lost for the action level identification. The action level table below is for informational purposes and not required for full credit. Candidates in general correctly calculated several of the risk factors but incorrectly calculated the ACL formula.
