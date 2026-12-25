---
id: "f1fie-an-012"
exam: "Exam F1FIE"
topic: "Security (Finance)"
learning_objective: "Principal terms"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Security+(Finance)
  - Concepts/Bond+Price
answer: "1963000"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-c
  content_hash: sha256:b3a86b1c3bea1a5ae3505042c78e8c207d19ecc1cb39bdddc355ef75988b020a
  sources:
    - "CALCULATION OF THE CLEAN PRICE OF A BOND IN A CASH MANAGEMENT BOND REPURCHASE OPERATION, p.1, sha256:f70b78eac8c75adc9556da14d6594b89de73c156332dcc8e9ea5b9f1bb34f6ff — https://www.bankofcanada.ca/wp-content/uploads/2010/07/cal_clean_price.pdf"
    - "Bonds | FINRA.org, buying and selling bonds; accrued interest, sha256:d6ac3165ca76e8a0e77c22e1e65bcf942af72c8825f63ee8125c2d9b1ccd371a — https://www.finra.org/investors/investing/investment-products/bonds"
    - "Bid Price | Investor.gov, definition, sha256:d48b6893e751222be1695bbcf429218587b1969e3a2c032daf5c5cf9d4e9d172 — https://www.investor.gov/introduction-investing/investing-basics/glossary/bid-price"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-012.md
---

An insurer buys bonds with a face value of \$2,000,000 from a dealer. The bonds pay a coupon of 4.8% a year in two half-yearly payments. The last coupon was paid 2 months ago. The dealer's quote, per 100 of face value and without accrued interest, is 97.05 bid and 97.35 ask.

Calculate the amount the insurer pays, in dollars. Count months as equal.

## Explanation

The insurer buys at the ask price and adds the interest earned since the last coupon.

$$\text{Accrued interest} = \frac{4.8}{2} \times \frac{2}{6} = 0.80 \text{ per } 100$$

$$2{,}000{,}000 \times \frac{97.35 + 0.80}{100} = \mathbf{\$1{,}963{,}000}$$

**Common wrong entries**

- **1957000** uses the bid price, at which the dealer buys.
- **1947000** leaves out the accrued interest.
- **1995000** adds the whole coupon of 2.40.

Sources: Bank of Canada, *Calculation of the Clean Price of a Bond in a Cash Management Bond Repurchase Operation* ([note](https://www.bankofcanada.ca/wp-content/uploads/2010/07/cal_clean_price.pdf)), for the settlement price as the clean price plus accrued interest; FINRA, *Bonds* ([page](https://www.finra.org/investors/investing/investment-products/bonds)), for the buyer paying accrued interest to the seller. The figures are illustrative.
