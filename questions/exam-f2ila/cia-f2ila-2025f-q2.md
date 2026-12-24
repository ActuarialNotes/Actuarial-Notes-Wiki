---
id: "cia-f2ila-2025f-q2"
exam: "Exam F2ILA"
topic: "Credibility"
learning_objective: "Data"
difficulty: medium
type: multi-part
year: 2025
session: Fall
wiki_link:
  - Concepts/Credibility
  - Concepts/Mortality
points: 6
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:118fd367e3ad49fdf2c6534c2013e7f2817e39095232813a232ad6390bbdc397
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/cia-f2ila-2025f-q2.md
---

Last year, ILA Life launched four new life insurance products:

- Product A: Term to 100
- Product B: 10-year renewable term
- Product C: 20-year renewable term
- Product D: Whole life

As part of the actuarial analysis, you are currently assessing the credibility of ILA Life's mortality experience by blending it with industry benchmark data. The goal is to calculate credibility-weighted mortality ratios for each product using the limited fluctuation credibility theory. You are given the following mortality ratios and the number of claims as of last year:

**Industry data – mortality ratios**

| Risk classes / products | A | B | C | D |
|---|---|---|---|---|
| Preferred / non-smoker | 42.90% | 60.92% | 62.57% | 66.39% |
| Preferred / smoker | 63.73% | 77.40% | 79.47% | 76.92% |
| Standard / non-smoker | 51.36% | 68.86% | 70.46% | 74.17% |
| Standard / smoker | 78.74% | 88.49% | 89.64% | 83.56% |

**Company data – mortality ratios**

| Risk classes / products | A | B | C | D |
|---|---|---|---|---|
| Preferred / non-smoker | 41.51% | 53.59% | 55.36% | 54.90% |
| Preferred / smoker | 59.42% | 69.48% | 67.66% | 67.60% |
| Standard / non-smoker | 46.59% | 60.70% | 60.47% | 61.01% |
| Standard / smoker | 70.47% | 82.05% | 80.62% | 73.31% |

**Company data – number of claims**

| Risk classes / products | A | B | C | D |
|---|---|---|---|---|
| Preferred / non-smoker | 49 | 57 | 67 | 81 |
| Preferred / smoker | 95 | 74 | 90 | 100 |
| Standard / non-smoker | 96 | 75 | 94 | 99 |
| Standard / smoker | 465 | 357 | 403 | 350 |

**Company expected claims at 100% of industry data**

| Risk classes / products | A | B | C | D |
|---|---|---|---|---|
| Preferred / non-smoker | 309 | 202 | 268 | 287 |
| Preferred / smoker | 563 | 368 | 488 | 523 |
| Standard / non-smoker | 384 | 252 | 341 | 362 |
| Standard / smoker | 1,336 | 1,182 | 1,266 | 1,048 |

## Part a (2 points)

Discuss two advantages and two disadvantages of using industry mortality data in the credibility model in this case. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Advantages

When company data shows low credibility, industry data will allow assumptions to be more credible and based on more historical evidence

Industry data also allows companies to avoid large errors if their experience is quite different. Industry data, as it uses data from all insurers and demographics, is the best source of information in determining average mortality values

Disadvantages

Company data may differ from industry data, in which case using the industry data will actually lead to a higher difference between actuals and expected values in the future

For certain products, such as term products, assumptions are very dependant on the specifities of the product such as increase in premium post-level term. In these cases, industry data may not be representative of actual expectations for a specific company and product

## Part b (3 points)

You are given the following additional information:

- Full credibility is defined based on a 3% margin of error with a 99% confidence level.
- Credibility-weighted number of claims = (Credibility-weighted mortality ratios) x (Company expected claims at 100% of industry data)

Your manager states that since the number of claims in ILA Life's data is similar between the "preferred / smoker" and "standard / non-smoker" risk classes, the credibility-weighted number of claims for these two groups should also be relatively close.

**(i)** (2 points) Calculate the credibility-weighted mortality ratios. Please use the "F2ILA Q2bi" tab in the Excel answer sheet to provide your answer.

**(ii)** (1 point) Calculate the credibility-weighted number of claims using the limited fluctuation credibility theory. Please use the "F2ILA Q2bii" tab in the Excel answer sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)**

| Industry data – mortality ratios |  |  |  |  | Credibility Factors |  |  |  |  |
|---|---|---|---|---|---|---|---|---|---|
| Risk classes / products | A | B | C | D | Risk classes / products | A | B | C | D |
| Preferred / non-smoker | 42.90% | 60.92% | 62.57% | 66.39% | Preferred / non-smoker | 100.00% | 100.00% | 100.00% | 1 |
| Preferred / smoker | 63.73% | 77.40% | 79.47% | 76.92% | Preferred / smoker | 100.00% | 100.00% | 100.00% | 1 |
| Standard / non-smoker | 51.36% | 68.86% | 70.46% | 74.17% | Standard / non-smoker | 100.00% | 100.00% | 100.00% | 1 |
| Standard / smoker | 78.74% | 88.49% | 89.64% | 83.56% | Standard / smoker | 100.00% | 100.00% | 100.00% | 1 |

