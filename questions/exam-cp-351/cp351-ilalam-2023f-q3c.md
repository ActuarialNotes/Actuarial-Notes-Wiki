---
id: "cp351-ilalam-2023f-q3c"
exam: "Exam CP-351"
originally_exam: "Exam ILALAM"
topic: "Embedded Option"
learning_objective: "Objectives of Asset Liability Management"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Embedded+Option
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:441184b96199dbe4565488a86dd8a13075125a397d90dd66c7580b5ce26c6347
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.23, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.28-30, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-ilalam-2023f-q3c.md
---

*Parts (a), (b) are no longer on this exam and left out.*

## Part c (6 points)

Insurance products are often sold with embedded options for both the policyholder and the insurance company.

For the following products:

- Deferred annuity with a minimum guaranteed crediting rate
- Participating traditional whole life insurance that provides cash value and dividends
- Long-term care product with guaranteed premium

(i) Identify two embedded options offered to the policyholder that are shared by more than one product.

(ii) Explain which product features are triggered for the embedded option(s) in part (i).

(iii) Identify two embedded options available to the insurance company that are shared by more than one product.

(iv) Explain which product features are triggered for the embedded option(s) in part (iii).

### Explanation

For the three products provided, two embedded options offered to the policyholders are:

1. Call on the value of future payments; shared by deferred annuity and long-term care products.

2. Put on the value of the policy; shared by deferred annuity and participating traditional whole life insurance products.

The call on the value of future payments enables policyholders to purchase coverages at a pre-determined price.

- Deferred annuity policyholders have the right to deposit additional premiums into existing fixed-rate deferred annuities.
- Long-term care policyholders have the right to renew their existing policies at guaranteed premiums.

The put on the value of the policy enables policyholders to exit their in-force contracts for a guaranteed level of cash.

- A deferred annuity policyholder has the right to surrender the existing contract for a lump-sum value accumulated at a minimum guaranteed crediting rate.
- A participating whole life policyholder has the right to surrender the existing policy for a guaranteed cash surrender value.

For the three products provided, two embedded options offered to the insurance company are:

1. Callable bond; shared by long-term care and participating traditional whole life insurance products.

2. Swaption; shared by deferred annuity and participating traditional whole life insurance products.

A callable bond holder has the right to receive coupon cash flows before maturity or the face value of the bond if the bond issuer decides to call the bond.

A similar circumstance happens when an insurer has the right to receive premium cash flows when a policy is in-force or a lump-sum amount when the policyholder fails to pay the premium (or decides to lapse).

- The insurer has the right receive the reserve when a long-term care policyholder lapses.
- The insurer has the right receive the reserve, less any cash surrender values, when a participating whole life policyholder lapses.

A swaption gives the holder the right to exchange variable rate with fixed rate (or vice-versa).

An insurer can achieve similar outcome through strategically managing non-guaranteed elements of its product features.

- For deferred annuity, the insurer has the right to alter the crediting rate with respect to the desired return, given it remains above the minimum guaranteed level.
- For participating whole life, the insurer has the right to alter the dividends with respect to the overall return of its participating business.

### Examiner Report

This part of the question tests candidates' ability to identify various options embedded in traditional life insurance products. As embedded options bring complex product risks to life companies', thorough understanding of product optionality is essential for managing product risks through ALM practices.

Successful candidates were able to identify correct options shared by correct products, with sufficient justifications provided. Partial marks were awarded to candidates who were able to reasonably explain how each option functions under each circumstance but failed to name the option correctly or identify the correct products. Few points were given to candidates who only listed combinations of options and products with minimal justifications.

Part (i) and (ii) were graded in a consolidated fashion for candidates who answered both parts in the same answer box; same applied to part (iii) and (iv).

For part (i) and (ii), most candidates were able to identify a call and a put option. A number of candidates got partial marks thinking that a call on the value of future payment exists for the participating whole life product. In fact, although whole life product has a fixed premium structure, the insurer has the right to alter dividends, in which case policyholders are exchanging fixed premiums with non-fixed total policy value. Hence, the call does not apply to participating whole life.

For part (iii) and (iv), many candidates were able to identify and explain the two options well. Some candidates failed to justify the call action for the callable bond is only triggered when policyholders fail to pay their premiums due.
