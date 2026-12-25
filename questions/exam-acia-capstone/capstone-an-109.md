---
id: "capstone-an-109"
exam: "Exam ACIA-CAPSTONE"
topic: "Dividend Discount Model"
learning_objective: "A2. Financial mathematics"
difficulty: easy
type: multiple-select
bloom: understand
wiki_link:
  - Concepts/Dividend+Discount+Model
answer: "A, D"
points: 1
verification:
  status: stale
  confidence: null
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:31cf5664e72a2bc75e15bb8dcb6fbe5a58c4cf201ba51786207603891290d126
  sources:
    - "Society of Actuaries, Exam FM sample solutions, solutions 31 and 32, level and growing dividends, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 2
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-109.md
---

A share is priced with the constant-growth dividend discount model. Which of the following changes, taken one at a time, raise the price? The next dividend is the same unless the option says otherwise.

Select every option that applies.

- A) The dividend growth rate rises
- B) The required return rises
- C) The required return and the growth rate both rise by one percentage point
- D) The next dividend rises, with no change in growth or the required return
- E) The next dividend and the required return both double, with no change in growth, which is above zero

## Explanation

The price is ${}P_0 = D_1/(r - g)$. The answer is **A and D**.

- **A** applies: the bottom of the fraction falls, and every later dividend is larger.
- **B** doesn't: the bottom of the fraction rises, because future dividends are discounted more.
- **C** doesn't: ${}r - g$ and the next dividend are both unchanged, so the price is too.
- **D** applies: the price is proportional to the next dividend.
- **E** doesn't: the new price is ${}\frac{2D_1}{2r - g} = \frac{D_1}{r - g/2}$, which is lower than ${}\frac{D_1}{r - g}$. The price would stay the same only if growth doubled too.

Source: Society of Actuaries, [*Exam FM Sample Solutions*](https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf) (2018), solutions 31 and 32, on level and growing dividends.
