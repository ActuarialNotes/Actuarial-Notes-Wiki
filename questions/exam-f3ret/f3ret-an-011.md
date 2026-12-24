---
id: "f3ret-an-011"
exam: "Exam F3RET"
topic: "Financial Time Series"
learning_objective: "Mathematics of financial risks"
difficulty: medium
type: multiple-choice
bloom: evaluate
wiki_link:
  - Concepts/Financial+Time+Series
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:2b256d847992846509a00bed552536ebb2ea86b7f158854c348d160bf60c8797
  sources:
    - "Ratliff-Crain, Van Oort, Bagrow, Koehler & Tivnan, Revisiting Cont's Stylized Facts for Modern Stock Markets (arXiv 2311.07738), list of the facts and results for each, sha256:b496e23411069a9643fcc75ed3ccbf680d6da48196486454e2d8489bf53200fb — https://arxiv.org/pdf/2311.07738"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-011.md
---

After a very bad week for shares, a plan's investment manager tells the committee: "Studies find almost no correlation between one day's return and the next. Last week's losses therefore tell us nothing about the risk we face this week."

Which finding, if it holds for the fund's shares, is the strongest evidence against the manager's conclusion?

- A) The average daily return over 20 years is positive
- B) Monthly returns are closer to a normal distribution than daily returns are
- C) Shares of different companies fall together on the worst days
- D) The absolute size of daily returns is positively correlated with the size a week later

## Explanation

The answer is **D**. The manager is right that direction is hard to predict, and wrong to extend that to risk. When the size of returns is correlated over time, a week of large moves makes large moves more likely this week. The returns are uncorrelated and still dependent.

**Why not the others**

- **A** is about the long-run average, which says nothing about how risk changes from week to week.
- **B** describes what happens when returns are added over longer periods. It doesn't link last week to this week.
- **C** describes dependence between companies on the same day, and the manager's claim is about dependence over time.

Source: Actuarial Notes, *Financial Time Series*; Ratliff-Crain, Van Oort, Bagrow, Koehler and Tivnan, *Revisiting Cont's Stylized Facts for Modern Stock Markets*, https://arxiv.org/abs/2311.07738
