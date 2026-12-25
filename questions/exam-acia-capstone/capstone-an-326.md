---
id: "capstone-an-326"
exam: "Exam ACIA-CAPSTONE"
topic: "Financial Distress"
learning_objective: "A3. Business, economics, and finance"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Financial+Distress
  - Concepts/Capital+Structure
  - Concepts/Corporate+Taxation
  - Concepts/Modigliani-Miller+Theorem
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c4b
  content_hash: sha256:b91f3384c6a7350f08612a2d509c284b8265815b5c90982086972cfb26891d14
  sources:
    - "Damodaran, Dealing with Distress in Valuation, sha256:bde6bad1ff1fee2a095641d9f79429db780397f465253ffff50473b874e3a957 — https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/NewDistress.pdf"
    - "Andrade and Kaplan, How Costly is Financial (not Economic) Distress? (NBER working paper 6145, 1997), abstract, sha256:f02de4e9b0eb479a419eae6378f8e226f27c14eaa26a303f39208eda5d562b28 — https://www.nber.org/papers/w6145"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-326.md
---

A company with no debt is worth \$500 million. Its tax rate is 26.5%. If it became distressed, the costs would be worth \$150 million. Its adviser gives these estimates:

| Permanent debt (\$ million) | Probability of distress |
| ---: | ---: |
| 0 | 0% |
| 100 | 3% |
| 200 | 10% |
| 300 | 28% |
| 400 | 55% |

## Part a (3 points)

Calculate the value of the company at each level of debt under the trade-off theory, and identify the best level in the table.

### Answer
\$200 million of debt, with a value of \$538.0 million

### Explanation

The value is ${}500 + 0.265D - 150p$. In millions of dollars:

| Debt | Tax saving | Expected cost of distress | Value |
| ---: | ---: | ---: | ---: |
| 0 | 0 | 0 | 500.0 |
| 100 | 26.5 | 4.5 | 522.0 |
| 200 | 53.0 | 15.0 | **538.0** |
| 300 | 79.5 | 42.0 | 537.5 |
| 400 | 106.0 | 82.5 | 523.5 |

Moving from \$200 million to \$300 million adds \$26.5 million of tax saving and \$27.0 million of expected cost.

## Part b (2 points)

Give two direct and two indirect costs that could make up the \$150 million.

### Explanation

Direct costs, any two of:

- fees of lawyers and accountants
- fees of a trustee
- court costs

Indirect costs, any two of:

- customers who leave because they doubt the company's future
- suppliers who ask for cash
- skilled staff who resign
- good projects dropped for lack of money, or poor risky ones taken
- assets sold in a hurry for less than they are worth

## Part c (2 points)

State how the best level of debt would change if the company's main assets were office buildings and not patents and a research team. Explain.

### Explanation

It would be higher.

- Buildings can be sold to others for close to their value, so less is lost in distress. A research team may leave, and unfinished patents are worth little to another owner.
- With a smaller cost if distress happens, the expected cost rises more slowly with debt. The tax saving is worth pursuing further.

Source: Damodaran, *Dealing with Distress in Valuation* (https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/NewDistress.pdf); Andrade and Kaplan, *How Costly is Financial (not Economic) Distress?* (NBER working paper 6145, 1997) (https://www.nber.org/papers/w6145); Actuarial Notes, *Financial Distress*.
