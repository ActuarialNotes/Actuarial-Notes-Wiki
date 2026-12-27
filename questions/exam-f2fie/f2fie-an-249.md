---
id: "f2fie-an-249"
exam: "Exam F2FIE"
topic: "Big Data"
learning_objective: "Machine learning, neural networks, application of blockchain on insurance"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Big+Data
  - Concepts/Data+Preparation
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:a9fedb846e3de3ef8026923812dccd744c868d3549fc46a12e211dab0ad5d25c
  sources:
    - "American Academy of Actuaries, Big Data and the Role of the Actuary (2018), on data quality, chance patterns and professional duties, sha256:e49569581e9e2c6d273adb36ffb55020b1c1499efbca2c08c5b353019da74fda — https://www.actuary.org/wp-content/uploads/2018/06/BigDataAndTheRoleOfTheActuary.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-249.md
---

A data scientist at a car insurer builds a claim frequency model from 1,400 variables bought from a data seller. The strongest new variable is "number of streaming services paid for". It lowers the error on the training data by 2%. She proposes to use it for rating next month. You are the pricing actuary.

## Part a (3 points)

Explain why the variable might be useless even though it lowers the error.

### Explanation

**Sample answer**

With 1,400 variables, some will match the claims in this data by chance. The strongest is the one most likely to have been helped by luck. The error was also measured on the data used to fit the model, where any extra variable can only help.

It may be a real pattern with another cause. The number of services may go with age or the number of drivers at home. If those are already rated on, or should be, the new variable adds little.

**What earns credit:** chance among many variables, error measured on training data, and a possible common cause.

## Part b (2 points)

Describe a test that would show whether the variable helps.

### Explanation

**Sample answer**

Fit the model with and without the variable on some of the data, with every choice of variables made inside that part. Compare the two on data that wasn't used for any choice, preferably a later year. The variable should also have an effect in the same direction in each year and each region.

**What earns credit:** data kept out of the variable selection, and stability over time or place.

## Part c (3 points)

Suppose the variable passes. State three other matters you would settle before approving it.

### Explanation

**Sample answer**

- **Fairness.** It may stand in for income, age or another characteristic that can't be used or that would treat a group unfairly. I would test how premiums change by group.
- **Privacy.** I would ask how the seller got the data, whether customers agreed, and whether the law allows its use for rating.
- **Explanation.** A customer or the regulator will ask why paying for television raises a premium. If there is no reason we can give, I wouldn't use it. I remain responsible for the work even though I didn't build the model.

Whether the seller will keep supplying the data, and how customers could change it, would also earn credit.

**What earns credit:** three separate matters, each tied to this variable.

Source: American Academy of Actuaries, [*Big Data and the Role of the Actuary*](https://www.actuary.org/wp-content/uploads/2018/06/BigDataAndTheRoleOfTheActuary.pdf) (June 2018), on data quality, spurious correlation and professional responsibilities. The insurer and its figures are the solution's own.
