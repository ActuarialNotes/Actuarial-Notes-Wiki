---
id: "inv101-qfipm-2024s-q5"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Mortgage-Backed Security"
learning_objective: "Asset Classes"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Mortgage-Backed+Security
  - Concepts/Mortgage+Loan
  - Concepts/Structured+Finance
points: 0
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:8b187a1fcc885c95fa5a17bd5351635a15cb2cb7bd979ce271c40cd309a91fb8
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2024s-q5.md
---

You have been hired as a real estate subject-matter expert for a large financial institution that is exploring different investments to add to their general account portfolio.

## Part a

Compare and contrast residential mortgages and commercial mortgages on the basis of:

(i) volume in the market

(ii) loan size

(iii) income generation of the underlying property

(iv) characteristics of the borrower

### Explanation

- Individual residential loans are much more numerous in the market than commercial loans
- Individual residential loans are much smaller on average than commercial loans
- Commercial properties generate income (e.g., rental payments), whereas Residential owner-occupied properties do not (meaning the lender must depend on the individual borrower's income to service the loan)
- Residential borrowers are usually not financial or business professionals and are typically in the market only occasionally (on average about once in every 5-10 years), whereas commercial borrowers tend to be commercial or financial entities staffed by business professionals with much greater financial expertise than the typical homeowner.

### Examiner Report

This question is intended to test the candidate's understanding of the hierarchy of CMBS payments, the interaction of prepayments with this hierarchy, the concepts underpinning the underlying loans backing the CMBS, and hedging strategies.

Candidates performed above average on this section. A common error was mistaking the number (volume) of loans for the size of the loans.

## Part b

As part of your new role, you have been asked to work on a project assessing a Commercial Mortgage-Backed Security (CMBS).

The CMBS structure is as follows:

- There are 100 loans backing the CMBS
- Each loan has an outstanding loan balance of \$0.5 million and a coupon (contract) interest rate of 10%
- Tranche A is a Senior (Investment-Grade) class which occupies 75% of the total par value of the underlying loan pool paying an 8% annual coupon
- Tranche B is a Junior (Non-Investment-Grade) class occupying the remaining 25% of the underlying loan pool's par value paying a 16% annual coupon
- Half of the loans mature at the end of 5 years, with the other half maturing at the end of 10 years
- The loans are all non-recourse, with lockouts preventing prepayments

Your co-worker makes the statement, "Tranche B is very attractive given that the risk is not all that different from Tranche A".

Critique the statement.

### Explanation

- The statement is incorrect – Tranche B has considerably more risk
- Tranche B is the loss-absorbing (first-loss) tranche in this simple structure.
- Credit losses due to defaults in any of the mortgages are first assigned to Tranche B as long as tranche B still has par value that could be written down.
- Tranche B may have the same default probability, but has much greater conditional loss severity in case of default.

### Examiner Report

Candidates performed as expected on this section. Candidates generally did well at identifying that Tranche B is riskier. The most successful candidates were able to articulate that Tranche B is the first to absorb losses, while also commenting that it needed to have remaining par value in order for this mechanism to have an impact on the risk profile.

## Part c

Now suppose that the lockout provision has been eliminated from each of the underlying loans, meaning that each borrower is permitted to make a prepayment. You are told that the following prepayments have just occurred today:

- 25 of the loans maturing at the end of 10 years have repaid the entirety of their outstanding loan balance
- 25 of the loans maturing at the end of 5 years have repaid half of their outstanding loan balance

Calculate the amount outstanding in Tranche A and Tranche B after the prepayments.

### Explanation

Tranche A: All of the repaid cash flows pay down its par value. Its original Par Value prior to any prepayment was \$0.5 million \* 100 \* 75% = \$37.5 million. Since a total prepayment of \$18.75 million (25\*\$0.5 million + 25\*\$0.25 million) occurred, all of it would have drawn down Tranche A's par value, giving it a new par value of \$18.75 million.

Tranche B: As all of the prepayments were allocated to Tranche A, none of the original face amount of Tranche B has been paid down. So that amount remains at \$12.5 million.

### Examiner Report

Candidates performed above average on this section. Candidates were generally able to identify that Tranche B's outstanding par value does not change given the

structure of the CMBS in question. Candidates received full credit for articulating this while also showing their work on calculations for the new par value of Tranche

A. A common error was not properly calculating the amount of par value prepaid.

## Part d

Your company's Chief Financial Officer (CFO) is considering investing in Tranche B due to its attractive potential returns. However, you are worried about the underlying credit risk of such an investment.

Recommend a strategy that balances your CFO's desire to increase shareholder returns with your concern of downside risk.

### Explanation

One possible strategy would be to purchase a Credit Default Swap (CDS) on a portion of the underlying loans in the pool. In the event that the underlying mortgage loans default, given that Tranche B would absorb the losses, a CDS could reimburse a portion of the credit-related losses. This would balance the CFO's desire to chase a higher financial return (by providing exposure to the tranche bearing the higher potential rate of return) with your concern of potential large losses in the event of a default of the underlying pool of mortgages.

Alternatively, could reduce risk by putting limit on how much is invested in Tranche B so as to reduce the potential amount at risk, or other answers in a similar vein.

### Examiner Report

Candidates performed as expected on this section. Candidates received full credit for providing a clear recommendation of a strategy, while clearly outlining how it balances both of the concerns related to shareholder returns and downside risk. A common error was failing to address each of these considerations or failing to justify how their recommended strategy addresses the relevant points.
