---
id: "cp351-qfiirm-2023f-q7"
exam: "Exam CP-351"
originally_exam: "Exam QFIIRM"
topic: "Interest Rate Derivative"
learning_objective: "Tools and Strategies to Manage ALM Risks"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Interest+Rate+Derivative
  - Concepts/Interest+Rate+Risk
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f5590fa3ae9be4cd2e5266c9dadf7ef1a20369aa221b95ad0648fc47c43470b0
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.13, 70-71, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.14, 102-103, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
    - "CP 351 curated past exam workbook, tab QFI IRM F23 Q7, sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-qfiirm-2023f-q7.md
---

*Part (b) is no longer on this exam and left out.*

You work as a financial analyst for a car dealer, Company XYZ. On October 1, 2007, your company lost a lawsuit and must pay \$100 million in 9 months. To pay the lawsuit, the company decided to sell one of its warehouses to raise cash.

Company ABC offers to buy the warehouse for \$95 million and deliver the payment in cash in 6 months.

## Part a (0.5 points)

Identify the risks that Company XYZ is facing after losing the lawsuit.

### Explanation

**Reputational Risk**

Since the company loses a lawsuit, it will hurt its public image and have potential impact from the reputational risk such as lower sales, tighten regulation, etc.

**Credit Risk**

There is a risk that the buyer doesn't have the capability to pay the XYZ cash in 6 months.

### Examiner Report

Candidates generally did well on this question. Most candidates were able to identify at least two risks and provided brief explanations to receive full marks. Some candidate only identified the risks without any explanation and therefore, only received partial credits.

## Part c (1 point)

Your company decided to enter into a Eurodollar futures contract with expiration on April 1, 2008 to hedge interest rate risk. The underlying instrument is 3-month LIBOR. The company will buy 100 contracts, each with notional value of \$1 million.

The price of a 90-day Eurodollar futures contract expiring on April 1, 2008 is \$95.39.

Determine the minimum bid price your company should accept from Company ABC that will allow the company to pay the lawsuit, ignoring interest earned between April 1 and July 1, 2008.

### Explanation

Because future price is \$95.39, then

$f_{4}$(t, $T_{1}$) = (100-95.39)/100 = 4.61%

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2023f-q7-1.png)

### Examiner Report

Candidates generally did poorly in this question. Some candidates were able to correctly calculate the forward rate of 4.61% and therefore, received partial credits.

## Part d (1.5 points)

It is now April 1, 2008. Your firm has sold the warehouse at the minimum bid price 6 months ago while hedging the interest rate risk. The firm has now received the proceeds from Company ABC and the 100 futures contracts. The 90-day LIBOR rate is now 3.7088%. The price of the futures contract is currently \$97.2912.

(i) (0.5 points) Calculate the profit or loss of the futures contract.

(ii) (1 point) Assess whether your firm will be able to pay the lawsuit on July 1, 2008.

### Explanation

(iv) Total profit from futures: 0.25 x (\$97.2912 – \$95.3900) = \$0.4753

(v) The firm receive enough money that is needed to pay for the lawsuit. In fact, the firm actually receives more than what is needed (\$100M) and therefore was buying too many futures contracts.

P&L from futures = \$0.4753

Proceeds from Company ABC = \$98.8606

Total = \$99.3359

The total amount available to the firm after 90 days is:

99.3359 x (1 +3.7088%/4) = \$100.2569 million

> [!note] Editor's note
> The question's two figures don't match. When the futures contract expires, its price is 100 less the 90-day LIBOR rate, so \$97.2912 goes with 2.7088%, not 3.7088%. At 2.7088% the total is $99.3359 \times \left(1 + \frac{0.027088}{4}\right)$ = \$100.0086 million, still enough to pay the lawsuit.

### Examiner Report

Candidates generally performed poorly on this calculation question. Some candidates were able to get some parts of calculation correct and received partial credits.

## Part e (1 point)

Your coworker notices that the amount available to pay the lawsuit is not exactly \$100 million, even though interest rate risk had been hedged using futures.

(i) (0.5 points) Identify the shortcoming of hedging with futures that is referred to by your coworker.

(ii) (0.5 points) Explain one method to overcome this shortcoming.

### Explanation

(i) Tailing of the hedge

The firm is buying too many futures contracts, because the cash flows arising from the futures position accrue over time, which implies the need of the firm to take into account the time value of money between the time at which the cash flow is realized and the maturity of the hedge position. This will call for a reduction in the position in futures.

(ii) Tailing Tailing the hedge - It is a technique used to optimize the hedge ratio with the passage of time.

For example, one way to adjust the position in futures is to find a "tailing factor" through which we adjust the number of futures contract in order to return to the desired levels. Tailed hedge = untailed hedge x tailing factor.

### Examiner Report

Candidates generally performed well on this question, especially the first part. The question aims to test candidates' knowledge on identifying the shortcoming of hedging with futures based on the results of the part (d), which is the tailing of the hedge. Many candidates generally described the short comings of futures in general, and only received partial credits. For part (ii), candidates who simply stated that future should be used but did not provide any explanation did not receive any point.
