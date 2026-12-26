---
id: "f1ila-an-006"
exam: "Exam F1ILA"
topic: "Latent Liability"
learning_objective: "Principles of valuation – advanced topics"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Latent+Liability
  - Concepts/IBNR
  - Concepts/Liability+for+Incurred+Claims
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:c2c8d6d98df920b90a9a0ffe193f58db5bc3485c7b38da4124714031fe39d0dd
  sources:
    - "IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, paragraphs 44(c), 48, B65(b), B96(b) and B97(b), and Appendix A — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-006.md
---

A life insurer sells term life insurance and critical illness insurance to individuals. A critical illness contract pays a lump sum when a covered illness is diagnosed. In December, a public inquiry reports that a factory exposed its workers to a chemical for 20 years. The illness it causes usually appears 15 to 25 years after exposure.

At 31 December the insurer reviews three policyholders who worked at the factory:

1. Ana had term life insurance. She died of the illness on 18 December. The claim arrives on 15 January.
2. Ben has critical illness insurance. He was diagnosed with a covered illness on 2 November. He has not told the insurer.
3. Cara has both contracts. She was exposed for 12 years and has no symptoms.

## Part a (3 points)

For each policyholder, state whether the obligation at 31 December is in the liability for incurred claims or the liability for remaining coverage. Give your reason.

### Explanation

The insured event decides the answer: death for the term contract and diagnosis for the critical illness contract. The date on which the claim is reported does not matter.

**Sample answer**

1. **Ana: liability for incurred claims.** The insured event, her death, happened before year end. It is an incurred claim that hasn't been reported.
2. **Ben: liability for incurred claims.** The insured event is the diagnosis of 2 November. The claim is incurred although the insurer doesn't know about it.
3. **Cara: liability for remaining coverage, on both contracts.** Neither death nor a diagnosis has occurred. The exposure makes a future claim more likely, but it isn't an insured event under either contract.

## Part b (2 points)

The valuation actuary proposes to add the expected future claims of all exposed policyholders to the IBNR estimate. Evaluate the proposal and state how the higher expectation should enter the accounts under the general measurement model.

### Explanation

**Sample answer**

The proposal mixes two obligations. IBNR is for insured events that have already happened. For policyholders like Cara, the higher expected mortality and morbidity change the estimates for future service. The present value of future claims in the liability for remaining coverage goes up, and the contractual service margin of the group goes down by the same amount, measured at the discount rates locked in at issue. If the increase is larger than the margin, the group becomes onerous and the excess is an immediate loss.

Putting the amount in IBNR would charge the whole increase to insurance service expenses now, and would overstate claims for past service.

## Part c (2 points)

Describe how you would estimate the claims already incurred but unknown to the insurer, such as Ben's. Name the data you would need.

### Explanation

A full answer proposes a method that doesn't depend on reported claims alone and names suitable data.

**Sample answer**

Past reporting delays say little here, because the inquiry will change who claims and when. I would work from the exposure:

- Identify the policyholders who worked at the factory, from occupation on the application, the group or employer code, and address.
- Apply rates of diagnosis by years since exposure, from the inquiry or medical studies, to estimate how many have been diagnosed by the valuation date.
- Subtract the claims already reported and multiply by the sums insured.

I would check the result against new claims in the following months and test other rates of diagnosis, since the medical data won't match the insured group exactly.

Source: IFRS 17, paragraphs 44(c), 48, B65(b), B96(b) and B97(b), and the definitions of the two liabilities in Appendix A, as adopted in [Commission Regulation (EU) 2021/2036](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036). The estimation method in part (c) is the solution's own.
