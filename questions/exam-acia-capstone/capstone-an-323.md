---
id: "capstone-an-323"
exam: "Exam ACIA-CAPSTONE"
topic: "Modigliani-Miller Theorem"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Modigliani-Miller+Theorem
  - Concepts/Cost+of+Capital
  - Concepts/Capital+Asset+Pricing+Model
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:9460ea4b720c4525df47778f207461128a97821fd26cc9e2735e6c27664d853a
  sources:
    - "https://www.nobelprize.org/prizes/economic-sciences/1990/press-release/"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-323.md
---

A company with no debt is worth \$600 million. Its cost of capital is 9.0% and its equity beta is 0.80. It borrows \$240 million at 4.5% and uses all the money to buy back shares. There are no taxes, issue costs or costs of distress, and the debt has a beta of zero.

## Part a (3 points)

Calculate the value of the company and of its equity after the change, the new equity beta and the new cost of equity.

### Answer
Company \$600 million, equity \$360 million, beta 1.33, cost of equity 12.0%

### Explanation

- The value of the company doesn't change, so it is \$600 million and the equity is ${}600 - 240 = \$360$ million.
- The debt-to-equity ratio is ${}240/360 = 2/3$.
- The equity beta is ${}0.80(1 + 2/3) = 1.33$.
- The cost of equity is ${}9.0\% + (2/3)(9.0\% - 4.5\%) = 12.0\%$.

## Part b (1 point)

Show that the weighted average cost of capital hasn't changed.

### Explanation

$$\frac{240}{600}(4.5\%) + \frac{360}{600}(12.0\%) = 1.8\% + 7.2\% = 9.0\%$$

## Part c (2 points)

A shareholder who didn't sell complains that the company is now riskier and that the higher cost of equity has lowered the value of the shares. Respond.

### Explanation

- The shareholder is right that each share carries more risk. The equity beta rose from 0.80 to 1.33 because interest is paid first.
- The value of each share hasn't fallen. Fewer shares now have a claim on profit after interest, so expected earnings per share are higher. The higher required return offsets exactly that.
- A shareholder who dislikes the extra risk can sell some shares and buy bonds, which restores the old position. Because investors can do this at no cost, the company's borrowing neither adds nor destroys value.

Source: The Nobel Prize, *Press release, Economic Sciences 1990* (https://www.nobelprize.org/prizes/economic-sciences/1990/press-release/); Actuarial Notes, *Modigliani-Miller Theorem*.
