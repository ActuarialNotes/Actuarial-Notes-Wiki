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
  status: in_review
  confidence: null
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk2-f2ila
  content_hash: sha256:22bb27e33ae258174e4d5c3af0a272d40d5e8df850c3a7c524116c8a2eaf348d
  sources:
    - "CIA Exam F2ILA Fall 2025 paper, Q2, sha256:1758ac29d5d8c16af0d0485c0d6190ee688b18d738e23b0ed0bab7669cf46907 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/F2-2025-2-ILA-EQ-EN-FR.pdf"
    - "CIA Exam F2ILA Fall 2025 sample solutions, Q2, sha256:880fdf7f68e116e903e03025c6ffc58b937155f5310fc7c8c083eab9604e44dc — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/Fall%202025%20F2ILA%20Exam%20Sample%20Solutions_clean.pdf"
    - "CIA Exam F2ILA Fall 2025 sample solutions workbook, Q2 tabs, sha256:fe8d47be4a752ab97abfeb4f7e7c441effd0dfe956fa7013845b43c08ed8787c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/F2ILA%20Sample%20solutions.xlsx"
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

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - Full credibility needs 7,373 claims, and no cell has more than 465, so none of the credibility factors is 100%. The factor is $\sqrt{\text{claims}/7{,}373}$. For products A, B, C and D it is 8.2%, 8.8%, 9.5% and 10.5% (preferred / non-smoker), 11.4%, 10.0%, 11.0% and 11.6% (preferred / smoker), 11.4%, 10.1%, 11.3% and 11.6% (standard / non-smoker), and 25.1%, 22.0%, 23.4% and 21.8% (standard / smoker).
> - The weighted mortality ratios in (i) are therefore the company's own ratios. The right ones are 42.8%, 60.3%, 61.9% and 65.2% (preferred / non-smoker), 63.2%, 76.6%, 78.2% and 75.8% (preferred / smoker), 50.8%, 68.0%, 69.3% and 72.6% (standard / non-smoker), and 76.7%, 87.1%, 87.5% and 81.3% (standard / smoker).
> - The numbers of claims in (ii) change too. They are 132, 122, 166 and 187 (preferred / non-smoker), 356, 282, 381 and 397 (preferred / smoker), 195, 171, 236 and 263 (standard / non-smoker), and 1,024, 1,029, 1,108 and 852 (standard / smoker).

## Part c (1 point)

Evaluate your manager's statement. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

My manager is incorrect. Although number of claims are similar for the two classes, mortality ratios are significantly higher for the Prefereed/smoker class than for the sandard/nonsmoker class. This is also the case for industry ratios and is therefore the case for credibility weighted ratios. Since credibility weighted number of claims is the product of the credibility weighted ratios and the expected number of claims, credibility weighted claims will be higher for the preferred smoker category than for the standard non smoker category for a given number of expected claims. Having a similar number of actual claims will only lead to similar credibility factors.
