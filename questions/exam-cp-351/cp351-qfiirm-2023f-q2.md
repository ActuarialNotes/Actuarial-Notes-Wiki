---
id: "cp351-qfiirm-2023f-q2"
exam: "Exam CP-351"
originally_exam: "Exam QFIIRM"
topic: "Rank Correlation"
learning_objective: "Tools and Strategies to Manage ALM Risks"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Rank+Correlation
  - Concepts/Copula
points: 5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:644c112589231eb5914230bfc132d5bad74bab1c4d1fbf253ee4dda8fcfb05a2
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-qfiirm-2023f-q2.md
---

You are a risk manager at an insurance company. The Chief Risk Officer (CRO) is

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2023f-q2-1.png)

is not an appropriate dependency measure.

## Part b (1 point)

Describe these two types of relationships.

(i) (0.5 points) Concordant

(ii) (0.5 points) Discordant

### Explanation

Let (X\*, Y\*) be a bivariate random variable that has the same joint distribution as (X, Y) and is independent of (X, Y).

(i) X and Y are concordant when (X - X\*)(Y - Y\*) tend to be positive. That is, larger values of X are associated with larger values of Y, and smaller values of X with smaller values of Y.

(ii) X and Y are discordant when (X - X\*)(Y - Y\*) tend to be negative. That is, larger values of X are associated with smaller values of Y, and vice versa.

### Examiner Report

Candidates overall performed well on this question. Most candidates were able to provide a clear description.

## Part c (3 points)

You have gathered historical data for ten periods.

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2023f-q2-2.png)

| 1 | 2.1% | -0.5% |
|---|---|---|
| 2 | 10.2% | 2.0% |
| 3 | 20.1% | 7.8% |
| 4 | -4.4% | -1.8% |
| 5 | 19.7% | 3.8% |
| 6 | 5.5% | 1.0% |
| 7 | -7.5% | 2.4% |
| 8 | 10.6% | 0.0% |
| 9 | 30.4% | -1.9% |
| 10 | -1.7% | 0.5% |

Calculate three types of correlation of $X_{1}$ and $X_{2}$

(i) (1 point) Pearson's

(ii) (1 point) Spearman's rank

(iii) (1 point) Kendall's rank

### Explanation

(i) Pearson's: 23.62%

CORREL($X_{1}$ , $X_{2}$) would be the most simple Excel formula to use.

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2023f-q2-3.png)

COVARIANCE.P(...) and population standard deviations STDEV.P(...), or sample covariance COVARIANCE.S(...) and sample standard deviations STDEV.S(...). Mixing them up will yield incorrect results.

(ii) Spearman's rank: 10.30%

One can first obtain the ranks of $X_{1}$ and $X_{2}$ respectively by using the Excel formula RANK(...), then calculate Pearson's correlation of the two arrays of ranks below:

| Rank($X_{1}$) | Rank($X_{2}$) |
|---|---|
| 7 | 8 |
| 5 | 4 |
| 2 | 1 |
| 9 | 9 |
| 3 | 2 |
| 6 | 5 |
| 10 | 3 |
| 4 | 7 |
| 1 | 10 |
| 8 | 6 |

(iii) Kendall's rank: 15.56%

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2023f-q2-4.png)

One way to count the concordant and discordant pairs is to construct the following table, where the concordant pairs will receive a value of 1, and the discordant pairs will receive a value of –1.

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2023f-q2-5.png)

Using the top left highlighted cell as an example, the formula is:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2023f-q2-6.png)

where

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2023f-q2-7.png)

The sum of all 1's and –1's in the table above is 7, which is essentially

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2023f-q2-8.png)

Therefore,

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2023f-q2-9.png)

### Examiner Report

Candidates performed very well on part (i) and part (ii) but had difficulties in part (iii). A common calculation error is a mixed use of population variance (covariance) and sample covariance (variance) in the correlation formula.

## Part e (1 point)

The CRO wants to know more about the effect of the recessionary cycle to the correlation of two factors. A risk analyst suggests using a copula approach.

Explain the advantages of the copula approach to model the tail risk.

### Explanation

Unlike correlations that produce just a single number, copulas can describe the full dependency structure between two variables, providing additional information on how market risk and credit default risks are correlated in stressed scenarios.

Additionally, copulas disentangle the marginal distributions from the joint dependence structure. Consequently, we can choose specific copulas to capture the tail dependence, which is crucial for understanding how risks interact with each other in a recessionary cycle.

### Examiner Report

Candidates performed as expected on this part. Most candidates identified at least one advantage of using the copula approach in the context of tail risk modelling.
