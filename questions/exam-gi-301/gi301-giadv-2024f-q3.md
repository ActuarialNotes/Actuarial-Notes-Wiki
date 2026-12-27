---
id: "gi301-giadv-2024f-q3"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Model Diagnostics"
learning_objective: "Stochastic Reserving"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Model+Diagnostics
  - Concepts/Growth+Curve
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f35a30863085cfd9ab4beaf5a4b4b26f36dffcd57a226a1710a2c8d5f5699b8e
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2024, Q3, p. 29, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2024, Q3, pp. 35-36, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F24ADVQ3, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F24ADVQ3, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2024f-q3.md
---

You have been provided data extracted from a triangle of cumulative paid losses. You are also provided with a set of onlevel premiums. The data are provided on tab "Q03" in the Excel file.

You plan to apply Clark's stochastic reserving model using the Cape Cod method and are considering the following three distributions:

- Weibull;
- Gamma; and
- Loglogistic.

Clark discusses two distributions, Weibull and loglogistic, as being appropriate for development modeling.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx), tab *F24ADVQ3*.

## Part a (0.5 points)

Explain why the gamma distribution is also appropriate for use in Clark's model.

### Explanation

Any distribution that places probability from zero to infinity can be used as it will meet the requirement of increasing development

### Examiner Report

This question tested a candidate's understanding of the Clark's stochastic LDF model. This question included data and results from a completed analysis (using Clark's stochastic reserving model) in Excel. It required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only..

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F24ADVQ3*.

## Part b (0.5 points)

Explain why the gamma distribution may not be the most reasonable choice.

### Explanation

The gamma distribution is light-tailed and may not fit a typical development pattern

## Part c (4 points)

In addition to providing the data, the spreadsheet tab also has the calculations for fitting all three distributions as well as the calculation of the scale factor estimate, $\sigma ^{2}$.

Recommend which of the three distributions should be used based upon fit to the data. Justify your recommendation including one numerical and one graphical argument.

### Explanation

The following table shows the scale fit statistics:

| Model | Scale |
|---|---|
| Weibull | 5,788 |
| Gamma | 4,432 |
| Loglogistic | 4,093 |

The lower the scale value, the better a model fits the dataset. The scale value of the Weibull model is considerably larger than the scale value for both the gamma and loglogistic models.

A graph of the normalized residuals against the development period can give a visual check for model fit. The plot for a good model fit should not have a rising or decreasing pattern.

The following graphs plot the normalized residuals for each model against months of development.

The normalized residuals are calculated as the difference between the paid loss data increment and the mu-hat estimate all divided by the square root of sigma-square estimate for the data point times the mu-hat estimate.

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2024f-q3-1.png)

Reviewing the three graphs of residuals, the Weibull graph indicates a slightly increasing pattern. The gamma and loglogistic graphs appear to have a more horizontal pattern. This would indicate that Weibull model is a poor fit, and the gamma and loglogistic models fit the data reasonably well.

Overall, the Weibull model is easily rejected by both the test statistic and the graph of residuals. Additionally, both the gamma and loglogistic models are reasonable by both the test statistic and the graph of residuals. However, the loglogistic model scale factor test statistic indicates the best fit. For these reasons, I recommend the loglogistic model.

### Examiner Report

The model was completed for the three distributions and two model fit statistics (loglikelihood and scale) were included in the model output. A review of only one of these statistics was required to earn full credit for the numerical argument. As for the graphical argument for model fit, one should look at graphs of normalized residuals against months of development for each of the three distributions. The model solution is an example of a full credit solution.