| Company data – mortality ratios |  |  |  |  | Credibility Weighted mortality ratios |  |  |  |  |
|---|---|---|---|---|---|---|---|---|---|
| Risk classes / products | A | B | C | D | Risk classes / products | A | B | C | D |
| Preferred / non-smoker | 41.51% | 53.59% | 55.36% | 54.90% | Preferred / non-smoker | 41.51% | 53.59% | 55.36% | 0.549 |
| Preferred / smoker | 59.42% | 69.48% | 67.66% | 67.60% | Preferred / smoker | 59.42% | 69.48% | 67.66% | 0.676 |
| Standard / non-smoker | 46.59% | 60.70% | 60.47% | 61.01% | Standard / non-smoker | 46.59% | 60.70% | 60.47% | 0.6101 |
| Standard / smoker | 70.47% | 82.05% | 80.62% | 73.31% | Standard / smoker | 70.47% | 82.05% | 80.62% | 0.7331 |

| Company data – number of claims |  |  |  |  |
|---|---|---|---|---|
| Risk classes / products | A | B | C | D |
| Preferred / non-smoker | 49 | 57 | 67 | 81 |
| Preferred / smoker | 95 | 74 | 90 | 100 |
| Standard / non-smoker | 96 | 75 | 94 | 99 |
| Standard / smoker | 465 | 357 | 403 | 350 |

| Company expected claims at 100% of industry data |  |  |  |  |
|---|---|---|---|---|
| Risk classes / products | A | B | C | D |
| Preferred / non-smoker | 309 | 202 | 268 | 287 |
| Preferred / smoker | 563 | 368 | 488 | 523 |
| Standard / non-smoker | 384 | 252 | 341 | 362 |
| Standard / smoker | 1,336 | 1,182 | 1,266 | 1,048 |

Provide your answers in this yellow section:

| Confidence interval | 99% |
|---|---|
| Critical value | 100% |
| Margin | 3% |
| Full credibility: | 7373 |

**(ii)** F2ILA Question 2 (6 points)

| Industry data – mortality ratios |  |  |  |  | Credibility Factors |  |  |  |  |
|---|---|---|---|---|---|---|---|---|---|
| Risk classes / products | A | B | C | D | Risk classes / products | A | B | C | D |
| Preferred / non-smoker | 42.90% | 60.92% | 62.57% | 66.39% | Preferred / non-smoker | 100.00% | 100.00% | 100.00% | 100.00% |
| Preferred / smoker | 63.73% | 77.40% | 79.47% | 76.92% | Preferred / smoker | 100.00% | 100.00% | 100.00% | 100.00% |
| Standard / non-smoker | 51.36% | 68.86% | 70.46% | 74.17% | Standard / non-smoker | 100.00% | 100.00% | 100.00% | 100.00% |
| Standard / smoker | 78.74% | 88.49% | 89.64% | 83.56% | Standard / smoker | 100.00% | 100.00% | 100.00% | 100.00% |

| Company data – mortality ratios |  |  |  |  | Credibility Weighted mortality ratios |  |  |  |  |
|---|---|---|---|---|---|---|---|---|---|
| Risk classes / products | A | B | C | D | Risk classes / products | A | B | C | D |
| Preferred / non-smoker | 41.51% | 53.59% | 55.36% | 54.90% | Preferred / non-smoker | 41.51% | 53.59% | 55.36% | 54.90% |
| Preferred / smoker | 59.42% | 69.48% | 67.66% | 67.60% | Preferred / smoker | 59.42% | 69.48% | 67.66% | 67.60% |
| Standard / non-smoker | 46.59% | 60.70% | 60.47% | 61.01% | Standard / non-smoker | 46.59% | 60.70% | 60.47% | 61.01% |
| Standard / smoker | 70.47% | 82.05% | 80.62% | 73.31% | Standard / smoker | 70.47% | 82.05% | 80.62% | 73.31% |

| Company data – number of claims |  |  |  |  | Credibility weighted number of claims |  |  |  |  |
|---|---|---|---|---|---|---|---|---|---|
| Risk classes / products | A | B | C | D | Risk classes / products | A | B | C | D |
| Preferred / non-smoker | 49 | 57 | 67 | 81 | Preferred / non-smoker | 128 | 108 | 148 | 158 |
| Preferred / smoker | 95 | 74 | 90 | 100 | Preferred / smoker | 335 | 256 | 330 | 354 |
| Standard / non-smoker | 96 | 75 | 94 | 99 | Standard / non-smoker | 179 | 153 | 206 | 221 |
| Standard / smoker | 465 | 357 | 403 | 350 | Standard / smoker | 941 | 970 | 1,021 | 768 |

| Company expected claims at 100% of industry data |  |  |  |  |
|---|---|---|---|---|
| Risk classes / products | A | B | C | D |
| Preferred / non-smoker | 309 | 202 | 268 | 287 |
| Preferred / smoker | 563 | 368 | 488 | 523 |
| Standard / non-smoker | 384 | 252 | 341 | 362 |
| Standard / smoker | 1,336 | 1,182 | 1,266 | 1,048 |

| Confidence interval | 99% |
|---|---|
| Critical value | 100% |
| Margin | 3% |
| Full credibility: | 7373 |

## Part c (1 point)

Evaluate your manager's statement. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

My manager is incorrect. Although number of claims are similar for the two classes, mortality ratios are significantly higher for the Prefereed/smoker class than for the sandard/nonsmoker class. This is also the case for industry ratios and is therefore the case for credibility weighted ratios. Since credibility weighted number of claims is the product of the credibility weighted ratios and the expected number of claims, credibility weighted claims will be higher for the preferred smoker category than for the standard non smoker category for a given number of expected claims. Having a similar number of actual claims will only lead to similar credibility factors.
