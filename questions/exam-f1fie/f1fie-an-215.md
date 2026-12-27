---
id: "f1fie-an-215"
exam: "Exam F1FIE"
topic: "Variance Swap"
learning_objective: "Derivatives and hedging"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Variance+Swap
answer: "A"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:6333b55a8ddfd8cf2ec8db4d46277e67fe79df5a25f1e7ce46036ba875745a67
  sources:
    - "Demeterfi, Derman, Kamal and Zou, More Than You Ever Wanted to Know About Volatility Swaps (1999), section VI, equation 43 and figure 11, sha256:ad289770b42f89cd0046f1e20ae42e4ecc2f15c419e1cd2705576739f762223e — https://emanuelderman.com/wp-content/uploads/1999/02/gs-volatility_swaps.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-215.md
---

A dealer quotes a one-year variance swap on an index at a strike of ${}24^2$ and, for the same index and term, a volatility swap at a strike of 24. The two notionals are matched so that both gain the same amount for a small rise in volatility at 24%. Neither contract has a cap.

A hedge fund can enter either contract on either side at these strikes. Which trade can't lose at maturity, before costs?

- A) Buy the variance swap and sell the volatility swap.
- B) Sell the variance swap and buy the volatility swap.
- C) Buy both swaps and delta hedge them with the index.
- D) No such trade exists, because the two strikes are consistent.

## Explanation

The correct answer is **A**.

Let the volatility notional be $N$. The variance notional is then $N/48$. At a realized volatility $\sigma$ in points, the trade pays

$$\frac{N}{48}\left(\sigma^2 - 24^2\right) - N(\sigma - 24) = \frac{N}{48}(\sigma - 24)^2$$

This is zero at 24 and positive at any other value. The quotes can't both be fair. The volatility strike has to be below the square root of the variance strike.

**Why not the others**

- **(B)** This is the other side of the same trade, so it loses at every level but 24.
- **(C)** Both swaps lose if realized volatility is below 24. They have no exposure to the index level for a delta hedge to remove.
- **(D)** Equal numbers look consistent, but they ignore the convexity of the variance swap's payoff.

Source: Demeterfi, Derman, Kamal and Zou, [*More Than You Ever Wanted to Know About Volatility Swaps*](https://emanuelderman.com/wp-content/uploads/1999/02/gs-volatility_swaps.pdf) (1999), on approximating a volatility swap with a variance swap.
