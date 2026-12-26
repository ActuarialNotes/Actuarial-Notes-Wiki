---
id: "f1fie-an-213"
exam: "Exam F1FIE"
topic: "Volatility Forecasting"
learning_objective: "Derivatives and hedging"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Volatility+Forecasting
answer: "10.0"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:a18b622cbf8479ce2a21e7e37c9424b475a960316186b726602caf620165eb1d
  sources:
    - "Reserve Bank of Australia, Research Discussion Paper 1999-04, model descriptions, sha256:bd292c1463a1839c1e98b6a8c6c4bc02a44b31c70e9a4dd0afca04fc31b4165c — https://www.rba.gov.au/publications/rdp/1999/1999-04/models-for-forecasting-the-variance-covariance-matrix.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-213.md
---

A GARCH(1, 1) model of monthly equity returns has a long-run variance of 0.0004. The weights on the last squared shock and on the last variance add to 0.90. The model's variance forecast for month 1, the next month, is 0.0010.

Calculate the volatility that the model forecasts for month 4 alone, expressed as a yearly rate. Give the answer as a percentage, to 1 decimal place (for example, 12.3).

## Explanation

The excess over the long-run variance shrinks by a factor of 0.90 each month. Month 4 is three months after month 1, so

$$0.0004 + 0.90^3(0.0010 - 0.0004) = 0.0008374$$

As a yearly volatility this is $\sqrt{12 \times 0.0008374} = 10.0\%$.

**Common wrong entries**

- **9.8** comes from shrinking the excess four times.
- **11.0** scales the forecast for month 1 and ignores the return to the long-run level.
- **6.9** is the long-run volatility.

Source: Reserve Bank of Australia, [Research Discussion Paper 1999-04](https://www.rba.gov.au/publications/rdp/1999/1999-04/models-for-forecasting-the-variance-covariance-matrix.html), on models for forecasting the variance-covariance matrix. The figures are illustrative.
