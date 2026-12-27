---
id: "f2ila-an-006"
exam: "Exam F2ILA"
topic: "Claims Handling"
learning_objective: "Actuarial requirements of product implementation and monitoring"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Claims+Handling
  - Concepts/Policy+Form+Regulation
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:360b83e21dfcab8d8e1b24d630f7a699016194974d47795a6d35c1983accb0ab
  sources:
    - "Ontario, Insurance Act, R.S.O. 1990, c. I.8, ss. 183, 184 and 186, sha256:0c74a6d1b0b16e041b47f39b392759c59df0a1be559a9aed9406d5fbd110663d — https://www.ontario.ca/laws/docs/90i08_e.doc"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/f2ila-an-006.md
---

A life insurer has three death claims on individual policies governed by Ontario's *Insurance Act*. There is no evidence of fraud in any of them. The relevant rules of the Act are:

- A failure to disclose a material fact makes a contract voidable by the insurer. If it concerns evidence for an increase in insurance, only the increase is voidable.
- After a contract or an increase has been in effect for two years during the insured's lifetime, a failure to disclose doesn't make it voidable, unless there is fraud.
- These rules don't apply to a misstated age. The insurance money is changed to the amount that the same premium would have provided at the correct age.

| Claim | Facts |
| --- | --- |
| 1 | Policy for \$500,000 in effect for 3 years at death. The insured hadn't disclosed a heart condition. |
| 2 | Policy for \$300,000 in effect for 6 years. It was increased by \$200,000 14 months before death, and the insured hadn't disclosed a cancer diagnosis in applying for the increase. |
| 3 | Policy for \$400,000 in effect for 5 years. The premium was \$1,180 a year, based on a rate of \$2.95 per \$1,000. The rate at the insured's correct age was \$3.20 per \$1,000. |

## Part a (1 point)

Calculate the amount payable on claim 3, in dollars.

### Answer

368750

### Explanation

The premium of \$1,180 at the correct rate buys

$$\frac{1{,}180}{3.20} \times 1{,}000 = \$368{,}750$$

The two-year limit doesn't apply to a misstated age, so the amount is adjusted even after 5 years.

## Part b (2 points)

State what the insurer must pay on claims 1 and 2, with reasons.

### Explanation

**Sample answer.**

- **Claim 1: \$500,000.** The contract was in effect for more than two years during the insured's lifetime and there is no fraud, so the insurer can't avoid it.
- **Claim 2: \$300,000 at least.** The original policy is past two years and the failure to disclose concerned only the increase. The increase had been in effect for 14 months, so the insurer can avoid that part and doesn't have to pay the further \$200,000.

## Part c (2 points)

Explain two ways in which such rules on contract terms affect the pricing of a new product.

### Explanation

Points to make:

- The insurer bears the extra mortality from facts not disclosed once two years have passed, so the price has to allow for it.
- The cost is higher where less evidence is collected at issue, since fewer omissions are found.
- Terms set by law are the same for every insurer and can't be traded for a lower price.

**Sample answer.** First, the insurer has to pay for some undisclosed conditions after two years, so mortality assumptions should come from experience on policies with the same rule. A simplified issue product finds fewer omissions at issue and needs a larger allowance. Second, the insurer can't write a longer contestable period into the policy to reduce that cost. It has to control the risk at issue instead, through better questions, prescription records or a lower maximum amount.

Source: *Insurance Act*, R.S.O. 1990, c. I.8, ss. 183, 184 and 186, https://www.ontario.ca/laws/statute/90i08
