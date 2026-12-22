---
id: "inv101-qfipm-2022f-q2"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Performance Attribution"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: medium
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Performance+Attribution
points: 0
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:f402eecfe50a44f3bebf0bc2254e44e9e17598a5546bc4d93a25e7d9ee182137
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2022f-q2.md
---

In evaluating the performance of a fixed-income investment manager, your supervisor suggested that the fixed income total return should consist of the following four components:

- Return from interest rate management
- Return from sector/quality management
- Return from selection of specific securities
- Return from trading activities

## Part a

Critique your supervisor's assessment.

### Explanation

I do not agree with the manager's assessment.

The total return of a fixed-income portfolio can be attributed to the external interest rate effect, on one hand, and the management effect, on the other. The manager's assessment is missing the components attributable to external interest rate effect which include return on the benchmark assuming no change in the forward rates and return due to changes in forward rates.

### Examiner Report

This question aims to test candidates' knowledge on apply performance measurement methodologies to various asset portfolios, and assess and interpret performance attribution metrics for a given asset or portfolio. In general, the candidates performed as expected on this question.

The candidates performed below average on this section. This question aims to test candidates' knowledge on apply performance measurement methodologies to fixed income portfolio. Most candidates correctly identified that the manager's assessment is not correct, but very few candidates pointed out the correct missing components.

## Part b

To evaluate the manager's value-added return, you compared the portfolio's recent sector weighting and bond selection to a benchmark bond index:

| Sector | Portfolio Weight (%) | Index Weight (%) | Portfolio Return (%) | Index Return (%) |
|---|---|---|---|---|
| Government bonds | 50.8 | 54.5 | 2.4 | 2.4 |
| Corporate bonds | 40.2 | 39.0 | 3.5 | 3.8 |
| Mortgaged backed securities | 9.0 | 6.5 | 5.5 | 5.0 |

Derive a micro attribution analysis by calculating the value-added returns due to sector allocation, within-sector selection, and allocation/selection interaction.

### Explanation

Pure Sector Allocation =SUMPRODUCT(Weight Diff, Index Sector Return - Total Index Return)/100=8.18%

Allocation/Selection Interaction =SUMPRODUCT(Weight Diff, Port Sector Return - Index Sector Return)/100=0.89%

Within-Sector Selection =SUMPRODUCT(Index Weight (%), Port Sector Return - Index Sector Return)/100= -8.45%

Port Return - Index Return = Weighted Average Portfolio Return- Weighted

Average Index Return = 0.62%

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2022f-q2-1.png)

### Examiner Report

The candidates performed as expected on this section. This question aims to test candidates' knowledge of assessing and interpreting performance attribution metrics for a given asset or portfolio. Many candidates did the correct calculation but got the decimal place wrong. For example, some

candidates calculated Pure Sector Allocation as 0.0818% instead of the correct 8.18%.

## Part c

Your supervisor asks you to look at a simplified framework for Return Accountability, that is divided into quadrants I, II, III, and IV. You have been provided with the following matrix with quadrants identified which contains mean annualized returns by activity for the investment manager over the last 15 years.

| | | Selection | |
|---|---|---|---|
| | | Actual | Passive |
| Timing | Actual | (IV)8% | (II) 11.12% |
| | Passive | (III)11.5% | (I) 12.25% |

(i) Calculate active returns due to timing, security selection, and other items.

(ii) Calculate how much total active management by the manager investment has benefited or cost the plan over the 15-year period.

### Explanation

i. Timing = II – I = 11.12% - 12.25% = -1.13%

Selection = III- I = 11.5%-12.25% = -.75%

Other = IV – III – II + 1 =8% - 11.5%-11.12%+12.25% = -2.37%

ii. Total = IV – I = 8%-12.25% = -4.25%

### Examiner Report

The candidates performed above average on this section. This question aims to test candidates' knowledge of the determinants of portfolio performance. The candidates performed better on the first section than the second section. Some candidates got the correct numbers during their calculation, but did not map them to the correct category.
