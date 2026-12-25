---
id: "capstone-an-132"
exam: "Exam ACIA-CAPSTONE"
topic: "Individual Risk Model"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Individual+Risk+Model
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:cbbea6e29bdf043ff7118ec2ee9b045a6485a3abb52cd9b8acbd5aaa616dfcb3
  sources:
    - "Actuarial Community, Loss Data Analytics, section 5.2, sha256:09489050a45e6eb2ee0d96804458eb22c936a61716227e08ad0398b9cba870d4 — https://openacttexts.github.io/Loss-Data-Analytics/ChapAggLossModels.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-132.md
---

A one-year group policy covers 700 employees. Each has at most one claim, independently of the others.

| Class | Employees | Probability of a claim | Mean claim (\$) | Standard deviation of a claim (\$) |
| --- | ---: | ---: | ---: | ---: |
| Office | 500 | 0.02 | 3,000 | 1,500 |
| Field | 200 | 0.05 | 8,000 | 4,000 |

## Part a (1 point)

Calculate the expected total claims, in dollars.

### Answer

110000

### Explanation

${}500(0.02)(3{,}000) + 200(0.05)(8{,}000) = 30{,}000 + 80{,}000 = 110{,}000$.

## Part b (3 points)

Calculate the standard deviation of the total claims, to the nearest dollar.

### Answer

29643

### Explanation

For one employee with claim probability $q$, mean $\mu$ and standard deviation $\sigma$, the variance is ${}q\sigma^2 + q(1-q)\mu^2$.

- Office: ${}500\big[0.02(1{,}500)^2 + 0.02(0.98)(3{,}000)^2\big] = 110{,}700{,}000$.
- Field: ${}200\big[0.05(4{,}000)^2 + 0.05(0.95)(8{,}000)^2\big] = 768{,}000{,}000$.
- The total variance is ${}878{,}700{,}000$, and its square root is ${}29{,}643$.

## Part c (2 points)

Use the normal approximation to calculate the premium that covers total claims with 95% probability, before expenses. Give your answer in dollars, rounded to the nearest hundred. Use 1.645 for the 95th percentile.

### Answer

158800

### Explanation

${}110{,}000 + 1.645(29{,}643) = 158{,}762$, which rounds to 158,800.

## Part d (2 points)

Explain why the normal approximation could be poor here.

### Explanation

**Sample answer**

- Only about 20 claims are expected in total, 10 from each class, so the sum isn't large enough for the central limit theorem to work well.
- The total can't be negative and has a few large claims in it, so its distribution leans to the right. The true 95th percentile is probably higher than the estimate.

Source: Actuarial Community, [*Loss Data Analytics*](https://openacttexts.github.io/Loss-Data-Analytics/ChapAggLossModels.html), section 5.2, on the individual risk model. The figures are the solution's own.
