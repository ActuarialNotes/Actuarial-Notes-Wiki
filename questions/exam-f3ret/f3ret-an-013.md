---
id: "f3ret-an-013"
exam: "Exam F3RET"
topic: "Stochastic Processes"
learning_objective: "Mathematics of financial risks"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Stochastic+Processes
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:e0a885599f54b2964a4fa2e9cdf06d8993d2285c28f68494523ea234bb659b9b
  sources:
    - "Wikipedia, Autoregressive model (AR(1) mean and variance), sha256:25b3f2dfd89e3bf6bdaeaa6704d3efac90de86b3ed690bdc6f8c7edcc256aaeb — https://en.wikipedia.org/wiki/Autoregressive_model"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-013.md
---

An actuary models the long bond yield $r_t$, in percent, at the end of each year. The yield is 2.4 today, and

$$r_{t+1} = r_t + 0.25(4.0 - r_t) + 0.8\,\varepsilon_{t+1}$$

where each $\varepsilon$ is an independent standard normal variable.

## Part a (2 points)

Calculate the expected yield three years from now, in percent to two decimal places.

### Answer

3.33

### Explanation

The expected gap to 4.0 shrinks by a factor of 0.75 each year. It is $-1.6$ today, so after three years it is $-1.6 \times 0.75^3 = -0.675$. The expected yield is ${}4.0 - 0.675 = \mathbf{3.33}$ (3.325 before rounding).

## Part b (2 points)

Calculate the standard deviation of the yield three years from now. Compare it with a random walk that has the same yearly shocks.

### Explanation

Each year's shock is also cut by 0.75 for every year that follows it:

$$0.8^2\left(1 + 0.75^2 + 0.75^4\right) = 1.2025, \qquad \sqrt{1.2025} = 1.10$$

In a random walk nothing fades, so the standard deviation is ${}0.8\sqrt{3} = 1.39$. At 20 years the random walk reaches 3.58, while this model settles at ${}0.8/\sqrt{1 - 0.75^2} = 1.21$.

## Part c (2 points)

The plan is deciding how much of its interest rate risk to hedge. Explain how the choice between the two processes affects the decision.

### Explanation

Points to make:

- The mean-reverting model expects yields to rise, so it expects the liability to fall. It makes hedging now look expensive.
- The random walk expects no change and has a wider range, so it makes hedging look more useful.
- The level of 4.0 and the speed of 0.25 are assumptions, and short histories of rates don't settle them.

**Sample answer.** The mean-reverting model favours waiting, because it assumes that yields will recover from 2.4 toward 4.0. That conclusion was put in with the assumption and isn't evidence for it. The random walk gives no reward for waiting and shows more risk, so it supports a higher hedge. I would show the committee both, and ask how much the plan would lose if it waited and the yields didn't rise.

Source: Actuarial Notes, *Stochastic Processes*.
