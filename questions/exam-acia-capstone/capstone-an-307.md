---
id: "capstone-an-307"
exam: "Exam ACIA-CAPSTONE"
topic: "Capital Asset Pricing Model"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Capital+Asset+Pricing+Model
  - Concepts/Portfolio
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:e95451f7a4c9d6cd56becf793ef801c64505d738e68cf04d3bcf386dabb45e95
  sources:
    - "https://www.nobelprize.org/prizes/economic-sciences/1990/press-release/"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-307.md
---

A pension fund holds this portfolio:

| Holding | Weight | Beta |
| :--- | ---: | ---: |
| Technology shares | 40% | 1.50 |
| Utility shares | 35% | 0.80 |
| Treasury bills | 25% | 0 |

The risk-free rate is 2.8% and the market risk premium is 5.2%.

## Part a (2 points)

Calculate the beta of the portfolio and the return that the capital asset pricing model requires on it.

### Answer
Beta 0.88; required return 7.4%

### Explanation

- The beta is ${}0.40(1.50) + 0.35(0.80) + 0.25(0) = 0.88$.
- The required return is ${}2.8\% + 0.88(5.2\%) = 7.38\%$.

The premium of 5.2% is already $E(R_M) - r_f$. Subtracting 2.8% from it again is a common error.

## Part b (3 points)

One of the technology companies is financed only by shares and has a beta of 1.0. It considers a robotics project with a beta of 1.6 and an expected return of 9.5%. The finance director says to accept it because the company's cost of capital is 8.0%. Decide whether the director is right.

### Answer
Reject the project: it needs a return of 11.1%

### Explanation

- The company's own cost of capital is ${}2.8\% + 1.0(5.2\%) = 8.0\%$, as the director says.
- The project's required return depends on the project's risk: ${}2.8\% + 1.6(5.2\%) = 11.1\%$.
- The project returns 9.5%, which is less than investors could get elsewhere for the same market risk, so it should be rejected.
- Using one rate for every project makes the company accept too many risky projects and turn down good safe ones.

Source: The Nobel Prize, *Press release, Economic Sciences 1990* (https://www.nobelprize.org/prizes/economic-sciences/1990/press-release/); Actuarial Notes, *Capital Asset Pricing Model*.
