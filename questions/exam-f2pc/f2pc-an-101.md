---
id: "f2pc-an-101"
exam: "Exam F2PC"
topic: "Machine Learning"
learning_objective: "Estimation of unpaid claims – advanced topics"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Machine+Learning
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:d5de817e6a9127f5f6f2664cc5e6a394a1b4436953060e74689fdea0ef7b1243
  sources:
    - "Duval & Pigeon, Individual Loss Reserving Using a Gradient Boosting-Based Approach (Risks 7(3) 79, 2019), pp. 6-9 and 15, sha256:dd3d305d00c992959d04212eef8a82aa8b47b5c3754664f24b6ce6265a923a02 — https://www.mdpi.com/2227-9091/7/3/79/pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2pc/f2pc-an-101.md
---

An Ontario auto insurer trains a gradient boosting model to predict the ultimate cost of individual accident benefits claims. The training data are 1,000 claims, valued at December 31, 2022.

| Status at December 31, 2022 | Claims | Average paid to date |
| --- | ---: | ---: |
| Settled | 800 | \$4,000 |
| Open | 200 | \$9,000 |

The analyst wants to know the true cost of every training claim, so she trains the model on the 800 settled claims only. The model predicts an average ultimate cost of \$10,500 for the 200 open claims.

By December 31, 2025, all 200 claims have settled, at an average of \$31,000.

## Part a (1.5 points)

Calculate the model's estimate of the unpaid amount on the open claims at December 31, 2022, and its error against the actual outcome.

### Explanation

- Estimate: ${}200 \times (10{,}500 - 9{,}000) =$ **\$0.30 million**.
- Actual: ${}200 \times (31{,}000 - 9{,}000) =$ **\$4.40 million**.
- Error: ${}0.30 - 4.40 =$ **-\$4.10 million, or -93%**.

## Part b (1.5 points)

Explain why training on settled claims alone caused this error.

### Explanation

**Sample answer.** The training set has a selection bias. Claims that have already settled tend to have developed quickly, and quick claims tend to be cheap. The model saw almost no long, expensive claims, so it applied the pattern of simple claims to complex ones.

The open claims were also left out, although they hold useful information. They had already cost more than twice as much as the settled claims.

Duval and Pigeon (2019) found the same effect on a North American accident benefits portfolio. Their model trained on settled claims alone estimated \$14.3 million, against an actual \$67.6 million (*Risks* 7(3), 79, pp. 6 and 15).

## Part c (2 points)

Describe two ways to use the open claims in training, and give one drawback of each.

### Explanation

Any two of these:

1. **Develop the open claims first.** Multiply the paid amount of each open claim by a development factor from an aggregate method such as chain ladder, and train on the result. The drawback is that every open claim of the same age gets the same factor, so any weakness in the aggregate method passes into the training data.
2. **Develop them with an individual model.** Fit a generalized linear model of each claim's yearly payments, and add the predicted payments to the amount paid. It uses each claim's own features, but it is a second model to fit and validate.
3. **Reweight the settled claims.** Give more weight to the settled claims that took a long time to settle, so that they stand in for the claims still open. The drawback is that claims slower than any yet settled still aren't represented.

The three approaches are described by Duval and Pigeon (pp. 6 and 8–9).
