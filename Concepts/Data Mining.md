---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:60b00c6fcf8e80f91198aca9071293bef638cd365894d0728dd807ee3736869e
  sources:
    - "Werner and Modlin, Basic Ratemaking (CAS, 5th ed., 2016), pp. 183-185, https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c"
    - "James, Witten, Hastie and Tibshirani, An Introduction to Statistical Learning, 2nd ed. (2021), sections 2.1.2, 2.1.3, 5.1 and 8.1.1, https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Data Mining.md
---

**Data Mining** is the search of a large data set for patterns that were not specified in advance, such as groups of similar risks, useful cut points and interactions between variables. In ratemaking its results are not necessarily used as rate differentials. They mostly improve a [[Generalized Linear Model|generalized linear model]] (GLM) that sets the differentials. Werner and Modlin survey five techniques:

| Technique | What it does | Use in ratemaking |
| :--- | :--- | :--- |
| Factor analysis, including [[Principal Components Analysis\|principal components]] | Combines correlated variables into a few scores | Turns vehicle weight, height and horsepower into one vehicle symbol |
| [[Clustering\|Cluster analysis]] | Groups small units so that each group is alike | Combines postal codes into territories |
| CART ([[Decision Tree\|classification and regression trees]]) | Splits the data by a sequence of if-then conditions | Shortens a list of variables and shows interactions |
| MARS (multivariate adaptive regression splines) | Fits straight lines between breakpoints it selects | Chooses the bands for a continuous variable, such as amount of insurance |
| [[Neural Network\|Neural network]] | Learns the structure of the data by training | Shows what a GLM is missing, though it is hard to explain |

> [!example]- Which technique suits each of these three problems in a homeowners rating review? {Example}
> 1. The insurer has 900 postal codes, most with few claims, and wants about 20 territories.
> 2. Ten highly correlated census variables describe each neighbourhood.
> 3. The GLM treats amount of insurance as a category, and the current bands were chosen by judgement.
>
> > [!answer]-
> > - (1) Cluster analysis, which combines postal codes with similar experience into larger groups.
> > - (2) Factor analysis, which replaces the ten variables with a few uncorrelated scores.
> > - (3) MARS, whose breakpoints can serve as the limits of the bands.

## Ways data mining improves a GLM

The techniques can:

1. Shorten a long list of possible rating variables.
2. Suggest how to group the levels of a variable.
3. Reduce a variable with many thin levels to fewer homogeneous ones, for example from 100 to 20.
4. Identify [[Interaction|interactions]] to test in the GLM.

> [!example]- Where does a tree split driver age? {Example}
> Six age groups have equal exposure. Their claim frequencies per 100 cars are:
>
> | Age | 20 | 25 | 35 | 45 | 55 | 70 |
> | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
> | Frequency | 12 | 11 | 6 | 5 | 6 | 7 |
>
> A regression tree chooses the split with the smallest total of squared differences from the two group means.
>
> > [!answer]-
> > - Splitting between 25 and 35 gives means of $11.5$ and $6.0$.
> > - The squared differences total $0.5 + 2.0 = 2.5$.
> > - The next best split, between 20 and 25, gives $0 + 22 = 22.0$, so the tree splits between 25 and 35.
> > - The result suggests testing a young driver band in the GLM. The GLM then estimates the differential with the other rating variables in the model.

## Non-parametric approaches

A **parametric** approach assumes the form of the relationship and estimates its parameters. A log-link GLM assumes that $\ln \mu$ is a sum of terms chosen by the modeller. A **non-parametric** approach makes no explicit assumption about the form, and seeks a fit close to the data without being too rough. Trees, nearest-neighbour averages and smoothing splines are examples.

| | Parametric | Non-parametric |
| :--- | :--- | :--- |
| Main strength | Needs fewer observations | Can fit a much wider range of shapes |
| Main weakness | Fits badly if the assumed form is wrong | Needs far more observations, and can follow random noise |
| Result | Coefficients that convert to rate differentials | Can be hard to interpret |

> [!example]- Should the actuary use a GLM or a non-parametric method for 1,200 commercial policies with 60 claims? {Example}
> - A GLM with a few well-supported variables is the safer choice.
> - Non-parametric methods need many more observations for an accurate estimate, and 60 claims are few.
> - A flexible method would be likely to fit random variation in those claims.

## Checking a pattern before using it

A search over many variables will find some patterns by chance. The actuary tests a candidate variable on data the search did not use ([[Cross-Validation|cross-validation]] or a holdout sample), checks that it is consistent over time, and asks whether it has a sensible explanation. Permitted use is a separate question, because [[Risk Classification Restrictions|regulation can prohibit]] a variable that predicts well.

> [!trap] Filing the output of a data mining technique as the rates
> A tree or a neural network can show which variables matter without giving differentials that are stable or explainable. The usual next step is to test its findings in the GLM.
