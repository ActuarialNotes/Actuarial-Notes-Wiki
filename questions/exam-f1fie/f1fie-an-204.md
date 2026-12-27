---
id: "f1fie-an-204"
exam: "Exam F1FIE"
topic: "Government Bond"
learning_objective: "Fixed-income securities"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Government+Bond
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:6a3043f5c1cc4d23f664bd1445816f1af4888b6ab548eff7b8852128c50036c3
  sources:
    - "Bank of Canada, Calculation of the Clean Price of a Bond, p. 1, sha256:f70b78eac8c75adc9556da14d6594b89de73c156332dcc8e9ea5b9f1bb34f6ff — https://www.bankofcanada.ca/wp-content/uploads/2010/07/cal_clean_price.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-204.md
---

An insurer holds Government of Canada bonds as the most liquid part of its fixed-income portfolio.

## Part a (2 points)

One holding is a bond with a 4.5% coupon paid semi-annually. It is in its last coupon period. Settlement is 61 days after the last coupon and 121 days before maturity, and the bond's yield is 3.10%. The Bank of Canada's money-market convention for a bond with six months or less to maturity uses simple interest on a 365-day year.

Calculate the accrued interest, the settlement price and the clean price for a face value of 100.

### Answer

Accrued interest 0.75, settlement price 101.21, clean price 100.46

### Explanation

One payment remains, the final coupon of ${}2.25$ with the principal of ${}100$.

- Settlement price: $\dfrac{102.25}{1 + 0.031(121/365)} = 101.21$.
- Accrued interest: ${}4.5(61/365) = 0.75$.
- Clean price: ${}101.21 - 0.75 = 100.46$.

## Part b (2 points)

A 2-year Government of Canada bond with a 4.2% semi-annual coupon trades at 101.55 just after a coupon. Zero-coupon claims on the same government, made by separating the payments of other bonds, trade at these prices for 1 of face value:

| Months | 6 | 12 | 18 | 24 |
| :--- | ---: | ---: | ---: | ---: |
| Price | 0.9850 | 0.9695 | 0.9535 | 0.9370 |

Determine whether a dealer can earn a riskless profit, and calculate it for a face value of $\$10$ million before costs.

### Explanation

The bond's payments sold separately are worth

$$2.1(0.9850 + 0.9695 + 0.9535 + 0.9370) + 100(0.9370) = 101.77$$

That is ${}101.7745 - 101.55 = 0.2245$ more than the bond costs. The dealer buys the bond, separates its payments and sells each one. The profit is ${}0.2245\% \times \$10{,}000{,}000 = \$22{,}450$. Buying the bond pushes its price up and selling the separate payments pushes theirs down until the gap is no more than the cost of trading.

## Part c (2 points)

A colleague says that these bonds are riskless, so the insurer can't lose on them. Assess this statement.

### Explanation

The statement is right about default and wrong about the rest.

- The bonds are direct obligations of the federal government in its own currency, so default risk is treated as nil.
- Their prices fall when yields rise. A holder who sells before maturity can lose, and a long bond loses more.
- The payments are fixed in dollars, so unexpected inflation reduces what they buy.
- Coupons may have to be reinvested at lower yields.

For an insurer the risk depends also on its liabilities. A bond whose payments match a liability can be held to maturity, and its price changes are then offset by those of the liability.

Source: Bank of Canada, [*Calculation of the Clean Price of a Bond in a Cash Management Bond Repurchase Operation*](https://www.bankofcanada.ca/wp-content/uploads/2010/07/cal_clean_price.pdf), for the formulas in part a. The figures are illustrative.
