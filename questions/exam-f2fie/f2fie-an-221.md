---
id: "f2fie-an-221"
exam: "Exam F2FIE"
topic: "Two-Factor Gaussian Model"
learning_objective: "Advanced option pricing"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Two-Factor+Gaussian+Model
points: 7
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:54d90147c64a9f767c860890358f25707cf4a236920a4db81a3a16375acb97d9
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-221.md
---

A quantitative team fits a G2++ model each week to at-the-money swaptions. The parameters from three weeks in a row are below. The yield curve and the swaption volatilities hardly changed.

| Week | $a$ | $b$ | $\sigma$ | $\eta$ | $\rho$ | Average pricing error |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 0.52 | 0.041 | 1.21% | 0.94% | -0.71 | 0.9% |
| 2 | 0.18 | 0.052 | 2.05% | 1.83% | -0.95 | 0.9% |
| 3 | 0.61 | 0.038 | 1.15% | 0.90% | -0.68 | 1.0% |

## Part a (2 points)

Explain what the table shows about the calibration.

### Explanation

**Sample answer**

Very different parameters give nearly the same error, so the swaptions used don't pin the parameters down. The error function is flat in some directions, or has several low points. In week 2 a large $\sigma$ and $\eta$ with a correlation near -1 mostly cancel each other, which gives a similar total volatility to the other weeks.

**What earns credit:** equal fits from different parameters, and offsetting between the volatilities and $\rho$.

## Part b (2 points)

Explain why this matters to a dealer who hedges with the model, although the swaptions are priced well every week.

### Explanation

**Sample answer**

Hedge ratios come from how the model says rates move, which depends on the parameters. A jump from week 1 to week 2 changes the hedges when the market hasn't moved, and the trades cost money. Prices of products that weren't in the fit, such as options on the slope of the curve, depend heavily on $\rho$. They would also jump.

**What earns credit:** unstable hedges, and unstable prices for products outside the fitted set.

## Part c (3 points)

Recommend three ways to improve the calibration.

### Explanation

**Sample answer**

1. Add instruments that carry information on correlation, such as caps as well as swaptions, or options on the slope.
2. Limit the parameters to reasonable ranges, for example a floor on $\rho$ above -0.95, or fix one of the speeds from past data.
3. Start each week from last week's values and add a penalty for moving away from them. From time to time, run a global search from many starting points to see if a much better fit exists.

**What earns credit:** three distinct steps, each with a reason.

Source: [*The Gauss2++ Model – A Comparison of Different Measure Change Specifications for a Consistent Risk Neutral and Real World Calibration*](https://arxiv.org/pdf/2006.08004), on calibrating the two-factor model. The figures are the solution's own.
