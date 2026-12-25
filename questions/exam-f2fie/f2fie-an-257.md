---
id: "f2fie-an-257"
exam: "Exam F2FIE"
topic: "Model Validation"
learning_objective: "Machine learning, neural networks, application of blockchain on insurance"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Model+Validation
  - Concepts/Model+Training+and+Evaluation
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:c0dc9ac7b0628781ad8408ac7c056d968e3ad984dc3b06a666617e695f874ab3
  sources:
    - "scikit-learn, Cross-validation: evaluating estimator performance, validation and test sets, sha256:bc75efd814de5de92ac300c08eed2d9c3a8b5f1ef836d87350c20d51f769c78d — https://scikit-learn.org/stable/modules/cross_validation.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-257.md
---

An insurer compares three models for claim cost with four-fold cross-validation. The table gives each model's mean squared error on its training data and on the fold left out.

| Model | Training | Fold 1 | Fold 2 | Fold 3 | Fold 4 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Lasso | 3.9 | 4.1 | 3.9 | 4.4 | 4.0 |
| Random forest | 2.6 | 3.2 | 3.9 | 3.5 | 3.8 |
| Neural network | 0.9 | 2.9 | 5.6 | 3.1 | 4.8 |

A test set was set aside before any of this work.

## Part a (2 points)

Calculate the cross-validation error of each model, and state which one to choose.

### Answer

Lasso 4.10, random forest 3.60, neural network 4.10. Choose the random forest.

### Explanation

- Lasso: $(4.1 + 3.9 + 4.4 + 4.0)/4 = 4.10$
- Random forest: $(3.2 + 3.9 + 3.5 + 3.8)/4 = 3.60$
- Neural network: $(2.9 + 5.6 + 3.1 + 4.8)/4 = 4.10$

The forest has the lowest error on data it wasn't fitted to. The training errors play no part in the choice.

## Part b (2 points)

The lasso and the neural network have the same cross-validation error. Explain what the rest of the table shows about each.

### Explanation

**Sample answer**

The lasso's training and validation errors are close, 3.9 and 4.1, and its folds are alike. It isn't overfitting, but it may be too simple to pick up some patterns.

The network has a training error of 0.9 and a validation error of 4.1, so it has fitted noise. Its folds run from 2.9 to 5.6, which means that its results depend heavily on which data it sees. It might improve with regularization, earlier stopping or more data.

**What earns credit:** the gap between training and validation error for each model, and the spread across folds.

## Part c (3 points)

The random forest has an error of 4.3 on the test set. The analyst then tries the other two models on the same test set, finds that the lasso has an error of 4.0, and reports, "We chose the lasso, with a tested error of 4.0." Evaluate what the analyst did.

### Explanation

**Sample answer**

The analyst used the test set to choose a model, so it is no longer a test. The lasso was picked because it did well on this data, and part of that is luck. Its error on new policies is likely to be higher than 4.0.

The forest's 4.3 against 3.60 deserves attention, though. Some rise is expected, because the forest was the best of three in cross-validation. A larger rise can mean that the test data differs from the training data, for example a later year, or that information leaked between folds.

The analyst should look for the cause, report 4.3 as the forest's tested error, and get new data for a fair test before changing models.

**What earns credit:** the test set used for selection, the likely understatement of the error, and a proper next step.

Source: scikit-learn, [Cross-validation: evaluating estimator performance](https://scikit-learn.org/stable/modules/cross_validation.html), on validation and test sets. The figures are the solution's own.
