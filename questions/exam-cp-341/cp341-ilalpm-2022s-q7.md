---
id: "cp341-ilalpm-2022s-q7"
exam: "Exam CP-341"
originally_exam: "Exam ILALPM"
topic: "Yearly Renewable Term Reinsurance"
learning_objective: "Types of Reinsurance Arrangements and Methods"
difficulty: hard
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Yearly+Renewable+Term+Reinsurance
  - Concepts/Coinsurance+Reinsurance
  - Concepts/Financial+Statements
  - Concepts/Credit+for+Reinsurance
  - Concepts/Risk+Transfer
points: 11
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:3d25c674dcb7a65f0dea8f223a7e7616425a1f992f36165d88ea91ad984785f1
  sources:
    - "Exam CP 341 curated past exam questions and solutions, p.84-89, sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-341/cp341-ilalpm-2022s-q7.md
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

## Part a

Propose an appropriate type of reinsurance for AWL Life. Justify your answer.

### Explanation

Indemnity reinsurance is an appropriate option for AWL Life.

- If the subject business generates gains over the long term and incurs little upfront costs, under indemnity reinsurance, gains can be amortized over future years while losses can be recognized immediately, this type of reinsurance can lock in some level of future profits and may therefore be more favorable for AWL Life.
- Since AWL Life has an existing agency force selling similar products, indemnity reinsurance is preferred; it allows AWL Life to continue utilizing existing agency forces to sell similar products.
- Indemnity reinsurance is a quicker process and allows recapture with relative ease; if AWL Life is looking to recapture the block of business at a future date, indemnity reinsurance is preferred.

## Part b

For the proposed reinsurance transaction.

(i) Calculate the premium per thousand on a Yearly Renewable Term basis, if AWL Life expects to increase total capital by at least 20%. Show all work, using the financial statements in Excel.

(ii) Calculate the ceding percentage on a Modified Coinsurance basis if ONA Re is unwilling to accept a reduction in capital of more than 20%. Show all work, using the financial statements in Excel.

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

Reinsurance allowance for expense allowance= Modco Premium × expense

allowance% = Modco premium × 90%

ModCo Adjustment = Reserve Increase × Mod-Co Ceding%

ModCo adjustment is a "benefit" item, not a "revenue" item or an "expense" item for ONA Re; there is no interest on prior period reserve in the ModCo adjustment because this is a new transaction, interest is paid at the beginning of the year, and prior period reserve is 0 for ONA Re

Unlike YRT or Coinsurance, the ceded reserve is not a liability item for ONA Re's, AWL Life maintains the entire reserve balance, instead, the reserve increase is funded by the ModCo adjustment

To allow ONA Re life to meet its post-transaction capital requirement: maximum of 20% decrease in capital, the total capital has to decrease from \$3,600 to \$2,880 (3,600 × 80% = 2,880)

Use goal seeker to solve for Mod-Co Ceding% to be 97.8%

### Examiner Report

The question asked candidates to construct financial statements to evaluate and analyze two basic reinsurance methods – YRT and Mod-co. Candidates generally did not perform well on this question. Many candidates could not demonstrate how YRT or Mod-co work. Some of the common mistakes included the following:

- Not using Terminal reserve in the NAR calculation under YRT transaction
- Not calculating reinsurance allowance for premium under Mod-co transaction
- Not applying ceding% on Mod-co premium
- Treat Mod-co ceded reserve as a liability for ONR Re

Candidates that got incorrect value for early steps were still given full credit for later steps as long as the methodology in later steps was correct. Candidates also received full credit for the correct calculation whether they assumed the face amount was denominated in units or thousands of units.

Full Income Statement and Balance Sheet are shown in the Excel. Only major steps are listed below. All numbers are in thousands

## Part c

Critique the following statement:

The block of business contains flexible premium universal life products. After examining the significant risks of the business, ONA Re agreed to provide surplus relief to AWL Life for the next year. Under the surplus relief treaty, all underlying assets backing the liabilities will be transferred from AWL Life to ONA Re, and the appropriate amount of reserve credit will be provided to AWL Life.

### Explanation

- Under the Life & Health Reinsurance Agreement Model Regulation, the treaty does not appear to transfer adequate amount of risk, and is short-term in nature, hence reserve credit may be denied.
- It is appropriate for ONA Re to examine all significant risks of the subject block of business, however, flexible premium universal life products possess more than asset risk, mortality and lapse are also significant risks that need to be considered.
- Transferring the assets backing the liabilities only partially legitimates the treaty, in order for AWL Life to receive the desired amount of reserve credit, mortality and lapse risks must also be transferred.
- Surplus relief treaties that are short-term in nature may be viewed as illegitimate under Life & Health Reinsurance Agreement Model Regulation.

### Examiner Report

This question tests candidates' understanding of the Life & Health Reinsurance Agreement Model Regulation and identify all risks that are significant for flexible premium universal life products. Most candidates understood that in order to receive reserve credit, all significant risks have to be transferred, but they failed to identify that the treaty cannot be on temporary basis just for next year.
