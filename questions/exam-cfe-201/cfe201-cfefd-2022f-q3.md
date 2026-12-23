---
id: "cfe201-cfefd-2022f-q3"
exam: "Exam CFE-201"
originally_exam: "Exam CFEFD"
topic: "Machine Learning"
learning_objective: "Evolving Quantitative Methods and Technologies"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Machine+Learning
  - Concepts/Confusion+Matrix
points: 13
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:18cdb8a8ed4ede7a577e28ca897b70796118ba98fe07ca9c4d0d709d74749370
  sources:
    - "SOA CFE 201 Curated Past Exam Questions, pp. 79-82, sha256:82fee32e3ff088cfc5053d33020f3147f44939c795d9732d70de9f16d21d3b5d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-201-questions.pdf"
    - "SOA CFE 201 Curated Past Exam Solutions, pp. 104-108, sha256:5bb1d846568b7f28727d9e0d669ee61fc320417e03f5438e4ff0b7b77e989ebc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-solutions.pdf"
    - "SOA CFE 201 curated questions workbook, tabs F22 Q3b, F22 Sol Q3b, F22 Q3c(ii), F22 Q3e, F22 Sol Q3e, sha256:bca027265673aee419a59a4da3ad9a83b46e12f6b03c6d63043d4e2f1493ae8f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-excel.xlsx"
    - "SOA CFE 201 Syllabus, Mar 2027/Jul 2027, learning outcomes and readings, pp. 1-6, sha256:512a1a8de09701c25003379b05cc0ee60ed483cfa0f5fae20edf1fac53d637dd — https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-2027-cfe-201-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2022f-q3.md
---

You are a risk officer for ABC Company, tasked with predicting the likelihood of default on one-year small business loans. You are evaluating two potential models and are given the following:

- The loans total \$100,000.
- The loans have an annual effective interest rate of 10%.
- You assume that ABC is able to recover 40% of the loan value when default occurs.
- You assume that the chance of default (target) is 25%.

The models produce the following results:

| | Samples | Precision | Recall |
|---|---|---|---|
| Model 1 | 100 | 0.933 | 0.933 |
| Model 2 | 100 | 0.970 | 0.867 |

## Part a (1 point)

List two key data considerations when designing features of an Analytics Base Table (ABT).

### Explanation

1. Availability of the data

2. Format(s) of the data

### Examiner Report

## Part b (3 points)

Create a confusion matrix for Model 1 and for Model 2. Show your work.

### Explanation

|  | Model 1 | Model 2 |
|---|---|---|
| Precision | 0.933 | 0.97 |
| Recall | 0.933 | 0.867 |

Total No Default: 75

Total Default: 25

| Model 1 | Prediction: No Default | Prediction: Default |
|---|---|---|
| Target: No Default | 70 | 5 |
| Target: Default | 5 | 20 |

| Model 2 | Prediction: No Default | Prediction: Default |
|---|---|---|
| Target: No Default | 65 | 10 |
| Target: Default | 2 | 23 |

### Examiner Report

Because the question did not specify which category was positive and which was negative, full credit was given where Default was chosen as positive, rather than No Default. Strong candidates, however, recognized that with 100 scenarios, having Default as positive required partial scenarios to obtain precision and recall as given, which is not reasonable.

Candidates generally did well on this question. Candidates who did not receive full points did not incorporate all given information, such as Target Default being 25% of total, or did not recall the formulas for Precision and Recall.

## Part c (4 points)

Management has indicated that they would prefer to evaluate models as follows:

- Models with categorical target features to be based on expected value
- Models without categorical target features to be based on a harmonic mean average class accuracy

Your coworker recommends that you use profit and loss as a performance measure for evaluating the models.

(i) Evaluate your coworker's recommendation.

(ii) Calculate the profit and loss for Model 1 and for Model 2 using the confusion matrices created in part (b). Show your work.

### Explanation

(i) Management prefers models with categorical target features to be based on expected value. These models use categorical target features, and profit and loss is an expect value measurement, so this is a reasonable approach. Profit and loss is an effective performance measure to use. Cost of default on the loans is the primary risk, so understanding expected value of loss is useful.

