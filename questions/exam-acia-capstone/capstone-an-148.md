---
id: "capstone-an-148"
exam: "Exam ACIA-CAPSTONE"
topic: "Mortgage Loan"
learning_objective: "A2. Financial mathematics"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Mortgage+Loan
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:90105cae08faec66e03ce0ae11547e981779ad1218ca38a4de72d8fc663f2e9c
  sources:
    - "Olivier, Business Math (LibreTexts), 13.4 Special Application: Mortgages, sha256:0d24d3611c7909a77ffa784d86ca176886638340f56418fafc467d0d9369b86b — https://math.libretexts.org/Bookshelves/Applied_Mathematics/Business_Math_%28Olivier%29/13%3A_Understanding_Amortization_and_its_Applications/13.04%3A_Special_Application_-_Mortgages"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-148.md
---

A borrower has a closed residential mortgage with a balance of \$360,000, a contract rate of 5.40% a year and 28 months left in its term. The contract lets the lender charge a borrower who repays the whole balance early the greater of these two amounts:

- Three months' interest: the balance times the contract rate times ${}3/12$
- An interest rate differential: the balance times the excess of the contract rate over the lender's current rate for the time left in the term, times that time in years

The lender's current rate for the time left is 4.20%.

## Part a (2 points)

Calculate the charge if the borrower repays the mortgage today, in dollars.

### Answer

10080

### Explanation

- Three months' interest is ${}360{,}000(0.0540)(3/12) = 4{,}860$.
- The interest rate differential is ${}360{,}000(0.0540 - 0.0420)(28/12) = 10{,}080$.
- The charge is the greater amount, \$10,080.

## Part b (3 points)

Calculate the current rate at which the two amounts would be equal, as a percentage to two decimal places. State which amount applies above that rate.

### Answer

4.82

### Explanation

The two are equal when the rate has fallen by ${}\frac{4{,}860}{360{,}000(28/12)} = 0.5786\%$, so the current rate is ${}5.40\% - 0.58\% = 4.82\%$. Above 4.82%, the differential is the smaller amount and three months' interest applies.

## Part c (4 points)

Explain why the lender wants the differential in the contract, and why it might charge a higher rate for an open mortgage, which can be repaid at any time without a charge.

### Explanation

**Sample answer**

- If rates have fallen, a borrower who repays early hands the lender cash that can be lent again only at the lower rate. The differential is roughly the interest the lender loses over the rest of the term.
- If rates have risen, the lender gains from early repayment, because it can lend the money again at a higher rate. The differential is then zero, and only the three months' interest is charged.
- An open mortgage gives the borrower an option to repay when rates fall. The lender has no charge to make up for the loss, so it needs a higher rate as the price of the option.
- Without a charge or a higher rate, borrowers would tend to refinance after a fall in rates and keep their mortgages after a rise. The lender would lose in the first case and would not gain in the second.

Source: Olivier, [*Business Math: A Step-by-Step Handbook*](https://math.libretexts.org/Bookshelves/Applied_Mathematics/Business_Math_%28Olivier%29/13%3A_Understanding_Amortization_and_its_Applications/13.04%3A_Special_Application_-_Mortgages), section 13.4, on Canadian mortgages and the charge for repaying a closed mortgage. The figures are the solution's own.
