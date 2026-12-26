---
id: "f2fie-an-215"
exam: "Exam F2FIE"
topic: "Caplet Volatility"
learning_objective: "Advanced option pricing"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Caplet+Volatility
  - Concepts/Black's+Model
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:c52bfd5fdfe4995098b1ff4a205458e4f242b87b946f7ca37eaa78775235fe85
  sources:
    - "Haugh, Market Models, sha256:659cf486dc8fcd226c99d8f660388362cee0baa0e7f89728ebfe08a55d856a54 — http://www.columbia.edu/~mh2078/market_models.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-215.md
---

Caps on a one-year floating rate have a strike of 3.50% and a notional of \$10 million. Payments are made a year after each rate is set. The market gives:

| Caplet | Rate set in | Forward rate | Discount factor to payment |
| :--- | :--- | ---: | ---: |
| 1 | 1 year | 3.4188% | 0.936 |
| 2 | 2 years | 3.6545% | 0.903 |

A cap holding only caplet 1 is quoted at a volatility of 24%. A cap holding both caplets is quoted at a flat volatility of 27%.

You may use a spreadsheet.

## Part a (3 points)

Calculate the prices of the two caps.

### Answer

About \$27,280 and \$87,300

### Explanation

With Black's formula each caplet is worth ${}10{,}000{,}000 \times P \times [F\,N(d_1) - K\,N(d_2)]$.

- Caplet 1 at 24%: \$27,275. This is the price of the first cap.
- Caplet 1 at 27%: \$31,103
- Caplet 2 at 27%: \$56,194
- The second cap is worth ${}31{,}103 + 56{,}194 = \$87{,}297$.

## Part b (2 points)

Find the spot volatility of caplet 2.

### Answer

About 29.2%

### Explanation

Caplet 1 must have the same price in both caps. Caplet 2 is therefore worth ${}87{,}297 - 27{,}275 = \$60{,}022$. Black's formula gives that price at a volatility of 29.2%.

The flat 27% is a kind of average. Caplet 1 is below it, so caplet 2 has to be above it.

## Part c (2 points)

A Hull-White model fitted to these caps has a volatility parameter of 0.95%. A manager asks why it is so far below 24% to 29%. Explain, and describe a proper comparison.

### Explanation

**Sample answer**

The two numbers have different units. The Hull-White parameter is the volatility of the short rate in percentage points a year. Black's volatility is a proportion of a forward rate. As a rough check, a volatility of 27% of a rate of 3.5% is about 0.95 percentage points, so the numbers are of the same size.

For a proper comparison, price each caplet with the Hull-White model and solve Black's formula for the volatility that gives that price. The result can be set against the 24% and 29.2%.

**What earns credit:** the difference in units, and comparison through the price of the same caplet.

Source: Haugh, [*Market Models*](http://www.columbia.edu/~mh2078/market_models.pdf), on caplets and implied volatility. The figures are the solution's own.
