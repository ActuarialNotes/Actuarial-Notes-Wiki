---
id: "f3pc-an-015"
exam: "Exam F3PC"
topic: "Foreign Exchange Risk"
learning_objective: "Risk measurement and assessment"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Foreign+Exchange+Risk
  - Concepts/MCT
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:561e5d5d4f030f16c29cf3ea960b6b4ecd177d519297fe1ee64568686d3daa79
  sources:
    - "OSFI, Minimum Capital Test guideline (2026), section 5.2, sha256:c9e2f9936a1a923ae85542d3be934bef36fa8f2aa45e80d11f70893d45596093 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2026"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/f3pc-an-015.md
---

An insurer is calculating its foreign exchange risk margin under OSFI's 2026 MCT guideline. All amounts are in millions of Canadian dollars at the spot rate. The insurer has no hedges.

| Currency | Assets | Liabilities |
| :--- | ---: | ---: |
| U.S. dollar | 240 | 160 |
| Euro | 30 | 42 |
| Pound | 25 | 20 |
| Yen | 10 | 0 |

## Part a (4 points)

Calculate the margin.

### Explanation

A net long position is reduced by up to 25% of the liabilities in that currency, but not below zero.

| Currency | Net position | Reduction | After reduction |
| :--- | ---: | ---: | ---: |
| U.S. dollar | 80 long | $0.25(160) = 40$ | 40 long |
| Euro | 12 short | None | 12 short |
| Pound | 5 long | $0.25(20) = 5$ | 0 |
| Yen | 10 long | $0.25(0) = 0$ | 10 long |

Long positions total $40 + 0 + 10 = 50$, and short positions total 12. The margin is 10% of the greater:

$$10\% \times \max(50, 12) = \mathbf{\$5.0\text{ million}}$$

Netting the short euro position against the long ones, to get 38, is a mistake. The guideline takes the greater of the two sums.

Source: OSFI, *Minimum Capital Test* guideline (2026), section 5.2.

## Part b (2 points)

The insurer now sells U.S. dollars worth C\$40 million forward, and the contract qualifies as a hedge. Recalculate the margin.

### Explanation

The U.S. dollar position falls to $80 - 40 = 40$ long. After the reduction of 40 it is zero.

Long positions total 10 (the yen), and short positions still total 12 (the euro). The short side is now the greater:

$$10\% \times \max(10, 12) = \mathbf{\$1.2\text{ million}}$$

## Part c (1 point)

State whether a currency option would have had the same effect on the margin.

### Explanation

No. The guideline recognizes only plain-vanilla futures, forwards and currency swaps. An option on a currency is not recognized, so the margin would have stayed at $\$5.0$ million, although the option may still protect the insurer in practice.

Source: OSFI, *Minimum Capital Test* guideline (2026), section 5.2.
