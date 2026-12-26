---
id: "capstone-an-142"
exam: "Exam ACIA-CAPSTONE"
topic: "Rating Factors"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Rating+Factors
  - Concepts/Exposure+Base
  - Concepts/Generalized+Linear+Model
points: 9
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:ea27dd8eea13fc5b8b48ff9a5f18184cf91f12c1c80bea97fc45ac8b2a29ef3e
  sources:
    - "Actuarial Community, Loss Data Analytics, section 8.3 and the supplement on rating factors, sha256:ee2d79d134ff0822a15b12237aeab0552fb33d4d3392ca2478de76ae3e4b8799 — https://openacttexts.github.io/Loss-Data-Analytics/ChapRiskClass.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-142.md
---

A Poisson GLM with a log link and an offset for car-years gives these coefficients for claim frequency:

| Term | Coefficient |
| --- | ---: |
| Intercept (adult driver, garage parking) | -2.900 |
| Young driver | 0.560 |
| Street parking | 0.180 |

## Part a (2 points)

Calculate the rating factor for a young driver, to two decimal places.

### Answer

1.75

### Explanation

The factor is ${}e^{0.560} = 1.75$. The intercept's level, an adult driver, has a factor of 1.

## Part b (2 points)

Calculate the expected number of claims for a fleet of 50 cars insured for half a year each, all with young drivers and street parking, to two decimal places.

### Answer

2.88

### Explanation

- The exposure is ${}50 \times 0.5 = 25$ car-years.
- The frequency is ${}e^{-2.900 + 0.560 + 0.180} = e^{-2.160} = 0.1153$ per car-year.
- The expected number of claims is ${}25 \times 0.1153 = 2.88$.

Using 50 cars as the exposure gives 5.77, twice the right number.

## Part c (2 points)

Explain the different roles of the exposure and the rating factors in this model.

### Explanation

**Sample answer**

- The exposure measures how much insurance is provided. Twice the car-years means twice the expected claims, so it goes in with a coefficient fixed at one.
- A rating factor measures how the risk of one unit of exposure differs from the base level. It is estimated from data and can take any positive value.

## Part d (3 points)

The insurer finds that customers' postal codes also predict claims. Discuss what it should consider before using postal code as a rating variable.

### Explanation

**Sample answer**

- *Statistics.* Check that the effect is stable over time and stays significant once the other variables are in the model. Many postal codes have little data, so group them or give them partial credibility.
- *Operations.* The variable should be easy to verify and hard for the customer to misstate.
- *Fairness and law.* Postal code can stand in for income or ethnic origin. The insurer has to check what the regulator allows in each province and be able to show that the difference in rates reflects a difference in cost.
- *Customers.* People can't easily change where they live, so a large difference may be hard to accept. Limits on how far a rate can move at one renewal would help.

Source: Actuarial Community, [*Loss Data Analytics*](https://openacttexts.github.io/Loss-Data-Analytics/ChapRiskClass.html), section 8.3 and the supplement on selecting rating factors. The figures are the solution's own.
