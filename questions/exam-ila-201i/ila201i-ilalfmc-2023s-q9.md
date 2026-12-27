---
id: "ila201i-ilalfmc-2023s-q9"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "IFRS 17"
learning_objective: "International Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/IFRS+17
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f54389240b88d23d59595e5e29832d8a9285e1af6658516965b18c29020b4e6c
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 102–104, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 181–184, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
    - "SOA, ILA 201-I curated past exam workbook, tabs S23 Q9(c) Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2023s-q9.md
---

You have been asked to help determine the opening value of the CSM for your company as of January 1, 2022, for the transition to IFRS 17, using the fair value methodology.

## Part a (3 points)

(i) Describe the two commonly used approaches for determining the fair value of a block of contracts.

(ii) Explain how each of the two approaches can be used to determine the CSM at transition.

### Explanation

Adjusted Fulfilment Cash Flow Approach

- Fair value determined by adjusting fulfilment cash flows to reflect market participant perspective
- Adjustments can be made by a simple add-on, adjusting IFRS 17 assumptions and / or a cost of capital approach
- CSM = FV - FCF

Appraisal Value Approach

- Price established by a buyer to acquire a block of business
- Present value of inforce = PV(profits) - Cost of Capital
- CSM = PV(CoC) - PV(after tax profits in FCFs)

### Examiner Report

This question tests candidates' understanding of fair value approaches for the transition to IFRS17.

Candidates who understood the two approaches generally did well on this part of the question.

CSM = PV(CoC) - PV(after tax profits in FCFs) and CSM = PV(CoC) - PV(RA releases) were both accepted for the Appraisal Value Approach CSM.

## Part b (3 points)

Assess whether each of the following items should be reflected when determining the fair value of a group of contracts:

A. An outsourcing agreement with a third party which reduces the level of expected directly attributable maintenance expenses

B. A lapse assumption based on the most recent industry study

C. A mortality assumption based on a blend of the Company's internal data and the most recent industry study

D. A mortality improvement assumption based entirely on the Company's own internal methodology

Justify your response.

### Explanation

Expense synergy

- This arrangement is unique to the Company
- This should be adjusted to reflect the full level of expenses

Lapse assumption

- This is based on the industry experience
- No need to adjust

Mortality assumption

- Most companies will use a blend of industry and internal data
- Left to the judgement of the Company

Mortality Improvement

- Not reflective of market participant
- This should be adjusted to reflect a more current market view

### Examiner Report

This part of the question tested candidates' understanding of fair value of insurance contracts. Candidates confused fair value with considerations in assumption setting for new product development, and therefore, did not demonstrate adequate knowledge on this question.

## Part c (4 points)

You are provided with the following cash flow information for a group of contracts at the transition date (time period 0):

| Time period | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Best estimate cash flows | | 1,000 | 1,000 | 1,000 | 1,000 | 1,000 |
| Risk adjustment | | 25 | 25 | 25 | 25 | 25 |
| Non-Directly Attributable Expenses | | 50 | 50 | 50 | 50 | 50 |
| Target Capital | 1,500 | 1,000 | 800 | 600 | 300 | 0 |

You are given:

- IFRS 17 discount rate = 5%
- Hurdle rate = 10%
- Earned Rate on Surplus = 4%
- Tax rate = 25%
- Own Credit Risk = 0%

Determine the CSM at the transition date. Show all work.

### Explanation

At the transition date:

Best Estimate Liabilities (BEL) = PV (Best estimate cash flows @ IFRS 17 discount rate)

= \$4,329.48

Risk Adjustment (RA) = PV (Risk adjustment @ IFRS 17 discount rate) = \$108.24

Non-Directly Attributable Expenses = PV (Non-Directly Attributable Expenses @ IFRS 17 discount rate) = \$216.47

Adjusted fulfilment cash flows = BEL + RA + Non-Directly Attributable Expenses = \$4,654.19

Cost of Capital rate = Hurdle rate – Earned Rate on Surplus × (1 – Tax rate) = 10% - 4% × (1 – 25%) = 7%

Cost of Capital = Cost of Capital rate \* PV(Target Capital @ hurdle rate) = \$260.82

Profit Margin = Cost of Capital – PV (Risk adjustment @ hurdle rate) = \$260.82 – \$94.77 = \$166.05

Fair Value (FV) = Adjusted fulfilment cash flows + Profit margin = \$4,820.23

Fulfilment Cash Flows (FCF) = BEL + RA = \$4,437.71

CSM = FV – FCF = \$382.52

### Examiner Report

Candidates generally correctly calculated BEL, RA, FCF, and Cost of Capital rate. Common errors included not applying the appropriate rate for the present value calculation. Few candidates demonstrated sufficient understanding of adjusted FCF, profit margin, FV, and CSM calculation. Some candidates demonstrated knowledge of the CSM methodology but did not complete the calculations correctly.
