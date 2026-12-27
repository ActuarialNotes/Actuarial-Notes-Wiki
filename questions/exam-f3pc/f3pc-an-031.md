---
id: "f3pc-an-031"
exam: "Exam F3PC"
topic: "Extreme Value Theory"
learning_objective: "Economic capital modelling and aggregation of risks"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Extreme+Value+Theory
  - Concepts/Parameter+Risk
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:06350aaab6ddf77f2c229c59f7da8a0d8581ffcc4d32b1df6e03ed28f130e068
  sources:
    - "McNeil, Estimating the Tails of Loss Severity Distributions Using Extreme Value Theory (ASTIN Bulletin 27, 1997), pp. 13, 16-19, sha256:8ca94ad74c39c419443d988ce11b36b8a016ecae19e229bc11b7d13f4d00e3ed — https://www.casact.org/library/astin/vol27no1/117.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/f3pc-an-031.md
---

An actuary fits generalized Pareto distributions to the same set of fire losses above two thresholds and reports the 99.99th percentile. Amounts are in millions of Danish kroner.

| Threshold | Losses above it | Shape $\xi$ | 99.99th percentile |
| ---: | ---: | ---: | ---: |
| 10 | 109 | 0.50 | 306 |
| 20 | 36 | 0.68 | 477 |

## Part a (3 points)

Explain the trade-off in choosing a threshold, and use it to say why the two answers differ.

### Explanation

- The theory describes excesses over a *high* threshold. If the threshold is too low, ordinary losses are included, the generalized Pareto form does not yet hold, and the estimate is **biased**.
- If it is too high, few losses are left, so the parameters are uncertain and the estimate has a **high variance**.
- Above 20 there are only 36 losses. A few very large ones have more weight, so the fitted tail is heavier (0.68 against 0.50) and the percentile is higher.

Source: A. J. McNeil, "Estimating the Tails of Loss Severity Distributions Using Extreme Value Theory", *ASTIN Bulletin* 27 (1997).

## Part b (3 points)

With the threshold at 10, removing the single largest loss of 263 lowers the percentile to 201. Adding one loss of 350 raises it to 469. State what this shows, and how the actuary should present the result.

### Explanation

One observation in 109 moves the answer by hundreds of millions, so the estimate rests on a handful of events. The actuary should:

- give a range, such as 200 to 480, and not one figure
- show the results for several thresholds and with the largest loss left out
- check that the largest losses are recorded correctly and are relevant today
- say that the percentile lies far beyond most of the data.

## Part c (2 points)

State whether the method should therefore be rejected, and why.

### Explanation

It should not be rejected for that reason. Any method has the same few large losses to work with, and a lognormal fitted to all the losses would hide the uncertainty without removing it. In McNeil's study the lognormal gave a 99.99th percentile of 239, below the largest loss observed in eleven years. Extreme value theory uses the relevant data and makes the uncertainty visible.
