---
id: "f2fie-an-219"
exam: "Exam F2FIE"
topic: "Deterministic-Shift Extension"
learning_objective: "Advanced option pricing"
difficulty: medium
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Deterministic-Shift+Extension
answer: "C"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:3c32bb9d5b7e66c011ece6686db8267b63822c4e54cb92d533c84efa9e19f7cf
  sources:
    - "Bingham, interest rate lecture notes 3a, sha256:2461986911df571991ec17743d25f8e03fb97a3ffba892cec350d0604ce37694 — https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3a.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-219.md
---

A bank uses a CIR++ model, $r_t = x_t + \varphi(t)$. Overnight the market's yield curve rises by 0.25% at every maturity and no option volatility changes. The bank keeps the parameters and starting value of $x$ and recalculates the shift. What changes in the model?

- A) The volatility of the short rate rises, because $\sigma\sqrt{x}$ depends on the level of rates.
- B) The speed of mean reversion has to be fitted again, because the old one no longer matches the curve.
- C) The shift rises by 0.25% at every date, and the random part of the short rate is the same as before.
- D) Bond options lose their exact formulas until the model is fitted again.
- E) The shift stays the same, and $x$ is moved up by 0.25% at every date.

## Explanation

The shift is the market's forward curve less the curve given by the model for $x$. A parallel rise of 0.25% in yields raises every forward rate by 0.25%, so $\varphi(t)$ rises by the same amount. The process for $x$ hasn't changed, so neither has the way rates move at random.

**Why not the others**

- **A** — The volatility depends on $x$, not on $r$, and $x$ is unchanged.
- **B** — The shift does the fitting to the curve for any parameters of $x$.
- **D** — The formulas for $x$ still hold, with the new market prices in them.
- **E** — Reverses the two parts. The market's curve enters only through the shift.

Source: Bingham, [interest rate notes, chapter III](https://www.ma.ic.ac.uk/~bin06/ULL-Int/ullint3a.pdf), on CIR++. The figures are the solution's own.
