---
id: "capstone-an-318"
exam: "Exam ACIA-CAPSTONE"
topic: "Long-Term Debt"
learning_objective: "A3. Business, economics, and finance"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Long-Term+Debt
  - Concepts/Equity+Capital
  - Concepts/Corporate+Taxation
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:9b4e27477c83dd1c315415076af7067b80d7622301c21ec9d6f8f7818ad56f66
  sources:
    - "https://www.nobelprize.org/prizes/economic-sciences/1990/press-release/"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-318.md
---

A company has 10 million shares and no debt. It needs \$100 million for a plant and can either issue 20-year bonds at 6% or sell 5 million new shares at \$20. Its tax rate is 26.5%.

## Part a (3 points)

Calculate the earnings per share under each plan if profit before interest and tax is (i) \$60 million and (ii) \$20 million.

### Answer
Debt: \$3.97 and \$1.03; equity: \$2.94 and \$0.98

### Explanation

Interest on the bonds is ${}0.06 \times 100 = \$6$ million a year.

| Profit before interest and tax | Debt | Equity |
| :--- | ---: | ---: |
| \$60 million | $(60 - 6)(0.735)/10 = \$3.97$ | ${}60(0.735)/15 = \$2.94$ |
| \$20 million | $(20 - 6)(0.735)/10 = \$1.03$ | ${}20(0.735)/15 = \$0.98$ |

## Part b (2 points)

Calculate the profit before interest and tax at which the two plans give the same earnings per share.

### Answer
\$18 million

### Explanation

$$\frac{(X - 6)(0.735)}{10} = \frac{X(0.735)}{15} \quad\Rightarrow\quad 15X - 90 = 10X \quad\Rightarrow\quad X = 18$$

The tax rate cancels, so it has no effect on this level of profit.

## Part c (4 points)

The finance director recommends the bonds because "earnings per share are higher in every case we expect". Evaluate this argument, and give one other reason for the bonds and two reasons for the shares.

### Explanation

Evaluation:

- Higher earnings per share don't make the shares worth more by themselves. The bonds make the shares riskier, so shareholders require a higher return on them. In a market with no frictions the two effects cancel (Modigliani and Miller).
- Profit of \$20 million is close to the level of \$18 million below which the bonds give lower earnings per share. A bad year would reverse the conclusion.

Another reason for the bonds, either of:

- Interest is deductible, so the debt costs ${}6\%(1 - 0.265) = 4.4\%$ after tax.
- Existing owners keep all their votes and share of the growth.

Reasons for the shares, any two of:

- There is no fixed payment, and the risk of default doesn't rise.
- Bond covenants can limit dividends and more borrowing.
- The company keeps its borrowing capacity for later needs.

Source: The Nobel Prize, *Press release, Economic Sciences 1990* (https://www.nobelprize.org/prizes/economic-sciences/1990/press-release/); Actuarial Notes, *Long-Term Debt* and *Equity Capital*.
