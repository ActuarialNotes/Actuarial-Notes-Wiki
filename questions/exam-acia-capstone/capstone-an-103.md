---
id: "capstone-an-103"
exam: "Exam ACIA-CAPSTONE"
topic: "Sinking Fund"
learning_objective: "A2. Financial mathematics"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Sinking+Fund
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:82a565efcb9a692002915934a87b0945858803cd0eebe367a90bef66a4de4588
  sources:
    - "Olivier, Business Math (LibreTexts), 14.4 Debt Retirement and Amortization, sha256:c557c2552d31b26baea9fbbf20e20d9d90c0e5020f25f4de469a91658f370045 — https://math.libretexts.org/Bookshelves/Applied_Mathematics/Business_Math_%28Olivier%29/14%3A_Bonds_and_Sinking_Funds/14.04%3A__Debt_Retirement_and_Amortization"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-103.md
---

A \$30,000 loan at an annual effective rate of 6.5% is being repaid by the sinking fund method over 6 years. The fund earns 3%, and interest and level deposits are paid at the end of each year.

Just after the fourth deposit, another lender offers 5%. The borrower would use the fund toward the old loan, borrow the rest at 5%, and repay the new loan with 5 level payments at the end of each year.

## Part a (2 points)

Calculate the amount of the new loan, in dollars to two decimal places.

### Answer

10596.65

### Explanation

- The deposit is ${}30{,}000/s_{\overline{6}|0.03} = 30{,}000/6.468410 = 4{,}637.93$.
- The fund holds ${}4{,}637.93 \times s_{\overline{4}|0.03} = 19{,}403.35$ after four deposits.
- The new loan is ${}30{,}000 - 19{,}403.35 = 10{,}596.65$.

## Part b (2 points)

Calculate the level payment on the new loan, in dollars to two decimal places.

### Answer

2447.56

### Explanation

${}10{,}596.65/a_{\overline{5}|0.05} = 10{,}596.65/4.329477 = 2{,}447.56$.

A payment of 6,929.24 comes from refinancing the full \$30,000. The lender is still owed that much, but the borrower already holds most of it.

## Part c (2 points)

The old payment was \$6,587.93 a year. The borrower concludes that refinancing saves \$4,140.37 a year. Explain what this comparison leaves out.

### Explanation

**Sample answer**

- The old plan had only two payments left, and the new one has five. The payments fall mainly because the debt is spread over three more years.
- A fair comparison uses the same period. It asks which plan has the lower present value at one rate, or it keeps the old end date and compares the payment then.
- The refinancing does help, because the borrower stops paying 6.5% on \$19,403.35 while the fund earns 3% on it, and the rest of the debt costs 5% instead of 6.5%. The yearly saving stated doesn't measure that.

Source: Olivier, [*Business Math: A Step-by-Step Handbook*](https://math.libretexts.org/Bookshelves/Applied_Mathematics/Business_Math_%28Olivier%29/14%3A_Bonds_and_Sinking_Funds/14.04%3A__Debt_Retirement_and_Amortization), section 14.4, on the annual cost and book value of a debt. The figures are the solution's own.
