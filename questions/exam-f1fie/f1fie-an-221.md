---
id: "f1fie-an-221"
exam: "Exam F1FIE"
topic: "Lapse"
learning_objective: "Guaranteed investment products and annuities"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Lapse
  - Concepts/Mortality
answer: "B"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:0dc9e28bc5cfd71f584f2c342aa517576862f9bb1b25a345c20ed1db4f17810a
  sources:
    - "Hardy, ALTAM study note 21-23, section 3, GMMBs and GMDBs, sha256:995033045fafcbfbeb02cd375a7b8548ad9e87089bfee4e37af6bf3493b127e6 — https://www.soa.org/globalassets/assets/files/edu/2023/2023-07-altam-21-23.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-221.md
---

An insurer sells a segregated fund with a maturity guarantee and no death guarantee. Its hedge is based on its best estimates of mortality and lapse. The equity market has fallen, and the guarantee is far above the fund value.

Which experience, if it continues to maturity, leaves the insurer with too small a hedge?

- A) More deaths than assumed, with lapses as assumed.
- B) Fewer lapses than assumed, with deaths as assumed.
- C) More lapses than assumed, with deaths as assumed.
- D) Equal increases in deaths and in lapses above the assumptions.

## Explanation

The correct answer is **B**.

The hedge is sized to the number of contracts expected to reach maturity. When fewer policyholders lapse, more of them collect the guarantee, so the insurer has hedged too few contracts.

**Why not the others**

- **(A)** A policyholder who dies doesn't collect a maturity guarantee, so more deaths leave the hedge too large. With a death guarantee the same deaths would bring claims forward.
- **(C)** A policyholder who lapses takes the fund value and gives up the guarantee. The hedge is again too large.
- **(D)** Both changes reduce the number of contracts at maturity.

Too large a hedge is also a risk. If the market recovers, the extra futures lose money with no fall in the guarantee's value to offset it.

Source: Hardy, [ALTAM study note 21-23](https://www.soa.org/globalassets/assets/files/edu/2023/2023-07-altam-21-23.pdf), for the maturity guarantee as a benefit paid only on survival and continuation. The case is illustrative.
