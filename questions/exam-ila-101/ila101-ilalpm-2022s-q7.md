---
id: "ila101-ilalpm-2022s-q7"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Reinsurance Transaction"
learning_objective: "Introduction to Assets and Risk Management"
difficulty: hard
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Reinsurance+Transaction
  - Concepts/Capital+Management
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a5eb77b7dc3de731303b751ef3c68a8b01d62a868056d4d6da1e684ed2151334
  sources:
    - "ILA101 Questions, Spring 2022 LPM Question 7, p.74-77, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Spring 2022 LPM Question 7, p.140-144, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2022s-q7.md
---

AWL Life would like to improve its capital position through a reinsurance transaction of a certain block of business. The block of business generates gains over the long term and incurs little upfront costs. AWL Life has an existing agency force selling similar products and intends to recapture this block of business at a future date.

AWL Life identified ONA Re as a reinsurance partner and a contract is currently under negotiation. Both parties are open to explore different reinsurance methods, however, both parties also possess specific post-transaction capital requirements.

You are given:

- Investment income and interest are paid at the beginning of the year
- No claims or surrenders during the year
- There are no income taxes

**Assumptions for the Block of Business**

| Face amount | 5,000 |
|---|---|
| Premium tax | 2.5% |
| Direct premium per thousand | 0.95 |
| Commissions | 80% |
| Terminal reserve | 250 |
| Reserve at time 0 | 100 |
| Reserve at time 1 | 850 |

**Proposed Reinsurance Transaction Assumptions**

| | |
|---|---|
| Yearly Renewable Term retention | 10% |
| Yearly Renewable Term mean reserve per thousand | 0.14 |
| Modified Coinsurance interest rate | 5% |
| Modified Coinsurance expense allowance | 90% |
| Modified Coinsurance premium per thousand | 0.80 |
| AWL Life | |
| Initial surplus | 1,500 |
| Investment return | 17% |
| Underwriting expenses | 300 |
| Maintenance costs | 50 |
| ONA Re | |
| Initial surplus | 3,000 |
| Investment return | 20% |
| Underwriting expenses | 270 |
| Maintenance costs | 10 |

*Part (c) is no longer on this exam and left out.*

## Part a (2 points)

Propose an appropriate type of reinsurance for AWL Life. Justify your answer.

### Explanation

Indemnity reinsurance is an appropriate option for AWL Life.

- If the subject business generates gains over the long term and incurs little upfront costs, under indemnity reinsurance, gains can be amortized over future years while losses can be recognized immediately, this type of reinsurance can lock in some level of future profits and may therefore be more favorable for AWL Life.
- Since AWL Life has an existing agency force selling similar products, indemnity reinsurance is preferred; it allows AWL Life to continue utilizing existing agency forces to sell similar products.
- Indemnity reinsurance is a quicker process and allows recapture with relative ease; if AWL Life is looking to recapture the block of business at a future date, indemnity reinsurance is preferred.

## Part b (7 points)

(LO 5e) For the proposed reinsurance transaction.

i. (3 points) Calculate the premium per thousand on a Yearly Renewable Term basis, if AWL Life expects to increase total capital by at least 20%. Show all work, using the financial statements in Excel.

ii. (4 points) Calculate the ceding percentage on a Modified Coinsurance basis if ONA Re is unwilling to accept a reduction in capital of more than 20%. Show all work, using the financial statements in Excel.

### Explanation

(i) AWL Life

Without Reinsurance

Gross Premium = face amount × direct premium per thousand

=5,000 × 0.95= 4,750

Investment Income from Surplus = initial Surplus × investment return

= 1,500 × 17% = 255

Total Revenue = Premium + Investment Income = 4,750 + 255= 5,005

Reserve Increase = time 1 reserve – time 0 reserve = 850 – 100 =750

Commission = Gross premium × commission%=4,750 × 80%= 3,800

Premium tax = Gross Premium × Premium tax% = 4,750 × 2.5%=119

Expense = Commission + Underwriting expenses + maintenance + premium tax

= 3,800 + 300 + 50 + 119 = 4,269

Net Income = Revenue – Reserve Increase – Expense

= 5,005 – 750 – 4,269 = (14)

Total capital = Initial Surplus + Net Income = 1,500 – 14 = 1,486

With YRT Reinsurance

NAR for YRT =(Face amount-Terminal Reserve) × (1-Retention%)

=(\$5,000-\$250) × (1-10%)=\$4,275

Ceded Premium = YRT NAR × YRT Premium per thousand

Ceded reserve = YRT NAR × Yearly Renewable Term mean reserve per thousand

= 4,275 × 0.14= 599

Reinsurance allowance = Ceded Premium × Premium tax

= ceded premium × 2.5%

To allow AWL life to meet its post-transaction capital requirement: minimum of 20% increase in capital, the total capital has to increase from \$1,486 to \$1,784 (1,486 × 120% = 1,784)

Use goal seeker to solve for YRT premium per thousand to be 7.2%

(ii) ONA Re

Without Reinsurance

Investment Income from Surplus = Initial Surplus × investment return

= 3,000 × 20% = 600

Total Revenue = Investment Income = 600

Net Income = 600

Total capital = Initial Surplus + Net Income = 3,000 + 600 = 3,600

With Mod-co Reinsurance

ModCo premium = Face amount × Mod-Co Premium × Mod-Co Ceding%

=5,000 × 0.8 × Mod-Co Ceding%

Reinsurance allowance for Premium tax= Modco Premium × Premium tax

= ModCo premium × 2.5%

Reinsurance allowance for expense allowance= Modco Premium × expense allowance% = Modco premium × 90%

ModCo Adjustment = Reserve Increase × Mod-Co Ceding%

ModCo adjustment is a "benefit" item, not a "revenue" item or an "expense" item for ONA Re; there is no interest on prior period reserve in the ModCo adjustment because this is a new transaction, interest is paid at the beginning of the year, and prior period reserve is 0 for ONA Re

Unlike YRT or Coinsurance, the ceded reserve is not a liability item for ONA Re's, AWL Life maintains the entire reserve balance, instead, the reserve increase is funded by the ModCo adjustment

To allow ONA Re life to meet its post-transaction capital requirement: maximum of 20% decrease in capital, the total capital has to decrease from \$3,600 to \$2,880 (3,600 × 80% = 2,880)

Use goal seeker to solve for Mod-Co Ceding% to be 97.8%

### Examiner Report

Commentary listed underneath question component.

The question asked candidates to construct financial statements to evaluate and analyze two basic reinsurance methods – YRT and Mod-co. Candidates generally did not perform well on this question. Many candidates could not demonstrate how YRT or Mod-co work. Some of the common mistakes included the following:

- Not using Terminal reserve in the NAR calculation under YRT transaction
- Not calculating reinsurance allowance for premium under Mod-co transaction
- Not applying ceding% on Mod-co premium
- Treat Mod-co ceded reserve as a liability for ONR Re

Candidates that got incorrect value for early steps were still given full credit for later steps as long as the methodology in later steps was correct. Candidates also received full credit for the correct calculation whether they assumed the face amount was denominated in units or thousands of units.

Full Income Statement and Balance Sheet are shown in the Excel. Only major steps are listed below. All numbers are in thousands
