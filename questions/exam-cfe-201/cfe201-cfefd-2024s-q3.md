---
id: "cfe201-cfefd-2024s-q3"
exam: "Exam CFE-201"
originally_exam: "Exam CFEFD"
topic: "Machine Learning"
learning_objective: "Evolving Quantitative Methods and Technologies"
difficulty: easy
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Machine+Learning
  - Concepts/Data+Quality
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:50ca026fcc69f7e49ececd249dcc3d0d0d4949c1c3db3e9ea6e3cb0e7d3b9a5a
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2024s-q3.md
---

(8 2 points) Hibiscus Insurance Company is evaluating a newly issued stock to add to the equity portfolio. John, an ALM manager, is developing a risk prediction model for the stock. He has obtained two sets of data with a 1-year horizon of that stock, one from the accounting department and another from the investment department.

Emily, an analyst, suggests that John should use the investment department data.

Emily also observes that intraday movement will affect data accuracy.

*Part (c) is no longer on this exam and left out.*

## Part a (1 point)

(i) Assess Emily's suggestion to use the investment department data.

3. Spring 2024 Continued

(ii) Recommend two methods to address the issue with data accuracy.

### Explanation

(i) Her suggestion is correct

As this task is for risk management purpose, P/L data reflecting underlying volatility rather than accounting prudence is more important.

(ii) Clean the P/L data to reflect end-of-day market positions. Use hypothetical P/L data obtained by revaluing trading position from one day to next.

### Examiner Report

The candidates mostly did well on part a and b; but many failed to complete part c, such as the normal PDF calculation and recognizing the hypothesis. The graders understood that part c had good amount of calculations; and awarded partial credit for many candidates.

For part a, some candidates did not understand the P/L calculation.

## Part b

The purpose of back testing is to validate the risk prediction model before the model is being used to predict return in the future. This involves applying a quantitative method to judge whether the actual investment P/L data are consistent with the proposed model assumption.

(2 1 points)

(i) Describe the purpose of back-testing in this context.

### Explanation

(ii) Explain which CRISP-DM stage the back testing procedure belongs to.

(i)

(ii) Modelling phase.

It involves validating the model assumption and parameter of the predictive model.
