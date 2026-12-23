---
id: "ila101-ilalpm-2023f-q2"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Annuity Contract"
learning_objective: "Individual Life and Annuity Product Design and Pricing"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Annuity+Contract
  - Concepts/Profit+Testing
  - Concepts/Embedded+Option
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d4ad720645513ca22d798d07f7f5a7b014c12e2f968e35e5e3aefd04e21f68b7
  sources:
    - "ILA101 Questions, Fall 2023 LPM Question 2, p.119-121, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Fall 2023 LPM Question 2, p.222-226, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2023f-q2.md
---

You are given the following for AMO Life Insurance Company's Registered Index-Linked Annuity (RILA) product:

RILA Rate sheet:

| Crediting Option | Term | Index | Crediting Structure | Cap | Floor | Buffer |
|---|---|---|---|---|---|---|
| RILA-A | 1 Year | S&P 500 | Cap with Buffer | 15% | | 10% |
| RILA-B | 1 Year | S&P 500 | Cap with Floor | 18% | 10% | |
| RILA-C | 3 Year | S&P 500 | Cap with Buffer | 40% | | 10% |

*Part (c) was deemed defective by the SOA, which published no answer to it, and is left out.*

## Part a (2 points)

You are given:

S&P 500 Annual Index Returns

| Year | Return |
|---|---|
| 1 | -15% |
| 2 | 35% |
| 3 | -5% |

At the end of each term, the same crediting option is chosen for the following term and the same rates are available.

(i) Determine which RILA crediting option will have the highest cumulative return at the end of 3 years. Show all work.

(ii) Determine which RILA crediting option will have the lowest cumulative return at the end of 3 years. Show all work.

### Explanation

We need to calculate the cumulative returns for each contract:

RILA-A has one-year terms, so returns are adjusted for the buffer and cap at the end of each year.

For year 1 the -15% return on the S&P 500 index results in a -15+10=-5% return for RILA-A due to its buffer.

For year 2 the +35% return on the S&P 500 index results in a 15% return for RILA-A due to its cap.

For year 3 the -5% return on the S&P 500 index results in 0% return for RILA-A due to its buffer.

Accumulating: (1-0.05)\*(1+0.15)\*(1+0) – 1 = 9.25%

RILA-B has one-year terms, so returns are adjusted for the floor and cap at the end of each year.

For year 1 the -15% return is floored at -10%.

For year 2 the +35% return is capped at +18%.

For year 3 the -5% return is unaffected by either the floor or cap.

Accumulating: (1-0.10)\*(1+0.18)\*(1-0.05) – 1 = 0.89%.

RILA-C has three-year terms, so returns are only adjusted at the end of each three years.

Calculate the raw three year return of the S&P 500 first:

(1-0.15)\*(1+0.35)\*(1-0.05) – 1 = 9.01%

Neither the cap nor the buffer is triggered by the three-year S&P 500 return, and thus RILA-C has a 9.01% cumulative return.

RILA-A has the highest return and RILA-B has the lowest return

### Examiner Report

Part (a) of this question tested candidates' application of their knowledge on the following Registered Index-Linked Annuity (RILA) product features:

1. Caps

2. Buffers

3. Floors

4. Term Lengths

Part (b) tested candidates' application of their knowledge of hedge costs, both for RILAs and Fixed Indexed Annuities (FIAs).

For both RILA-A and RILA-C some candidates did not seem to understand that a buffer only eliminates the first x% of a loss. For example, for RILA-A the year 3 loss of 5% becomes a 0% gain, not a 5% gain.

For RILA-B some candidates misunderstood the convention that "floor of 10%" means here that the loss for the term will not exceed 10% and not that the gain is floored at 10%. Candidates who applied the logic correctly received most of the credit for their answers on this part of the question.

For RILA-C some candidates failed to understand the significance of the three-year term, that the cap and buffer are applied only at the end of the term and not on an annual basis.

## Part b (4 points)

You are given the following pricing data for a Fixed Indexed Annuity (FIA):

- FIA crediting option has no cap but has a participation rate
- S&P 500 index level at time of pricing: 4,000
- Option costs (as a percentage of notional amount):

| Strike Price | Put Cost | Call Cost |
|---|---|---|
| 3,400 | 2.7% | 19.3% |
| 3,600 | 3.4% | 16.4% |
| 3,800 | 4.6% | 12.5% |
| 4,000 | 5.9% | 9.0% |
| 4,200 | 7.7% | 6.4% |
| 4,400 | 9.7% | 4.0% |
| 4,600 | 12.1% | 2.0% |

Calculate the participation rate of the FIA crediting options that will result in the static hedging cost being equal to the RILA-A crediting option. Show all work.

### Explanation

RILA-A has a 15% cap and a 10% buffer. This means the company is on the hook for returns up to 15% but not beyond 15%, and that the company can pass losses beyond 10% but not before 10% to the contract holder. Therefore, the company can effectively hedge the RILA-A returns with the following combination of options:

1. Base: Buy a call option with a strike at the initial index level of 4,000

2. Cap: Sell a call option with a strike at the cap, 1.15 \* 4,000 = 4,600

3. Buffer: Sell a put option with a strike at the buffer, 0.90 \* 4,000 = 3,600

Referring to the table, the net cost is then 9.0% for the base minus 2.0% for the cap minus 3.4% for the buffer, 9.0% - 2.0% - 3.4% = 3.6%

For the FIA we thus set the hedge cost to 3.6%. Since this FIA is using a participation rate crediting mechanism, the hedge cost equals the cost of the ATM call option times the participation rate. In other words, 3.6% equals 9.0% times the participation rate. Therefore, the participation rate is 3.6 / 9.0 = 40%.

### Examiner Report

Many students struggled to apply the formula for the hedging costs for RILA with a cap and buffer (At-The-Money (ATM) Call minus Out-of-The-Money (OTM) Call minus OTM Put). Many of these students failed to identify strike prices for the three option purchases.

Many students also tried to connect this question to part (a). Hedge costs for a static hedge generally are incurred at the time zero of the term, while the returns described in part (a) occur over a three-year period.

Many students also missed that the FIA in part (b) does not have a cap. It only has a participation rate. While participations rates and caps are not necessarily mutually exclusive, the stem to the question was explicit that there was no cap on the FIA.

Candidates were given some credit when they correctly calculated the costs of the RILA hedge alone. They also earned some credit when they calculated a participation rate for the FIA based on the appropriate cost of the ATM call option and an inaccurate RILA hedge cost.
