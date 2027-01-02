---
id: "fm-cq-207"
exam: "Financial Mathematics"
topic: "Term of Bond"
learning_objective: "Bonds"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Term+of+Bond
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:68009bd9b8273f96a372aa72b428c3bf48618562a613598b95816a2875e17657
  sources:
    - "Hartman, Stat 274 Theory of Interest, Lecture 5: Bonds (Brigham Young University), premium and discount formula, g against j, PDF p.8, sha256:de2549f317b673627e1aa6c895eabab46ef789bc91143118baf814b2706ffbfa — https://hartman.byu.edu/docs/274Files/Stat274_Lecture5.pdf"
    - "Alghamdi, ACTU 371 Financial Mathematics, Chapter 4: Bond (King Saud University), at a discount the price falls as the number of coupons rises, PDF p.49, sha256:23570f771eb19ac603d1d015c5a13de5b4d3c2a9ab33565217c2b88efa07ae23 — https://faculty.ksu.edu.sa/sites/default/files/%E2%80%8F%E2%80%8F%E2%80%8F%E2%80%8F%E2%80%8F%E2%80%8FACTU371_CH4_0.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-207.md
---

Two bonds sell at a discount and differ only in term. At the same yield rate, which has the lower price?

- A) The shorter one, as it pays fewer coupons
- B) The longer one, as its discount is larger
- C) Neither one, as the yield rate is the same
- D) The shorter one, as it is repaid sooner

## Explanation

By $P = C + (Fr - Ci)\,a_{\overline{n}|i}$, a bond at a discount has $Fr < Ci$, and $a_{\overline{n}|i}$ grows with $n$. A longer term makes the amount below $C$ larger, so the price is lower.

**Why not the others**

- **A** is right for a bond at a premium. At a discount each coupon falls short of $Ci$, so fewer coupons mean a smaller shortfall.
- **C** takes the same yield rate to mean the same price. The price also depends on $n$.
- **D** has the direction backwards. Being repaid sooner keeps the price of a discount bond closer to $C$.
