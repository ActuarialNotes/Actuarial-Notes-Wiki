---
id: "f2fie-an-210"
exam: "Exam F2FIE"
topic: "Investment Manager Selection"
learning_objective: "Equities"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Investment+Manager+Selection
  - Concepts/Risk-Return+Trade-Off
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:9d5cf458e7e31ef884652bde88b4db4a06f73fc4c81f3d1db7f0b3dfd6ed0651
  sources:
    - "Research Foundation of the ICFA, Controlling Misfit Risk in Multiple-Manager Investment Programs (1998), sha256:3acba999f8bef222c3aa2c6993b88d06d155724c38262cf6ac5e2bc5bdc7eee4 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/1998/rf-v1998-n2-4465-pdf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-210.md
---

A plan has chosen three equity managers. Their active returns are uncorrelated:

| Manager | Expected active return | Active risk |
| :--- | ---: | ---: |
| A (enhanced index) | 1.2% | 2% |
| B (concentrated) | 2.4% | 6% |
| C (small company) | 2.0% | 5% |

## Part a (3 points)

Calculate the weights that give the highest information ratio, with the weights adding to 100%.

### Answer

A 67.2%, B 14.9%, C 17.9%

### Explanation

The best weights are in proportion to active return divided by active risk squared:

- A: ${}1.2/4 = 0.3000$
- B: ${}2.4/36 = 0.0667$
- C: ${}2.0/25 = 0.0800$

They add to 0.4467, which gives 67.2%, 14.9% and 17.9%.

## Part b (2 points)

Calculate the information ratio of this combination, and compare it with that of equal weights.

### Answer

0.825 against 0.695

### Explanation

- The managers' ratios are 0.60, 0.40 and 0.40. The best combination has $\sqrt{0.36 + 0.16 + 0.16} = 0.825$.
- Equal weights give an active return of ${}5.6/3 = 1.867\%$ and active risk of $\sqrt{4 + 36 + 25}/3 = 2.687\%$, a ratio of 0.695.

## Part c (3 points)

The best combination has active risk of 1.85%, and the plan's policy allows 1.0%. A committee member proposes to meet the limit by dropping B, "the riskiest manager". Evaluate the proposal and recommend a better way.

### Explanation

**Sample answer**

Dropping B throws away an independent source of return. The best ratio with A and C alone is $\sqrt{0.36 + 0.16} = 0.72$, below 0.825. It also doesn't meet the limit. The best mix of A and C still has active risk of about 1.9%.

A better way is to keep the three in the same proportions and move money to an index fund. The active part would be ${}1.0/1.85 = 54\%$ of the total: about 36% in A, 8% in B and 10% in C, with 46% in the index fund. The expected active return is ${}0.825(1.0\%) = 0.82\%$.

Before relying on this, the plan should test the inputs. The weights depend heavily on expected active returns, which are the least certain figures here.

**What earns credit:** the loss of ratio from dropping B, scaling with an index fund, and a caution about the inputs.

Source: CFA Institute Research Foundation, [*Controlling Misfit Risk in Multiple-Manager Investment Programs*](https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/1998/rf-v1998-n2-4465-pdf.pdf) (1998), on allocating among managers. The figures are the solution's own.
