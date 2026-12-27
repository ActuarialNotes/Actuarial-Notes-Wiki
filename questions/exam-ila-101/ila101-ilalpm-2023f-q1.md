---
id: "ila101-ilalpm-2023f-q1"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Credibility"
learning_objective: "Assumption Development and Experience Studies"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Credibility
  - Concepts/Mortality
  - Concepts/Experience+Study
  - Concepts/Annuity+Contract
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a9c44c8a6caed4f6ea3429b74a0b0a7b510a3375f87ed185677093eb0aeeca69
  sources:
    - "ILA101 Questions, Fall 2023 LPM Question 1, p.116-119, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Fall 2023 LPM Question 1, p.216-222, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2023f-q1.md
---

*Part (c) is no longer on this exam and left out.*

## Part a (2 points)

Describe considerations in the development of a mortality assumption for structured settlements with respect to the following:

(i) Underwriting compared to an insured population

(ii) Experience studies

(iii) Mortality improvement

### Explanation

(i) The insured mortality experience is likely to be significantly different from the overall insured population. Structured Settlements normally arise from an injury to the insured which increases the mortality risk of the insured in the early years of the policy. An increased age rating may be added to match the increased mortality risk.

(ii) Credibility is likely to be an issue for experience studies as the number of structured settlements issued by each company is limited. Additionally, credibility is reduced even further when applying separate ratings to various injuries or medical conditions. Insurers may need to depend on industry studies and pool experience of different causes of structured settlements if their experience lacks credibility.

(iii) Due to the limited amount of data on specific impairments and the future recoveries from these impairments, it is hard to project the mortality trends into the future. So, developing a mortality improvement assumption is very challenging and insurance carriers will often use a single dimension improvement factor.

### Examiner Report

Commentary listed underneath question component.

This question tested the candidates' knowledge of the items that need to be accounted for when developing a mortality assumption for structured settlements.

This question was fairly well done. Many candidates were able to identify and explain the key considerations for each of the three parts to this question.

Some candidates did not receive full credit because they focused on the process for issuing a structured settlement policy, instead of focusing on the differences in the characteristics of the policyholders.

## Part b (6 points)

The following is a company's experience study for their in-force structured settlements:

| Attained Age | Death Count | Count Exposed |
|---|---|---|
| 0-19 | 5 | 5,000 |
| 20-49 | 250 | 75,000 |
| 50-79 | 1,000 | 80,000 |
| 80-99 | 400 | 3,000 |
| 100+ | 15 | 50 |
| Total | 1,670 | 163,050 |

You are given the following additional information:

| Confidence Interval | Normal Distribution Z-value |
|---|---|
| 85% | 1.440 |
| 90% | 1.645 |
| 95% | 1.960 |

Expected value of the process variance = 42,000

Variance of the hypothetical means = 13

(i) List one strength and one weakness of each of the Limited Fluctuation and the Greatest Accuracy methods for calculating credibility.

(ii) Calculate the credibility for each line within the highlighted box in the provided Excel spreadsheet using the Limited Fluctuation method with a 95% probability of a 5% margin of error. Show all work.

(iii) Calculate the credibility for each line within the highlighted box in the provided Excel spreadsheet using the Greatest Accuracy method, also known as the Bühlmann Credibility Formula. Show all work.

(iv) Recommend a credibility method for pricing structured settlements. Justify your response.

### Explanation

(i) Limited Fluctuation

- Strength: the methodology is relatively simple and easy to apply.
- Weakness: the inputs are arbitrary and are less theoretically grounded than the Greatest Accuracy method.

Greatest Accuracy

- Strength: this methodology is backed by a statistical method with the clear objective of minimizing the mean squared error.
- Weakness: this method may produce a poor approximation when the random variable has a heavy tail.

(ii)

1. List formulas

LFCT Credibility = MIN(1, SQRT($N_{\mathrm{AC}}$/$N_{\mathrm{FC}}$))

Where

$N_{\mathrm{AC}}$ = the actual observations = death claims

$N_{\mathrm{FC}}$ = the observations required to achieve full credibility = (Z-value/Margin of Error)^2

2. Recognize to use Z-value of 1.960 when calculating number of claims required for full credibility = nq = $N_{\mathrm{FC}}$ = 1,537

3. Apply the LFCT Credibility formula at each attained age and to the Total.

4. Cap credibility at 100%

| Attained Age | Death Count | LFCT Credibility |
|---|---|---|
| 0-19 | 5 | 6% |
| 20-49 | 250 | 40% |
| 50-79 | 1,000 | 81% |
| 80-99 | 400 | 51% |
| 100+ | 15 | 10% |
| Total | 1,670 | 100% (capped at 100%) |

(iii) Buhlmann Credibility Formula = N / (N + K)

Where N = Number of Exposures

K = v / a = (Expected Value of the Process Variance) / (Variance of the Hypothetical Mean)

v = 42,000

k = 13

K = v / a = 42,000 / 13 = 3,231

| Attained Age | Count Exposed (N) | Buhlmann Credibility |
|---|---|---|
| 0-19 | 5,000 | 61% |
| 20-49 | 75,000 | 96% |
| 50-79 | 80,000 | 96% |
| 80-99 | 3,000 | 48% |
| 100+ | 50 | 2% |
| Total | 163,050 | 98% |

(iv) I would recommend the Limited Fluctuation method.

With the Limited Fluctuation method, the only data that is needed is from the group of risks being assessed. In contrast, the Greatest Accuracy method requires a portfolio of data from comparable risk groups to estimate the parameters and portfolio rate. This is important because structured settlement data is often limited and the industry data may not align with the insured population for the company in question. Without a good estimation of portfolio rate, the Greatest Accurate method may not produce accurate results.

### Examiner Report

This question tested the candidates' ability to calculate the credibility and demonstrate knowledge of the two methods for calculating credibility.

On part i), many candidates received full credit, as they were able to identify both one strength and one weakness for each method of calculating credibility. The model solution below shows one possible response, but other valid strengths and weaknesses identified in the source reading are acceptable and were also awarded full credit.

Many candidates only received partial credit on parts ii) and iii). Exposures were often incorrectly used instead of death counts in part ii), and death counts were incorrectly used instead of policy exposures in part iii). Additionally, some candidates omitted the square root in the calculation or did not cap credibility at 100% for part ii).

On part iv), candidates received full credit if they selected either of the two methods of calculating credibility, along with a reasonable justification which is specific to structured settlements. The model solution below is one of many acceptable responses.
