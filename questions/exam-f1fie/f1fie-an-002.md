---
id: "f1fie-an-002"
exam: "Exam F1FIE"
topic: "Heath-Jarrow-Morton Model"
learning_objective: "Introduction to option pricing theory"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Heath-Jarrow-Morton+Model
  - Concepts/Interest+Rate+Model
answer: "B"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:c9b22064e327526f4633c41ff1d0b6867035a7fcb7247c27cbefb6e4a0db2c5f
  sources:
    - "Forward Rates (Chapter 18) - Introduction to Stochastic Finance with Market Examples, Definition 18.13 and Proposition 18.14, pp.673-674, sha256:f376ffd3e35cc2c8ca55f94cdf3258f198c10b416bae04ced3e9968aa79b37d5 — https://personal.ntu.edu.sg/nprivault/MA5182/forward_rates.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-002.md
---

An insurer wants to value a callable bond with a Heath-Jarrow-Morton model. The team has chosen a volatility for each forward rate that depends on the path rates have taken. A developer proposes a recombining binomial tree of the short rate, because it runs quickly.

What is the main obstacle to the proposal?

- A) The model must first be calibrated to a drift that makes it reproduce today's bond prices
- B) The short rate's later movements can depend on how it reached its level, and nodes that recombine lose that history
- C) The model describes forward rates only, so it gives no short rate to put on a tree
- D) The model allows arbitrage between bonds of different maturities, so tree prices would depend on the bond used
- E) A one-factor model of this kind cannot be simulated or put on any tree

## Explanation

In a general Heath-Jarrow-Morton model the short rate is not Markov: its drift can depend on the whole history of rates. A recombining tree joins an up-then-down path to a down-then-up path at one node, so it assumes that only the level matters. The tree would have to branch without recombining, and the number of nodes would double at each step. Simulation is the usual choice, with a regression or similar method for the call decision. The answer is **B**.

**Why not the others**

- **A** describes short-rate models. Here today's forward curve is the starting point, and the drift follows from the volatilities.
- **C** is wrong because the short rate is the forward rate for immediate borrowing, $r_t = f(t,t)$.
- **D** is wrong because the condition on the drift is there to rule out arbitrage.
- **E** goes too far. A tree that doesn't recombine is possible for a few steps, and simulation always is.

Special choices of volatility do give a Markov short rate. A constant volatility gives the Ho-Lee model, and one that decays exponentially with maturity gives the Hull-White model.

Source: Privault, *Forward Rates* ([lecture notes](https://personal.ntu.edu.sg/nprivault/MA5182/forward_rates.pdf)), section on the HJM model.
