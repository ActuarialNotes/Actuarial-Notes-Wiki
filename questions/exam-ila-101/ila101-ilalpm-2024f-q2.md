---
id: "ila101-ilalpm-2024f-q2"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Annuity Contract"
learning_objective: "Individual Life and Annuity Product Design and Pricing"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Annuity+Contract
  - Concepts/Embedded+Option
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:03b745af5bd34d1c2d9fae73451ef7be71e4706c97fe5da4adacaaa352ea7a17
  sources:
    - "ILA101 Questions, Fall 2024 LPM Question 2, p.153-156, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Fall 2024 LPM Question 2, p.278-282, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
    - "https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-excel.xlsx, tab F24 2(c) Sol, sha256:96c2a613217a6f01451009891dbc616898ad5c3ea08ae869b35625dfcc36833c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2024f-q2.md
---

SLAC Life offers a Registered Index-Linked Annuity (RILA) product with a 1-year term crediting structure, featuring a 10% buffer rate and a 15% cap rate on the S&P 500 index. SLAC sets these rates once a month.

SLAC has previously outsourced the hedging of the RILA product to an external firm due to small production and is setting up a hedging program internally to support anticipated growth.

## Part a (3 points)

(i) Describe two potential challenges SLAC will face in implementing effective hedging strategies.

(ii) Describe the hedge position(s) SLAC may or would need to take to fully immunize market risk under each of the following:

- The crediting structure being currently offered
- A 10% floor instead of the buffer

### Explanation

(i)

1. One challenge to SLAC for implementing an effective hedging strategy is operational complexity. Implementing and managing a hedging strategy requires sophisticated systems and expertise, which may pose challenges for smaller insurance companies or those with limited resources like SLAC.

2. Another challenge for SLAC would be counterparty risk. There is heavy reliance on counterparties for executing option trades. This exposes SLAC to counterparty risk, particularly in volatile market environments or during periods of financial instability.

(ii) To achieve the current 15% cap and 10% buffer structure, SLAC would need to:

- Buy at-the-money call option
- Sell 15% (cap) out-of-the-money call option
- Sell 10% (buffer) out-of-the-money put option

To achieve a structure of 15% cap and 10% floor, SLAC would need to:

- Buy at-the-money call option
- Sell 15% (cap) out-of-the-money call option
- Sell at-the-money put option
- Buy 10% (floor) out-of-the-money put option

### Examiner Report

Commentary listed underneath question component.

Candidates performed well in this section. For part (i), some candidates were not able to provide challenges specific to SLAC for implementing a hedging strategy. Partial marks were given for correct challenges identified without explanation. Candidates identifying that SLAC's small size makes it challenging to achieve economies of scale for hedge trades also received credit. For part (ii), most candidates were able to correctly identify the call and put option combinations needed to hedge SLAC's position for each RILA structure.

## Part b (3 points)

Critique the following statements from the SLAC pricing report:

A. SLAC is required to perform an interim value calculation on RILA contracts only to determine the death benefit and annuitization amount at any time.

B. The market value approach to the interim value calculation is preferable because it provides a method that is easier for advisors, contract holders, and regulators to understand. However, because of its simplicity it maximizes the volatility in financial statements of the company.

C. The interim value lock feature can either automatically lock a prespecified target interim value set when the contract is issued or give an option to the contract holder to manually lock the interim value as of the last market close.

D. There is no risk to SLAC to offer a value lock feature since all the information is known regarding the timing or target of the interim value to lock.

### Explanation

A) This statement is incorrect.

SLAC is required to include an interim value calculation to determine the death benefit, withdrawal amount, annuitization amount, or surrender value at any time other than the start date and end date of an index term. They also require an interim value calculation due to the risk of potential mismatches between the account value and the option portfolio within an index term.

B) This statement is incorrect.

The market value approach to the interim value calculation is preferred by regulators and minimizes insurance company balance sheet volatility compared to the pro-rata approach. The pro-rata approach is less complicated and easier to explain to advisors and contract holders.

C) This statement is partially correct.

The interim value lock feature can either be automatic or manual.

The automatic lock is based on a target interim value, which can be reset after issue if a lock has not already taken effect. If the closing interim value hits the target, the lock is automatically invoked and cannot be changed.

The contract holder can elect a manual lock during the index term on any day other than the anniversary to lock in the day's interim value as of the market close. A manual lock cannot happen at previous day's market close.

D) This statement is incorrect.

SLAC is exposed to hedging risk. Once a lock is invoked, the hedging needs to be readjusted to reflect the new floor. The use of options requires expertise in hedging, investments, asset liability management, and contract design. Other risks, such as administration risk and operational risk, would still remain.

### Examiner Report

Most candidates were able to identify the valid and invalid statements for this question. Candidates earned full credit by critiquing each statement, explaining its correctness or identifying inaccuracies and providing corrections or clarifications where necessary.

## Part c (3 points)

You are given the following information for four policies:

| Policy | Product Type | Investment Option |
|---|---|---|
| 1 | Fixed Indexed Annuity | 70% participation strategy only, annual point-to-point |
| 2 | Variable Annuity | 100% index fund |
| 3 | Fixed Indexed Annuity | 4% cap, annual point-to-point |
| 4 | Registered Index-Linked Annuity | 15% cap and 10% buffer, annual point-to-point |

All investment options are tied directly to the S&P 500 Index

Assume no charges

| Year | S&P 500 Index |
|---|---|
| 0 | 1,000 |
| 1 | 1,160 |
| 2 | 1,200 |
| 3 | 1,085 |
| 4 | 1,130 |
| 5 | 900 |

Calculate the account value progression through the end of year 5 for each of the four policies, assuming an initial deposit of 1,000. Show all work.

### Explanation

From the SOA's solutions workbook, tab *F24 Question 2 (c) Sol*:

| Year | S&P 500 Index | Index Return |
|---|---|---|
| 0 | 1,000 |  |
| 1 | 1,160 | 16.00% |
| 2 | 1,200 | 3.45% |
| 3 | 1,085 | -9.58% |
| 4 | 1,130 | 4.15% |
| 5 | 900 | -20.35% |

| Year | Fixed Indexed Annuity | Variable Annuity | Fixed Indexed Annuity | Registered Index-Linked Annuity |
|---|---|---|---|---|
| 0 | 1,000 | 1,000 | 1,000 | 1,000 |
| 1 | 1,112 | 1,160 | 1,040 | 1,150 |
| 2 | 1,139 | 1,200 | 1,076 | 1,190 |
| 3 | 1,139 | 1,085 | 1,076 | 1,190 |
| 4 | 1,172 | 1,130 | 1,119 | 1,239 |
| 5 | 1,172 | 900 | 1,119 | 1,111 |

### Examiner Report

Candidates generally did well on this part. Candidates who correctly applied participation rates, caps, buffers, and floors and demonstrated the difference between annuity product mechanics received full credit. Candidates that only calculated the rates but not the account values received partial credit.

For policy 1, some candidates failed to apply the 70% participation rate correctly, while other candidates incorrectly applied a cap or floor.

Candidates did well calculating the account value progression for Policy 2.

For policy 3, some candidates failed to correctly apply the cap, while other candidates incorrectly applied the participation rate from policy 1.

For policy 4, some candidates failed to apply the cap and buffer correctly, while other candidates incorrectly applied the participation rate from policy 1.
