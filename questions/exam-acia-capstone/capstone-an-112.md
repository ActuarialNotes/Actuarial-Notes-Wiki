---
id: "capstone-an-112"
exam: "Exam ACIA-CAPSTONE"
topic: "Interest Rate Swap"
learning_objective: "A2. Financial mathematics"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Interest+Rate+Swap
points: 8
verification:
  status: stale
  confidence: null
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:1bfda07fedd2b7059ca9c51503469d8e9c80775993b5af1b6e93872aaad35f86
  sources:
    - "Beckley, Interest Rate Swaps (SOA study note FM-25-17), section 6, sha256:f780e33f64d2cb61d250bc00f94309b667632b93357d403da7aaef3564b1584f — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-interest-rate-swaps.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-112.md
---

Two years ago, an insurer entered a five-year interest rate swap as the payer. The notional amount is \$50 million, settlement is annual and the fixed rate is 4.80%. The second settlement has just been made. Zero-coupon bonds paying \$1 in one, two and three years now cost 0.962, 0.930 and 0.900.

## Part a (3 points)

Calculate the market value of the swap to the insurer, in millions of dollars to two decimal places. Use a minus sign for a negative value.

### Answer

-1.70

### Explanation

- Three payments are left. The floating side is worth ${}1 - 0.900 = 0.1000$ for each dollar of notional.
- The fixed side is worth ${}0.048(0.962 + 0.930 + 0.900) = 0.1340$.
- The market value is ${}50(0.1000 - 0.1340) = -1.70$.

A value of 1.70 is the receiver's.

## Part b (2 points)

Explain what has most likely happened to interest rates since the swap was agreed.

### Explanation

**Sample answer**

The three-year swap rate is now ${}0.1000/2.792 = 3.58\%$, below the 4.80% the insurer pays. The swap was worth zero when it was agreed, so forward rates for the last three years have most likely fallen since then. This assumes that the curve didn't slope down steeply when the swap was agreed. The payer loses when rates fall, because it is still paying the old, higher fixed rate.

## Part c (3 points)

The insurer used the swap to fix the cost of a floating-rate loan with the same notional, dates and floating rate. A director asks it to end the swap now, "to stop losing money". Assess the request.

### Explanation

**Sample answer**

- Ending the swap doesn't avoid the loss. The insurer would have to pay the counterparty about \$1.70 million today, which is the present value of the expected net payments it would avoid.
- The loan and the swap have to be looked at together. Lower rates cost the insurer on the swap and save it the same amount on the loan's interest, so its total cost is still fixed near 4.80%, plus any spread on the loan.
- Without the swap, the insurer would be exposed to a rise in rates again. That is a reason to end it only if the loan is being repaid or the insurer now wants floating-rate exposure.
- The request treats a hedge as an investment. The fixed cost was the aim, and the swap is still delivering it.

Source: Beckley, [*Interest Rate Swaps*](https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-interest-rate-swaps.pdf) (Society of Actuaries study note FM-25-17, 2017), section 6, on market value. The figures are the solution's own.
