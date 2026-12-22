---
id: "cp312-cfefd-2024s-q3"
exam: "Exam CP-312"
originally_exam: "Exam CFEFD"
topic: "Model Validation"
learning_objective: "Other types of Models for Financial Business"
difficulty: medium
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Model+Validation
  - Concepts/Market+Risk
points: 6
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b262c64f1977c51ff57079d874ed7d5199a493ab4bb8abb0378ed81ff09a57a2
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-cfefd-2024s-q3.md
---

(8 6 points) Hibiscus Insurance Company is evaluating a newly issued stock to add to the equity portfolio. John, an ALM manager, is developing a risk prediction model for the stock. He has obtained two sets of data with a 1-year horizon of that stock, one from the accounting department and another from the investment department.

Emily, an analyst, suggests that John should use the investment department data.

Emily also observes that intraday movement will affect data accuracy.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx), tab *CFEFD S24 Q3b*.

## Part a (1 point)

(i) Assess Emily's suggestion to use the investment department data.

(ii) Recommend two methods to address the issue with data accuracy.

3. Spring 2024 Continued

The purpose of back testing is to validate the risk prediction model before the model is being used to predict return in the future. This involves applying a quantitative method to judge whether the actual investment P/L data are consistent with the proposed model assumption.

(a) (LO 2b) (2 1 points)

(i) Describe the purpose of back-testing in this context.

(ii) Explain which CRISP-DM stage the back testing procedure belongs to.

### Explanation

(i) Her suggestion is correct

As this task is for risk management purpose, P/L data reflecting underlying volatility rather than accounting prudence is more important.

(ii) Clean the P/L data to reflect end-of-day market positions. Use hypothetical P/L data obtained by revaluing trading position from one day to next.

(a) (LO 2b)

(i) Describe the purpose of back-testing in this context.

(ii)

(i)

(ii) Modelling phase.

It involves validating the model assumption and parameter of the predictive model.

### Examiner Report

The candidates mostly did well on part a and b; but many failed to complete part c, such as the normal PDF calculation and recognizing the hypothesis. The graders understood that part c had good amount of calculations; and awarded partial credit for many candidates.

For part a, some candidates did not understand the P/L calculation.

## Part b (5 points)

John proposes a standard normal model with Rosenblatt Transformation for back testing.

(i) Perform the Rosenblatt Transformation on the data provided in Excel tab Q3\_c. Show your work.

(ii) Determine if the null hypothesis can be accepted. Justify your answer.

### Explanation

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx), tab *CFEFD S24 Sol Q3b*.
