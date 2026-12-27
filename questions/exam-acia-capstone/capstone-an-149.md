---
id: "capstone-an-149"
exam: "Exam ACIA-CAPSTONE"
topic: "Mortgage Loan"
learning_objective: "A2. Financial mathematics"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Mortgage+Loan
answer: "B"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:3a71440e687333ecc838c0af68cd7641e27ab66234799a41bf0163c059842026
  sources:
    - "Olivier, Business Math (LibreTexts), 13.4 Special Application: Mortgages, sha256:0d24d3611c7909a77ffa784d86ca176886638340f56418fafc467d0d9369b86b — https://math.libretexts.org/Bookshelves/Applied_Mathematics/Business_Math_%28Olivier%29/13%3A_Understanding_Amortization_and_its_Applications/13.04%3A_Special_Application_-_Mortgages"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-149.md
---

A mortgage has a variable rate, compounded monthly, and a payment that stays at \$2,400 at the end of each month when the rate changes. The balance is \$450,000 and the rate has just risen from 5.0% to 7.2% a year. The lender makes no other change to the loan.

Which of the following describes the next payment and the balance after it?

- A) The payment covers the interest of \$1,875, and the balance falls by \$525
- B) The payment is \$300 less than the interest, and the balance rises
- C) The payment just covers the interest, and the balance stays the same
- D) The payment covers the interest, but the balance falls more slowly than before the change
- E) The payment is less than the interest, and the balance falls by the difference

## Explanation

The month's interest is ${}450{,}000(0.072/12) = 2{,}700$. The answer is **B**: the \$2,400 payment falls \$300 short, so the balance rises to \$450,300.

**Why not the others**

- **A** uses the old rate of 5.0%.
- **C** would hold at a rate of ${}12(2{,}400)/450{,}000 = 6.4\%$. Above that rate, the payment no longer covers the interest.
- **D** would hold for a new rate between 5.0% and 6.4%.
- **E** has the sign of the change wrong. Unpaid interest is added to the balance.

Source: Olivier, [*Business Math: A Step-by-Step Handbook*](https://math.libretexts.org/Bookshelves/Applied_Mathematics/Business_Math_%28Olivier%29/13%3A_Understanding_Amortization_and_its_Applications/13.04%3A_Special_Application_-_Mortgages), section 13.4, on Canadian mortgages with a variable rate. The figures are the solution's own.
