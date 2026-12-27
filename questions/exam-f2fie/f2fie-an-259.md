---
id: "f2fie-an-259"
exam: "Exam F2FIE"
topic: "Mixture Distribution"
learning_objective: "Advanced option pricing"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Mixture+Distribution
  - Concepts/Volatility+Smile
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:84ad4f4519d2e95038322097cc61cbc844a75d58e224106ffe120909bfa048bc
  sources:
    - "Brigo, The general mixture-diffusion SDE and its relationship with an uncertain-volatility option model, section 3, sha256:dc078f769dfd71d6040f81e51457998e84f6d084dc5deb04ab6bfb2cdfcf4b2b — https://arxiv.org/pdf/0812.4052"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-259.md
---

An index is at 100, and interest rates and dividends are zero. A model gives the index level in one year a mixture of two lognormal distributions:

| Component | Probability | Mean | Volatility |
| :--- | ---: | ---: | ---: |
| Weak economy | 1/3 | 92 | 32% |
| Strong economy | 2/3 | 104 | 14% |

For a component with mean $m$ and volatility $\sigma$, the probability of a level below $K$ is $N\left(-\dfrac{\ln(m/K) - \sigma^2/2}{\sigma}\right)$, and the variance of the level is $m^2(e^{\sigma^2} - 1)$.

## Part a (3 points)

Show that the model agrees with today's price, and calculate its probability that the index ends below 60.

### Answer

Mean 100, probability 4.0%

### Explanation

- With no interest or dividends the mean must be today's price: $(92 + 2 \times 104)/3 = 100$.
- Weak economy: $[\ln(92/60) - 0.0512]/0.32 = 1.176$, and $N(-1.176) = 0.1198$
- Strong economy: $[\ln(104/60) - 0.0098]/0.14 = 3.859$, and $N(-3.859) = 0.0001$
- Mixture: $(0.1198 + 2 \times 0.0001)/3 = 0.040$

The distribution function of a mixture is the weighted average of those of its components.

## Part b (3 points)

Calculate the standard deviation of the index level under the mixture.

### Answer

21.9

### Explanation

- Variance in the weak economy: ${}92^2(e^{0.1024} - 1) = 912.6$
- Variance in the strong economy: ${}104^2(e^{0.0196} - 1) = 214.1$
- Average variance: $(912.6 + 2 \times 214.1)/3 = 446.9$
- Variance between the means: $(8^2 + 2 \times 4^2)/3 = 32.0$
- Total: ${}478.9$, with a square root of 21.9

Leaving out the variance between the means would give 21.1.

## Part c (3 points)

The at-the-money option has an implied volatility of 20.5%. A single lognormal with that volatility and a mean of 100 gives a probability of 0.8% of ending below 60. Use Part a to explain which way the model's smile slopes, and state one weakness of the model for hedging.

### Explanation

**Sample answer**

The mixture gives a level below 60 about five times the probability that the single lognormal does, 4.0% against 0.8%. A put struck at 60 is therefore worth much more under the mixture, and it takes a higher volatility in the Black-Scholes formula to match that price. High volatility comes with the lower mean, so the extra weight is on the downside. Implied volatility is highest at low strikes and slopes downwards.

The mixture says where the index may be in one year and nothing about how it gets there. A hedge needs to know how the option's price will change tomorrow when the index moves. Different paths, and so different hedges, are consistent with the same distribution.

**What earns credit:** the fatter lower tail, its link to higher implied volatility at low strikes, and the missing path.

Source: Brigo, [*The general mixture-diffusion SDE and its relationship with an uncertain-volatility option model*](https://arxiv.org/pdf/0812.4052), section 3. The figures are the solution's own.
