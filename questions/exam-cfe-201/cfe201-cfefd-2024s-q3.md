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
points: 2
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:28a04c86e9793a28a373863dd963178ee89272436c1eafad3db20b386a3173a0
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2024s-q3.md
---

Hibiscus Insurance Company is evaluating a newly issued stock to add to the equity portfolio. John, an ALM manager, is developing a risk prediction model for the stock. He has obtained two sets of data with a 1-year horizon of that stock, one from the accounting department and another from the investment department.

Emily, an analyst, suggests that John should use the investment department data.

Emily also observes that intraday movement will affect data accuracy.

*Part (c) is left out: we didn't find it in this exam's learning outcomes.*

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

## Part b (1 point)

The purpose of back testing is to validate the risk prediction model before the model is being used to predict return in the future. This involves applying a quantitative method to judge whether the actual investment P/L data are consistent with the proposed model assumption.

(i) Describe the purpose of back-testing in this context.

### Explanation

(ii) Explain which CRISP-DM stage the back testing procedure belongs to.

(i)

(ii) Modelling phase.

It involves validating the model assumption and parameter of the predictive model.
