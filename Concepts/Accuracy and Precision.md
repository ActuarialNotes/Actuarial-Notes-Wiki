---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:0f646cb8b40acfec2ca312a4606670aa42bbf753024020373d8541d4876b416f
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Accuracy and Precision.md
---

**Accuracy and Precision** are two properties of a measurement. **Accuracy** is the closeness of agreement between a measured value and the true value of the quantity being measured. **Precision** is the closeness of agreement between the values obtained by repeating a measurement on the same or similar objects under specified conditions.

The International Vocabulary of Metrology (VIM) separates three properties:

1. **Accuracy.** A measurement is more accurate when its measurement error is smaller. Accuracy is not a quantity and is given no numerical value.
2. **Trueness.** The closeness of agreement between the average of an infinite number of repeated measured values and a reference value. Trueness depends on systematic error only.
3. **Precision.** The closeness of repeated measured values to each other. It is expressed by measures of imprecision, such as the [[Standard Deviation|standard deviation]], the variance or the [[Coefficient of Variation|coefficient of variation]].

Accuracy is related to both trueness and precision. A measurement can be precise without being true, when every repeated value is off by the same amount.

The measurement error of a measured value is the measured value minus a reference value. It is the sum of two components:

> $$\text{Measurement error} = \text{Systematic error} + \text{Random error}$$

- The systematic error is the component that stays constant, or varies in a predictable way, over repeated measurements. An estimate of it is the measurement **bias**.
- The random error is the component that varies in an unpredictable way over repeated measurements. Its distribution is summarized by its expected value, generally assumed to be zero, and its variance.

A correction can be applied to compensate for a known systematic error.

> [!example]- Which scale is more precise, and which has better trueness? {Example}
> Two scales each weigh a 100.0 g reference mass five times:
>
> | Scale A (g) | Scale B (g) |
> | ---: | ---: |
> | 102.1 | 99.0 |
> | 101.9 | 101.5 |
> | 102.0 | 100.5 |
> | 102.1 | 98.5 |
> | 101.9 | 100.5 |
>
> > [!answer]-
> > - Scale A's values have a standard deviation of 0.10 g and Scale B's of 1.22 g, so Scale A is more precise.
> > - Scale A's values average 102.0 g, so its bias is $+2.0$ g. Scale B's values average 100.0 g, so its bias is 0.
> > - Scale B has better trueness.
> > - Scale A's systematic error is known, so subtracting 2.0 g from each reading corrects it.

## Accuracy and precision of an estimator

An [[Estimator|estimator]] has the same two properties. Its [[Bias|bias]] is its systematic error, and its variance measures its imprecision. The [[Mean Square Error|mean square error]] of an estimator $\hat{\theta}$ combines both:

> $$\text{MSE}(\hat{\theta}) = \text{Var}(\hat{\theta}) + \text{Bias}(\hat{\theta})^2$$

> [!example]- Estimator 1 has bias 2 and variance 5. Estimator 2 is unbiased with variance 12. Which has the smaller mean square error? {Example}
> - Estimator 1's mean square error is $5 + 2^2 = 9$.
> - Estimator 2's mean square error is $12 + 0^2 = 12$.
> - Estimator 1 has the smaller mean square error, although it is biased.

In classification, precision is a different quantity, the share of predicted positives that are true positives ([[Confusion Matrix#Precision and accuracy|precision of a classifier]]).

> [!trap] Precision used to mean accuracy
> Repeated values that agree closely show precision only. A scale that reads 102.0 g every time for a 100.0 g mass is precise and still off by 2.0 g. Check the average against a reference value to judge trueness.
