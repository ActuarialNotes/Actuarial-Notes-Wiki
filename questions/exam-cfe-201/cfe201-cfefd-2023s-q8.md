---
id: "cfe201-cfefd-2023s-q8"
exam: "Exam CFE-201"
originally_exam: "Exam CFEFD"
topic: "Machine Learning"
learning_objective: "Evolving Quantitative Methods and Technologies"
difficulty: easy
type: multi-part
year: 2023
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
  content_hash: sha256:1e72b26cf32da761d44c09f2a2fdc0459a42c3b09e4b6f9816f8a5320805b048
  sources:
    - "SOA CFE 201 Curated Past Exam Questions, pp. 71-74, sha256:82fee32e3ff088cfc5053d33020f3147f44939c795d9732d70de9f16d21d3b5d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-201-questions.pdf"
    - "SOA CFE 201 Curated Past Exam Solutions, pp. 91-95, sha256:5bb1d846568b7f28727d9e0d669ee61fc320417e03f5438e4ff0b7b77e989ebc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-solutions.pdf"
    - "SOA CFE 201 curated questions workbook, tabs S23 Q8b, S23 Sol Q8b, sha256:bca027265673aee419a59a4da3ad9a83b46e12f6b03c6d63043d4e2f1493ae8f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-excel.xlsx"
    - "SOA CFE 201 Syllabus, Mar 2027/Jul 2027, learning outcomes and readings, pp. 1-6, sha256:512a1a8de09701c25003379b05cc0ee60ed483cfa0f5fae20edf1fac53d637dd — https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-2027-cfe-201-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2023s-q8.md
---

Your company is interested in purchasing a competitor's existing block of fixed deferred annuities.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-excel.xlsx), tab *S23 Q8b*.

*Parts (a), (c), (d) are no longer on this exam and left out.*

## Part b (1 point)

You are interested in understanding projected lapses under different market conditions, and possibly applying machine learning techniques. The seller has provided historical monthly data on a set of 100,000 policies for a period of ten years. A data summary report is provided in Excel tab Q8\_b.

**Data Summary Report**

| Feature | Count | % Missing | Cardinality | Min | 1st Qrt | Mean | Median | 3rd Qrt | Max | Std Dev |
|---|---|---|---|---|---|---|---|---|---|---|
| 10yr UST | 12,000,000 | 0 | 120 | 0.54% | 1.61% | 2.02% | 2.08% | 2.48% | 3.14% | 0.62% |
| Competitor Rates Avg | 11,700,000 | 2.5% | 117 | 1.17% | 2.48% | 3.07% | 3.04% | 3.62% | 4.84% | 0.83% |
| S&P Index | 12,000,000 | 0 | 120 | 1,310.3 | 1,969.2 | 2,578.4 | 2,398.0 | 2,959.8 | 4,766.2 | 871.5 |
| Surrender Charge | 12,000,000 | 0 | 11 | 0% | 2.5% | 5.0% | 5.0% | 7.5% | 10.0% | 3.3% |
| Credited Rate (not considering GMIR) | 7,300,000 | 39.2% | 67 | 0% | 0.72% | 1.88% | 1.84% | 2.85% | 4.57% | 1.28% |
| Guaranteed Rate | 12,000,000 | 0 | 3 | 1.0% | 2.0% | 2.7% | 3.0% | 3.5% | 4.0% | 1.5% |
| Benefit base (USD) | 12,000,000 | 0 | 7,800,000 | 0 | 5,258 | 246,840 | 293,760 | 669,900 | 2,659,400 | 128,970 |
| Remaining time to annuitization (months) | 11,683,200 | 2.6% | 420 | 0.08 | 0.33 | 168.42 | 169.08 | 300.08 | 419.92 | 59.42 |

Identify two data quality issues indicated by the data summary report provided in Excel.

### Explanation

**Missing Values:**

There are missing values in 3 of the features selected: Competitor rates average, Credited rate not considering GMIR and Remaining time to annuitization. Out of these, the % of missing values in competitor rates average and remaining time to annuitization are reasonably low. Further investigations in to the distribution of values would be needed to understand whether there are underlying issues with the data in these fields, but the % of missing values do not appear to be a problem.

The % of missing values in credited rate (not considering GMIR) is high. However, the rule of thumb as a threshold for missing values to be problematic is 60%, and the % of missing values in this feature is less than 60%. Further analysis on the distribution of data and undertsanding the reason behind missing values would be needed before determining the usability of this data.

**Irregular Cardinality:**

Cardinality refers to the number of distinct values present for a feature. A data quality issue arises if the cardinality for a feature is ""irregular"". i.e. does not match what we would expect.

From the ABT, it appears that the cardinality for credited rate is very low. The cardinality of this feature is 67 when the market data (10yr UST rates and S&P Index) to which the credited rate is tied has a cardinality of 120. It may be due to the missing values. Further investigations in to the underlying data is required to confirm whether this would be potential problem and whether this feature would be usable.

**Outliers:**

Outliers are values that lie far away from the central tendency of a feature. From the ABT, it appears that the Benefit Base feature may have outliers. The gap between the maximum and the third quartile is much higher than the gaps between the other quartiles. The data appears to be valid, as there are no invalid values as outliers (e.g.: negative values) that show up in the ABT. However further analysis of the underlying data would be required to identify the outliers and investigate the reasons for outliers.

### Examiner Report

In general, Candidates did well in this part of the question. Missing values is easy to identify in the ABT provided, irregular cardinality and outliers may not be that obvious. However, candidates are expected to look for these issues therefore should be able to at least discuss that there is a possibility of the data containing outliers and irregular cardinality.

## Part e (1 point)

You have been asked to present the results of this analysis for decision making to the Risk Committee. You know that the Risk Committee has often taken the view that the decision should be whatever the model says.

Summarize the key points that you should highlight to the Risk Committee to help them think more broadly about using model results to make decisions.

### Explanation

Is the Decision What the Model Says? No.

- Indeed, there are good reasons to challenge the outputs of the model. Collective debates around the model inputs and outputs are absolutely a must, first at the technical level and then at the political decisional level. These discussions often lead to a decision which is different from a simple reading of the direct output of the model

- 'Models' outputs do not always have the same weight in decision-making. Is the model capturing the right metrics at the right level of detail?

- In strategic decisions, such as whether or not to buy a Company or an insurance portfolio, a model's outputs feed the battery of quantitative indicators under review, which are looked at in conjunction with qualitative considerations:

- The assumptions used by the model should represent decision-makers' (Risk Committee) views on the future. Do they? Committee should discuss that.

- The models do one thing: they are telling a story, a simple story, understandable, with explicit shortcuts. The decision-maker's responsibility is then to pick the outcome they feels best fit what they are foreseeing vs. what the objectives are.

### Examiner Report

Candidates did okay in the last part of the exam. Only partial points were granted for general acknowledgement of the risk of letting the model be the decision-maker. Additional points were granted if candidates related to qualitative considerations, assumptions, outcomes/objectives, completeness of the model.