(ii) The profit matrix is multiplied by the confusion matrices to determine the profit and loss for each model:

| Loan Face Value | 100,000 |
|---|---|
| Interest | 10% |
| Recovery | 40% |

Prediction No Default, Target No Default = Profit of 100,000 \* 10% = 10,000

Prediction of Default, Target No Default = Loss of interest on loan, since no loan is issued = -100,000 \* 10% = -10,000

Prediction of No Default, Target Default = Loss of interest on loan + Loss of face value defaulted = - (100,000 \* 10% + 100,000 \* (1 - 40%)) = -(10,000 + 60,000) = -70,000

Prediction of Default, Target Default = No loan issued, and no interest lost, so no profit or loss = 0

| Profit Matrix | Prediction: No Default | Prediction: Default |
|---|---|---|
| Target: No Default | 10,000 | (10,000) |
| Target: Default | (70,000) | 0 |

| Profit - Model 1 | Prediction: No Default | Prediction: Default |
|---|---|---|
| Target: No Default | 700,000 | (50,000) |
| Target: Default | (350,000) | 0 |

Profit - Model 1: 300,000

| Profit - Model 2 | Prediction: No Default | Prediction: Default |
|---|---|---|
| Target: No Default | 650,000 | (100,000) |
| Target: Default | (140,000) | 0 |

Profit - Model 2: 410,000

### Examiner Report

Most candidates did not evaluate their coworker's recommendation in part (i), but rather critiqued management's preference, which was not what the question asked them to do.

Candidates generally did not understand all profit and loss implications in the profit matrix, and few received full credit. Common mistakes include assigning a loss to a correct prediction of No Default, where no loss would be incurred. Another common mistake was applying the 25% Target Default to the 60% no recovery rate in the profit matrix, rather than recognizing that the 25% Target Default is already incorporated in the confusion matrix.

## Part d (2 points)

Recommend whether Model 1 or Model 2 should be adopted by ABC Company. Justify your response, using results from parts (b) and (c).

### Explanation

Recommendation: Model 2 should be adopted by ABC Company.

Justification: Model 2 has a higher expected profit at 410,000, compared to Model 1 at 300,000, which aligns with management's preferences. Additionally, Model 1 misclassifies Default as No Default more often than Model 2, and this mistake is the most costly, resulting in lower profits.

## Part e (2 points)

Determine the annual effective loan interest rate at which the models would produce the same expected profit and loss. Show your work.

### Explanation

The profit matrices need to be set equal to each other.

Model 1 Profit: ( 70 \* 100,000 \* i ) - (5 \* 100,000 \* i ) - 5 \* [ ( 100,000 \* i ) + 100,000 \* (1 - 40%) ]

Model 2 Profit: ( 65 \* 100,000 \* i ) - (10 \* 100,000 \* i ) - 2 \* [ ( 100,000 \* i ) + 100,000 \* (1 - 40%) ]

( 70 \* 100,000 \* i ) - (5 \* 100,000 \* i ) - 5 \* [ ( 100,000 \* i ) + 100,000 \* (1 - 40%) ] = ( 65 \* 100,000 \* i) - (10 \* 100,000 \* i ) - 2 \* [ ( 100,000 \* i ) + 100,000 \* (1 - 40%) ]

( 5 \* 100,000 \* i ) + (5 \* 100,000 \* i ) - 3 \* [ ( 100,000 \* i ) + 100,000 \* (1 - 40%) ] = 0

( 500,000 \* i ) + ( 500,000 \* i ) - ( 300,000 \* i ) - ( 300,000 \* 60% ) = 0

( 700,000 \* i ) - 180,000 = 0

700,000 \* i = 180,000

i = 25.7143%

At an interest rate of 25.7143%, ABC Company would be indifferent between Model 1 and Model 2

### Examiner Report

Candidates generally performed well on this question. Full credit was given for answers utilizing goal seek, so long as the candidate demonstrated an understanding of how to set up the problem.

## Part f (1 point)

Recommend one additional performance measure for evaluating the performance of models with categorical target features that management may not have considered. Justify your recommendation.

### Explanation

Recommendation: F1 measure

Justification: F1 measure works well with prediction problems with binary target features; can collapse precision and recall into this simpler misclassification rate
