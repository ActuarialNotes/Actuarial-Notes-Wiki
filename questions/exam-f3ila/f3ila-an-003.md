---
id: "f3ila-an-003"
exam: "Exam F3ILA"
topic: "Model Selection"
learning_objective: "Risk measurement and assessment"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Model+Selection
  - Concepts/Data+Issues
  - Concepts/Lapse
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:fdfa1b9b9a3aa8903aa67d72fa5c9359830e2c2f521b06a45a0322d00a9cbb57
  sources:
    - "CIA, Use of Models (January 2017), sections 2.1-2.5, 4, sha256:45c5af8ea1cbe24ccff430365d8aa14be1b6d5be22be10744566267af0b5abb9 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35195&fid=14694"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/f3ila-an-003.md
---

A life insurer needs a model of lapses on a savings product, to use in its economic capital model. Policyholders can surrender for a guaranteed cash value. The concern is a sharp rise in interest rates.

The insurer has seven years of data. Interest rates moved by less than 1 percentage point in that time. Three models are proposed:

| Model | Description | Average error on data used to fit | Average error on data held back |
| :--- | :--- | ---: | ---: |
| 1 | One lapse rate for all years | 1.1% | 1.2% |
| 2 | A base rate plus an increase that depends on the gap between market rates and the policy's credited rate. The size of the increase is judgment | 0.8% | 0.9% |
| 3 | A machine learning model with 40 inputs | 0.2% | 1.9% |

## Part a (2 points)

Interpret the two error columns for Model 3.

### Explanation

Model 3 fits the data it was given closely and predicts new data worse than the other two. It has **overfitted**: with 40 inputs and only seven years, it has learned random variation in the data as if it were a pattern. The error on data held back is the one that matters for prediction.

## Part b (2 points)

Explain why the data can't show which model is best for a capital model.

### Explanation

- Capital depends on a **sharp rise in interest rates**, and the data has no such period. All three models are tested only on calm years.
- Every error in the table therefore measures performance in normal conditions. Model 1 looks acceptable on that test, even though it says that lapses don't respond to interest rates at all.

## Part c (3 points)

Recommend a model, and justify the choice with one quantitative and one qualitative reason. State one weakness of your choice.

### Explanation

Recommend **Model 2**.

- **Quantitative:** it has the lowest error on data held back, 0.9%.
- **Qualitative:** it contains the reason that policyholders would leave when rates rise, which is the risk that the capital is meant to cover. It is also simple enough to explain and challenge.
- **Weakness:** the size of the increase is judgment, because no data supports it. The capital result depends heavily on that parameter.

Another choice can earn credit if it is argued from the purpose of the model. Model 1 would need a separate stress for a rise in rates.

## Part d (2 points)

Describe two steps to take before the recommended model is used.

### Explanation

Any two:

- **Sensitivity tests:** change the judgment parameter over a plausible range and report the effect on capital.
- **Outside evidence:** compare the parameter with the experience of other insurers or countries in a period of rising rates, or with OSFI's prescribed lapse shocks.
- **Independent validation:** have someone who didn't build the model review its specification, its data and its code.
- **Documentation:** record the purpose, the limits of the data and why this model was chosen.

Source: CIA, *Use of Models* educational note (January 2017), sections 2.1 to 2.5 and 4.
