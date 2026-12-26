---
id: "atpa-an-001"
exam: "Exam ATPA"
topic: "Data Ethics"
learning_objective: "Ethical Foundations"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Data+Ethics
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9851325e68f596707a49d76ef1bedfc6eae866637bd19e94f061bd5da80699c5
  sources:
    - "CAS, Statement of Principles Regarding Property and Casualty Insurance Ratemaking, Principle 4 (a rate is not excessive or unfairly discriminatory if it estimates the expected costs), sha256:f240ea62dd033aac827c2073e56c0a4061d5c84531e5cf6be02d333a8f9f2140 — https://www.casact.org/sites/default/files/2021-05/Statement-Of-Principles-Ratemaking.pdf"
    - "DrivenData, Deon data science ethics checklist, items D.1 Proxy discrimination and D.2 Fairness across groups, sha256:d1d2681923bba6f52c2900bae79d61e4ebe1a5ae8c1d19274b69a915277e4631 — https://raw.githubusercontent.com/drivendataorg/deon/main/deon/assets/checklist.yml"
    - "CAS Research Paper, Methods for Quantifying Discriminatory Effects on Protected Classes in Insurance (2022), Section 4, sufficiency and calibration, p. 15; average relativities by area, pp. 19-21, sha256:1a7dce256a7323d724209cd28fed53c950bca35496c240d546ab1b050603e756 — https://www.casact.org/sites/default/files/2022-03/Research-Paper_Methods-for-Quantifying-Discriminatory-Effects.pdf"
    - "Colorado SB21-169 as signed, sections (1) and (3)(b), PDF pp. 2-8, sha256:7fda1f5b30f27b3908e2f2f35e008babcf71235bbfcb905fb7d4627174a5942b — https://leg.colorado.gov/sites/default/files/2021a_169_signed.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-atpa/atpa-an-001.md
---

An insurer reviews a new auto rating model for fairness before filing it. The model does not use any protected characteristic. For policyholders in a protected group, the review finds:

| | Group average | Portfolio average |
| :--- | ---: | ---: |
| Premium | \$1,320 | \$1,100 |
| Loss cost | \$780 | \$750 |

Using the premium-to-loss-cost ratio, which conclusion is best supported?

- A) The group's premium is 20% above the portfolio average, so its premium is excessive whatever its losses are.
- B) The group pays about 15% more than its loss costs support, so the variables driving its premium should be examined.
- C) The ratio is about 0.87, so the group is charged less than its loss costs support.
- D) The model does not use the protected characteristic, so the premium difference cannot be unfair discrimination.
- E) The group's loss cost is above the portfolio average, so its higher premium is fully supported by its losses.

## Explanation

The premium-to-loss-cost ratio compares the group's premium relativity with its loss cost relativity:

$$
R_g = \frac{\bar{P}_g / \bar{P}}{\bar{L}_g / \bar{L}} = \frac{1{,}320 / 1{,}100}{780 / 750} = \frac{1.20}{1.04} = 1.154
$$

A ratio well above 1 means the group pays more than its losses support, here by about 15%. The next step is to find which variables drive the difference, since a variable correlated with the protected characteristic can act as a proxy for it. The answer is **B**.

**Why not the others**

- **A** looks only at the premium relativity of 1.20 and ignores that the group's loss cost is also 4% above average. Part of the higher premium is supported.
- **C** inverts the ratio, dividing the loss cost relativity by the premium relativity ($R = 1.04/1.20 = 0.87$).
- **D** is the trap of treating a model as fair because the protected variable was left out. A correlated variable can stand in for it, so fairness is tested on outcomes by group.
- **E** notices that losses are above average but not that premium is much further above average. A 4% higher loss cost supports a relativity near 1.04, not 1.20.
