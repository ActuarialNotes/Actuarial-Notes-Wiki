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
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:51b9d489d7bf6b40b1c140c4bc2c2f09abf055478c5948a90a56eedd726eb3e5
  sources:
    - "SOA CFE 201 Curated Past Exam Questions, pp. 24-26, sha256:82fee32e3ff088cfc5053d33020f3147f44939c795d9732d70de9f16d21d3b5d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-201-questions.pdf"
    - "SOA CFE 201 Curated Past Exam Solutions, pp. 35-36, sha256:5bb1d846568b7f28727d9e0d669ee61fc320417e03f5438e4ff0b7b77e989ebc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-solutions.pdf"
    - "SOA CFE 201 Syllabus, Mar 2027/Jul 2027, learning outcomes and readings, pp. 1-6, sha256:512a1a8de09701c25003379b05cc0ee60ed483cfa0f5fae20edf1fac53d637dd — https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-2027-cfe-201-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2024s-q3.md
---

Hibiscus Insurance Company is evaluating a newly issued stock to add to the equity portfolio. John, an ALM manager, is developing a risk prediction model for the stock. He has obtained two sets of data with a 1-year horizon of that stock, one from the accounting department and another from the investment department.

Emily, an analyst, suggests that John should use the investment department data.

Emily also observes that intraday movement will affect data accuracy.

*Parts (b)(i) and (c) are no longer on this exam and left out.*

## Part a (1 point)

(i) Assess Emily's suggestion to use the investment department data.

(ii) Recommend two methods to address the issue with data accuracy.

### Explanation

(i) Her suggestion is correct

As this task is for risk management purpose, P/L data reflecting underlying volatility rather than accounting prudence is more important.

(ii) Clean the P/L data to reflect end-of-day market positions. Use hypothetical P/L data obtained by revaluing trading position from one day to next.

### Examiner Report

The candidates mostly did well on part a and b.

For part a, some candidates did not understand the P/L calculation.

## Part b (1 point)

The purpose of back testing is to validate the risk prediction model before the model is being used to predict return in the future. This involves applying a quantitative method to judge whether the actual investment P/L data are consistent with the proposed model assumption.

Explain which CRISP-DM stage the back testing procedure belongs to.

### Explanation

Modelling phase.

It involves validating the model assumption and parameter of the predictive model.
