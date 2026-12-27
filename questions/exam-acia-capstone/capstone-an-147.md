---
id: "capstone-an-147"
exam: "Exam ACIA-CAPSTONE"
topic: "Mortgage Loan"
learning_objective: "A2. Financial mathematics"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Mortgage+Loan
points: 12
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:a5b7bd8fab44b18f954d8f0988189b6707089a32557d6fd816d1f7826899dcaf
  sources:
    - "Olivier, Business Math (LibreTexts), 13.4 Special Application: Mortgages, sha256:0d24d3611c7909a77ffa784d86ca176886638340f56418fafc467d0d9369b86b — https://math.libretexts.org/Bookshelves/Applied_Mathematics/Business_Math_%28Olivier%29/13%3A_Understanding_Amortization_and_its_Applications/13.04%3A_Special_Application_-_Mortgages"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-147.md
---

A Canadian home buyer takes a \$480,000 mortgage. The rate is fixed at 4.80% a year, compounded semi-annually, for a five-year term. The payments are level, monthly and at the end of each month, with a 25-year amortization period.

## Part a (3 points)

Calculate the monthly payment, to the nearest dollar.

### Answer

2737

### Explanation

- The monthly rate is ${}i = 1.024^{1/6} - 1 = 0.396058\%$.
- There are 300 payments, so ${}a_{\overline{300}|i} = \frac{1 - (1+i)^{-300}}{i} = 175.355$.
- The payment is ${}480{,}000/175.355 = 2{,}737.31$.

A payment of \$2,750 comes from ${}0.048/12$, which is the monthly rate for monthly compounding.

## Part b (3 points)

Calculate the balance at the end of the five-year term, to the nearest dollar.

### Answer

423489

### Explanation

With 240 payments left in the amortization period, the balance is ${}2{,}737.31\,a_{\overline{240}|i} = 423{,}489$. The borrower has repaid \$56,511 of principal and paid \$107,727 of interest.

## Part c (3 points)

The borrower renews the balance for a new term at 5.90%, compounded semi-annually, and keeps the original date on which the mortgage will be paid off. Calculate the new monthly payment, to the nearest dollar.

### Answer

2992

### Explanation

- The new monthly rate is ${}1.0295^{1/6} - 1 = 0.485730\%$.
- The payment is ${}423{,}489/a_{\overline{240}|} = 2{,}992.32$, an increase of 9.3%.

## Part d (3 points)

A colleague says, "A five-year fixed rate protects this borrower from interest rate risk." Assess the statement, and give one way the borrower could keep the payment at its old level on renewal.

### Explanation

**Sample answer**

- The statement holds only for the first five years. The balance at the end of the term is still 88% of the amount borrowed, and it is refinanced at whatever rate is offered then.
- The renewal in part c shows the risk that is left. A rise of 1.1 percentage points in the rate raises the payment by about \$255 a month.
- The borrower could extend the amortization period, at the cost of more interest in total. A lump-sum payment before renewal would also lower the balance the new payment has to repay.

Source: Olivier, [*Business Math: A Step-by-Step Handbook*](https://math.libretexts.org/Bookshelves/Applied_Mathematics/Business_Math_%28Olivier%29/13%3A_Understanding_Amortization_and_its_Applications/13.04%3A_Special_Application_-_Mortgages), section 13.4, on Canadian mortgages. The figures are the solution's own.
