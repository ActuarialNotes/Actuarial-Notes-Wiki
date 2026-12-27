---
id: "f2fie-an-258"
exam: "Exam F2FIE"
topic: "Model Validation"
learning_objective: "Machine learning, neural networks, application of blockchain on insurance"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Model+Validation
  - Concepts/Data+Preparation
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:51b7d3309c2dfff9aae6de2cff290006e21cf0f554c0302916d65fd5e66e8034
  sources:
    - "scikit-learn, Cross-validation: evaluating estimator performance, grouped data and time series data, sha256:bc75efd814de5de92ac300c08eed2d9c3a8b5f1ef836d87350c20d51f769c78d — https://scikit-learn.org/stable/modules/cross_validation.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-258.md
---

A data science team has built a model of yearly claim cost for car insurance. The data has three years of policies, so most customers appear three times. The team put a random 25% of the rows aside for validation.

It gives you this summary of the validation rows, grouped by predicted cost. Each group has the same number of rows.

| Group | Average predicted | Average actual |
| :--- | ---: | ---: |
| Lowest third | \$200 | \$290 |
| Middle third | \$400 | \$410 |
| Highest third | \$900 | \$790 |

The team writes, "Actual cost is 99% of predicted, so the model is validated."

## Part a (3 points)

Calculate the ratio of actual to predicted cost for each group and in total, and evaluate the team's conclusion.

### Answer

1.45, 1.03, 0.88, and 0.99 in total. The conclusion isn't supported.

### Explanation

- Lowest: ${}290/200 = 1.45$
- Middle: ${}410/400 = 1.03$
- Highest: ${}790/900 = 0.88$
- Total: ${}1{,}490/1{,}500 = 0.99$

The total is right because two errors cancel. The model charges the best third 31% less than they cost and the worst third 14% more. The predictions are spread too widely, which is a common sign of overfitting. With these prices the insurer would attract the customers it undercharges.

## Part b (2 points)

Explain the fault in how the validation rows were chosen, and how to choose them instead.

### Explanation

**Sample answer**

The same customer can be in the training rows for two years and in the validation rows for the third. The model can recognize the customer from fixed details such as address and car, so the validation isn't on new people and the error looks too low.

All of a customer's rows should go to the same side. Because the model will price future years, it is better still to fit on the first two years and validate on the third, and to report results separately for customers who weren't in the first two.

**What earns credit:** the same customers on both sides, and a split by customer or by time.

## Part c (3 points)

Apart from a new split, recommend three things that should be in the validation report before the model is used for pricing.

### Explanation

**Sample answer**

1. **A comparison with the present pricing model** on the same data. A new model has to beat what the insurer already has.
2. **Results for parts of the business,** such as young drivers, each province and new customers, because an average can hide a group that is badly priced.
3. **A review by someone who didn't build the model.** It should cover the data, the code and the direction of each important variable's effect, and say when the model shouldn't be used.

A plan to compare actual and expected cost after launch would also earn credit.

**What earns credit:** three items that test different things, each with a reason.

Source: scikit-learn, [Cross-validation: evaluating estimator performance](https://scikit-learn.org/stable/modules/cross_validation.html), on data with groups and on data ordered in time. The figures are the solution's own.
