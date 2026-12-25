---
id: "capstone-an-107"
exam: "Exam ACIA-CAPSTONE"
topic: "Dividend Discount Model"
learning_objective: "A2. Financial mathematics"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Dividend+Discount+Model
answer: "D"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:22a5fcc0fb04cff1527295e74d1bb4ab6e75e1e860a7e04bc8bed32f5bb22644
  sources:
    - "Society of Actuaries, Exam FM sample solutions, solutions 31 and 32, level and growing dividends, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-107.md
---

A share has just paid an annual dividend of \$1.50. Dividends are expected to grow by 12% in each of the next two years and by 4% a year after that. Investors require an annual effective return of 10%.

Calculate the price of the share using the dividend discount model.

- A) \$26.00
- B) \$27.59
- C) \$29.00
- D) \$30.04
- E) \$32.61

## Explanation

- The next two dividends are ${}1.50(1.12) = 1.6800$ and ${}1.6800(1.12) = 1.8816$.
- From then on, growth is constant. The price at time 2 is ${}\frac{1.8816(1.04)}{0.10 - 0.04} = 32.6144$.

$$
P_0 = \frac{1.6800}{1.10} + \frac{1.8816 + 32.6144}{1.10^2} = 1.5273 + 28.5091 = 30.04
$$

The answer is **D**.

**Why not the others**

- **A** uses 4% growth from the start and leaves out the two years of faster growth.
- **B** discounts the time-2 price for three years. The price of a growing perpetuity stands one year before its first payment, which here is time 2.
- **C** leaves the growth factor 1.04 out of the third dividend.
- **E** is the price at time 2, before discounting.

Source: Finan, [*A Basic Course in the Theory of Interest and Derivatives Markets*](https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf), section 48, on preferred and common stocks.
