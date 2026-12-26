---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:38ff3fb3fd2a359c1f8b9b5e87d94149392dca18dfcdd0436bc7742ffa8a97ca
  sources:
    - "Google, What is Machine Learning?, whole page — https://developers.google.com/machine-learning/intro-to-ml/what-is-ml (sha256 5346c1aada9ac935b21952d6daf435c787ca728d4868c65dc69e6e1e4a7126e8)"
    - "James et al., An Introduction to Statistical Learning, 1st ed., 7th printing (authors' copy), sections 2.1.4-2.2.2, 4.6.6, ch. 6 — https://www.statlearning.com/s/ISLR-Seventh-Printing.pdf (sha256 dd6997f961a132293e79cdf1b4969be666dcd4a1660fc5716691b46e29e118f9)"
    - "Google ML Crash Course: L2 regularization, whole page — https://developers.google.com/machine-learning/crash-course/overfitting/regularization (sha256 f7d37a1f95602c8626a0174596943c778968d5bb775d2503fe3824fe6873839b)"
    - "scikit-learn: Cross-validation, introduction — https://scikit-learn.org/stable/modules/cross_validation.html (sha256 bc75efd814de5de92ac300c08eed2d9c3a8b5f1ef836d87350c20d51f769c78d)"
    - "Avanzi et al., case estimates in neural networks for individual reserving, pp. 1-2 — https://arxiv.org/pdf/2601.05274v2 (sha256 35b4e2a58fed2c01d93f84a0279fe7b2a5b42b430ff3308ff3b684e06d670d0d)"
    - "Richman and Wuthrich, From Chain-Ladder to Individual Claims Reserving, pp. 1-4 — https://arxiv.org/pdf/2602.15385v2 (sha256 04aa1921b827c433ad40d7af8a7f8594f0b40d647887982c5a4f70587879eaef)"
    - "Henckaerts et al., Boosting insights in insurance tariff plans with tree-based machine learning methods, abstract, sections 1-2, 5 — https://arxiv.org/pdf/1904.10890 (sha256 3ed72840f8d3f8d4ed6fd303f54ded328488329233fd79d02a74544424d01a56)"
    - "Yao, Clustering in Ratemaking (CAS Discussion Paper Program, 2008), sections 1-3 — https://www.casact.org/pubs/dpp/dpp08/08dpp170.pdf (sha256 9fb747e02a875f953bbe6396e3dc15bbda4a585147c134757edd0e9e19f074d5)"
    - "Google, Production ML systems: Monitoring pipelines, whole page — https://developers.google.com/machine-learning/crash-course/production-ml-systems/monitoring (sha256 db43c826e912af686b5538309722be1b3269971335804d524b442a056f8c8824)"
    - "Google, Dividing the original dataset, whole page — https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets (sha256 4124826e91d80ddab082a1ff469697a9ff889f95cd6ab8950b434e7242c1d64a)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Machine Learning.md
---

**Machine Learning** is the training of a model on data so that it can make predictions or find patterns in new data. The model is judged by its error on data it has not seen. For a numerical response this test error is

> $$\text{MSE}_{\text{test}} = \frac{1}{m}\sum_{i=1}^{m}\left(y_i - \hat{f}(x_i)\right)^2$$

- $\hat{f}$ is the model fitted to the training data.
- $(x_i, y_i)$ is one of $m$ observations held out of the fitting.

> [!example]- Which model should be chosen for claim severity? {Example}
> Three models are fitted to the same training claims. The errors are mean squared errors in millions.
>
> | Model | Training error | Validation error |
> | :--- | ---: | ---: |
> | Two-variable linear model | 9.0 | 9.2 |
> | Boosted trees, 200 trees | 6.1 | 6.8 |
> | Boosted trees, 5,000 trees | 2.3 | 8.7 |
>
> - The 200-tree model has the lowest error on held-out claims.
> - The 5,000-tree model has [[Overfitting|overfitted]], since its training error is far below its validation error.
> - The linear model underfits, with a high error on both.
> - A third, untouched test set gives the chosen model's error for reporting.

## Types of learning

| Type | Data | Task | Insurance use |
| :--- | :--- | :--- | :--- |
| [[Supervised Learning\|Supervised]] | Responses recorded | Predict a number (regression) or a class (classification) | Claim frequency, claim severity, fraud detection |
| [[Unsupervised Learning\|Unsupervised]] | No response | Find groups or directions | Grouping territories |

Two further types are reinforcement learning, which learns from rewards for its actions, and generative models, which produce new content.

Common supervised methods are [[Generalized Linear Model|generalized linear models]], [[Random Forest|random forests]], [[Boosting|boosting]] and [[Neural Network|neural networks]]. More flexible methods can fit more complex relationships and are harder to interpret.

## Building a model

1. **Split the data** into training, validation and test sets. With little data, [[Cross-Validation|cross-validation]] replaces the single validation set.
2. **Prepare the predictors.** [[Feature Engineering|Feature engineering]] builds useful variables from raw ones. Feature scaling puts them on a common scale, which matters for methods that use distances, such as nearest neighbours, or that penalize coefficients.
3. **Fit and tune.** [[Regularization|Regularization]] adds a penalty for complexity, and the validation error sets its strength ([[Hyperparameter|hyperparameters]]).
4. **Evaluate once on the test set**, then monitor the model in use ([[Model Validation|model validation]]).

The generalization error is the expected error on new data. For squared error it is the sum of squared bias, variance and irreducible noise ([[Bias-Variance Tradeoff|bias-variance tradeoff]]).

## Pricing segmentation

Tree-based models can discover interactions between rating factors. In a 2020 study of a Belgian motor portfolio, boosted trees outperformed [[Generalized Linear Model|GLMs]]. Prices have to be explained to regulators and other stakeholders, which makes a model that cannot be interpreted hard to use. Clustering can group postcodes into rating territories.

## Individual claim reserving

Triangle methods add claims together before projecting them. A machine learning model can estimate the ultimate cost of each open claim from its payments, its [[Case Reserves|case estimates]] and its characteristics.

| Advantages | Challenges |
| :--- | :--- |
| Uses information lost when claims are aggregated | Claims data are censored, since open claims are incomplete, and claims are infrequent |
| Can fit complex relationships | Forecasts are harder to interpret |
| Case estimates can improve predictions, more so where other data are sparse | The value of case estimates depends on each insurer's process |
| Gives an estimate for every reported claim | Claims not yet reported ([[IBNR]]) need a separate model |

> [!example]- Why can the individual model beat a triangle after a change in claim mix? {Example}
> - The share of injury claims rises from 10% to 20%, and injury claims cost ten times as much as the rest.
> - Average cost moves from $0.10(10) + 0.90(1) = 1.9$ to $0.20(10) + 0.80(1) = 2.8$ units, a rise of 47%.
> - A triangle of all claims projects recent years with patterns from the old mix.
> - A model with claim type as a predictor recognizes the change claim by claim.

> [!trap] Tuning on the test set
> If the test data are used to choose between models, the reported error is too low, because the choice has been fitted to those data.
