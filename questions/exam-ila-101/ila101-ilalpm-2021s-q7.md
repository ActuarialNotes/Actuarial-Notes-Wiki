---
id: "ila101-ilalpm-2021s-q7"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Immunization"
learning_objective: "Introduction to Assets and Risk Management"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Immunization
  - Concepts/Redington+Immunization
  - Concepts/Cash+Flow+Matching
  - Concepts/Interest+Rate+Risk
  - Concepts/Annuity+Contract
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:4d154dd1730c612b21ddddb5d7fe8577b003c4e9831bd4ba45ea325a0a434c24
  sources:
    - "ILA101 Questions, Spring 2021 LPM Question 7, p.35-38, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Spring 2021 LPM Question 7, p.61-67, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2021s-q7.md
---

HLC Life is launching an innovative single premium annuity product where payments to the annuitant are tied to the current market interest rate. You are given:

- Three-year period certain
- Payments start one year after the date of the single premium
- Annual payments are equal to the single premium multiplied by the current market interest rate
- 100 million of single premium sales projected

*Part (c) is no longer on this exam and left out.*

## Part a (3 points)

Critique the following statements in relation to creating an asset portfolio to back the above liabilities:

A. The classical immunization can be used to duration match the asset portfolio with the duration of the liability.

B. An alternative strategy is to use the cash-flow matching to eliminate all risks.

C. An interest-rate swap can be used to provide a better match between assets and liabilities.

### Explanation

A. This statement is partially correct. It is correct that the main condition for immunization is duration matching, however that is only the minimal condition. An additional assumption is that the immunizing portfolio has the same present value as the liability being immunized.

The classical immunization strategy can be used on this product. However, because of the unknown nature of the liability payments in the future it will be required to rebalance the portfolio which is also due to the fact that the duration of both the liability and assets will change in the future.

B. This statement is false as cash-flow matching will not eliminate all risks. Cash flow matching will protect against interest rate risk only, which is the largest risk that a portfolio manager will face. However, the portfolio will still be exposed to other types of risk including default, credit spread and downgrade risk.

Cash flow matching could only be fully used in the first three years where there is a fixed known liability payment. It cannot be fully implemented when the liability cash flow is unknown so there still remains reinvestment and interest rate risk.

C. This statement is correct. An interest rate swap can be used to alter the cash-flow characteristics of an institutions assets or liabilities. This is accomplished by changing cash flows from fixed to floating or floating to fixed.

The best way to minimize interest rate risk for this product is to enter in to a swap and exchange the floating payments for a fixed payment. By exchanging the variable for a fixed liability payment it will be easier to match the asset cash flow. Swaps can also be used to change the duration of the portfolio.

### Examiner Report

This question was testing the candidates' understanding of dedication strategies, interest rate hedging instruments, and the fundamentals of swaps.

This question required candidates to have a strong understanding of the dedication strategies to be able to critique the statements appropriately. To receive full credit, the candidate needed to provide justification for their critique and relate their response to the product description.

For statement A, most candidates did poorly. Candidates who knew the criteria for classical immunization did well. For statement B most candidates did well. However, many candidates failed to recognize that cash-flow matching will not eliminate all risks or did not describe the risks that remain. For statement C, candidates generally did well.

## Part b (3 points)

HLC decides to use an immunization strategy to manage the assets backing the annuity block.

Analyze the impact to the immunization strategy for each of the following events:

(i) Annuitant mortality has increased

(ii) Interest rates rise

(iii) Short-term bonds used in the immunization portfolio become unavailable for reinvestment

### Explanation

(i) An increase in annuitant mortality will result in annuity payouts being lower than expected after the guarantee period, since payouts are no longer made once the annuitant dies.

Therefore, the duration of the expected liability payouts as well as the present value of future cash flows will be reduced, and the immunized portfolio may have a duration that is too long.

(ii) An increase in interest rates will result in higher payouts based on the structure of the product.

If the portfolio is invested in fixed interest securities then the resulting asset cash flows will be too low. However, this would be mitigated by using swaps.

(iii) Immunization requires offsetting price risk with reinvestment risk, and increased reinvestment risk means increased immunization risk.

If securities that are assumed to be available for reinvestment become unavailable, the duration matching in the immunization portfolio will no longer be accurate. Therefore, a change in investment strategy will be required.

### Examiner Report

For event (i), about half of the candidates did well. For event (ii), candidates did poorly. For events (i) and (ii), this question required the candidate to analyze the impact of the events on the innovative product, and then the impact on the immunization strategy. Some candidates failed to recognize the impact on this particular product and thus only received partial credit.

For event (iii), candidates did well if they identified the reinvestment risk and analyzed the impact to the immunization strategy. About half of the candidates did well.

## Part d (1 point)

Propose two product changes that can mitigate interest rate risk. Justify your answer.

### Explanation

Possible answers include:

1) Change the product to a period-certain only product (or increase the period certain). Then, changes in mortality can no longer affect the timing and duration of the liability cash flows.

2) Change the payouts to be fixed amounts, instead of being based on the market interest rate. Then, the exact amounts of the liability cash flows will be known and not subject to interest rate risk.

3) A Market Value Adjustment (MVA) feature could be added to the product, so that payouts would reflect changes in current interest rate levels since the beginning of the guarantee period.

4) Add a cap to the market interest rate used to determine the payment. This mitigates interest rate risk as it reduces the risk of volatile interest rates impacting the payment, thus providing a limit to the loss due to rising interest rates.

### Examiner Report

Candidates performed well on this question. To earn full credit, candidates needed to provide justification for their answer. Partial credit was given if candidates provided a valid annuity product change with no justification. Product changes with justification that are not listed below but would mitigate interest rate risk were also given full credit. Candidates who listed hedging or other investment strategies to reduce interest rate risk did not receive credit as these are not product changes.
