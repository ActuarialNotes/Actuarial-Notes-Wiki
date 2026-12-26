---
id: "capstone-an-205"
exam: "Exam ACIA-CAPSTONE"
topic: "Taxation of Investments"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Taxation+of+Investments
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c3b
  content_hash: sha256:87b2b81ba023e9272ca9b0f23bb5746f99fb4047a65d480e2d79203935279d94
  sources:
    - "PwC Tax Summaries, Canada: Income determination, dividend income and capital gains, sha256:96637b579ffd6c6ea2b145524cdd52ef563b7bb8ace83918d55b40cb77ac2b9a (read for this vault's Taxation of Investments page) — https://taxsummaries.pwc.com/canada/corporate/income-determination"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-205.md
---

A Canadian company pays income tax at 26.5%. It compares a one-year deposit paying 5.20% interest with shares that pay no dividend. The shares will be sold after one year, and half of the capital gain is taxed. What growth rate on the shares gives the same after-tax return as the deposit?

- A) 3.32%
- B) 3.82%
- C) 4.41%
- D) 5.20%
- E) 6.14%

## Explanation

The deposit earns 5.20 × (1 - 0.265) = 3.822% after tax. The tax on a gain is 0.5 × 26.5% = 13.25%, so the growth rate $g$ satisfies

$$g(1 - 0.1325) = 3.822\%, \qquad g = 4.41\%$$

The answer is **C**.

**Why not the others**

- **A** taxes the 3.822% again and does not solve for the rate before tax.
- **B** is the after-tax return on the deposit, which the shares must match after their own tax.
- **D** compares the two before tax.
- **E** exchanges the two tax rates, solving for a deposit rate that would match 5.20% growth.

Source: PwC Tax Summaries, [Canada: Income determination, dividend income and capital gains](https://taxsummaries.pwc.com/canada/corporate/income-determination); Actuarial Notes, *Taxation of Investments*.
