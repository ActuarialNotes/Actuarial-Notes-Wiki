---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:1a64b6a20d3eb838626ba5b45a438e4ca5e246a0696526b90d5191ba6e97dbc0
  sources:
    - "scikit-learn, Preprocessing data, on standardization, ranges and outliers, sha256:0d90381c7e5cb0f62efbc50d4f49000064a2be17c83057636721da8259176b73 — https://scikit-learn.org/stable/modules/preprocessing.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Feature Scaling.md
---

**Feature Scaling** is putting the predictors of a model on a common scale before the model is fitted. It matters when a method adds up or compares predictors measured in different units, such as age in years and income in dollars.

The most common method is **standardization**, which for each value $x$ of a predictor is

> $$z = \frac{x - \bar x}{s}$$

- $\bar x$ is the predictor's mean in the training data.
- $s$ is its standard deviation in the training data.

The scaled predictor has a mean of 0 and a standard deviation of 1.

> [!example]- Which of these policyholders is more like the first? {Example}
> | | Age | Income |
> | :--- | ---: | ---: |
> | A | 30 | 60,000 |
> | B | 32 | 64,000 |
> | C | 65 | 61,000 |
>
> The standard deviations are 15 years and $\$20{,}000$.
>
> > [!answer]-
> > - Without scaling, the distance from A is about 4,000 to B and 1,001 to C. Income decides it, and C looks closer.
> > - With scaling, the differences for B are $2/15 = 0.13$ and $4{,}000/20{,}000 = 0.20$, a distance of 0.24.
> > - For C they are $35/15 = 2.33$ and $0.05$, a distance of 2.33.
> > - B is the closer match.

## Other methods

**Min-max scaling** moves the values into the range from 0 to 1:

> $$x' = \frac{x - x_{\min}}{x_{\max} - x_{\min}}$$

**Robust scaling** uses the median and the interquartile range, so that a few extreme values don't set the scale:

> $$x' = \frac{x - \text{median}}{Q_3 - Q_1}$$

| Method | Suits | Weakness |
| :--- | :--- | :--- |
| Standardization | Most methods, and predictors with no fixed limits | The mean and standard deviation are moved by extreme values |
| Min-max | Neural networks and predictors with known limits | One extreme value squeezes all the others together |
| Robust | Skewed data such as claim amounts | The scaled values have no fixed range |

A log transform is different, because it changes the shape of a distribution and not only its scale. The two are often used together, the log first.

## Which models need it

| Needs scaling | Doesn't need it |
| :--- | :--- |
| Ridge and lasso [[Regularization\|regularization]], since the penalty depends on the size of each coefficient | [[Decision Tree\|Decision trees]] and forests, which only compare a predictor with a cut point |
| [[Clustering\|Clustering]] and nearest neighbours, which use distances | [[Generalized Linear Model\|GLMs]] with no penalty, whose predictions don't change |
| [[Principal Components Analysis\|Principal components]], which follow the predictor with the largest variance | |
| [[Neural Network\|Neural networks]], which train faster and more reliably | |

## Avoiding leakage

The mean, standard deviation and other figures come from the training data alone, and are then applied unchanged to the validation and test data and to new cases.

> [!example]- How is a new policyholder's age scaled? {Example}
> - In the training data ages have a mean of 45 and a standard deviation of 15.
> - A new policyholder is 60, so $z = (60 - 45)/15 = 1.0$.
> - The mean of the new cases isn't used, even if it is different.

> [!trap] Scaling before splitting the data
> Figures worked out on all the data let the training set learn something about the test set, so the test result looks better than it should.
