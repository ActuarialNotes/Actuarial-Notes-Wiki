---
id: "cfe201-cfefd-2024s-q5"
exam: "Exam CFE-201"
originally_exam: "Exam CFEFD"
topic: "Machine Learning"
learning_objective: "Evolving Quantitative Methods and Technologies"
difficulty: medium
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Machine+Learning
  - Concepts/Confusion+Matrix
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:85bb8e8a947d954ce72624fd9358c6d5c2049ff6ec1e9240f55e29dca079d73c
  sources:
    - "SOA CFE 201 Curated Past Exam Questions, pp. 29-31, sha256:82fee32e3ff088cfc5053d33020f3147f44939c795d9732d70de9f16d21d3b5d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-201-questions.pdf"
    - "SOA CFE 201 Curated Past Exam Solutions, pp. 40-42, sha256:5bb1d846568b7f28727d9e0d669ee61fc320417e03f5438e4ff0b7b77e989ebc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-solutions.pdf"
    - "SOA CFE 201 curated questions workbook, tabs S24 Q5b, S24 Sol Q5b, S24 Q5c, S24 Sol Q5c, sha256:bca027265673aee419a59a4da3ad9a83b46e12f6b03c6d63043d4e2f1493ae8f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-excel.xlsx"
    - "SOA CFE 201 Syllabus, Mar 2027/Jul 2027, learning outcomes and readings, pp. 1-6, sha256:512a1a8de09701c25003379b05cc0ee60ed483cfa0f5fae20edf1fac53d637dd — https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-2027-cfe-201-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2024s-q5.md
---

Company KNO back-tested a revised accelerated underwriting (AUW) platform against the 5,000 applications scored by its original platform. The AUW platform classifies applicants into one of six categories below for Non Tobacco (NT), Tobacco (Tob), and full underwriting (Full UW). Relative mortality shows the mortality of each risk class relative to the NT Risk Class 3. Performance results are in the matrix below:

Prediction using revised AUW platform

| Target (original AUW platform) | Relative mortality | NT Risk Class 1 | NT Risk Class 2 | NT Risk Class 3 | Tob Risk Class 1 | Tob Risk Class 2 | Full UW | Total | Recall |
|---|---|---|---|---|---|---|---|---|---|
| NT Risk Class 1 | 58% | 1,800 | 288 | 96 | 0 | 0 | 216 | 2,400 | 82.4% |
| NT Risk Class 2 | 78% | 240 | 1,120 | 112 | 0 | 0 | 128 | 1,600 | 76.1% |
| NT Risk Class 3 | 100% | 0 | 10 | 450 | 0 | 0 | 40 | 500 | 97.8% |
| Tob Risk Class 1 | 156% | 0 | 0 | 0 | 273 | 0 | 27 | 300 | 100.0% |
| Tob Risk Class 2 | 200% | 0 | 0 | 0 | 0 | 90 | 10 | 100 | 100.0% |
| Rated | 300% | 0 | 1 | 2 | 2 | 5 | 40 | 50 | 80.0% |
| Decline | 400% | 0 | 0 | 1 | 2 | 2 | 45 | 50 | 90.0% |
| Precision |  | 88.2% | 78.9% | 68.1% | 98.6% | 92.8% |  | 5,000 |  |

ROC Index: 79%

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-excel.xlsx), tab *S24 Q5b*, *S24 Q5c*.

## Part a (2 points)

(i) Explain the false negatives and true positives in the confusion matrix above.

(ii) Explain how recall and precision have been calculated above.

### Explanation

(i) True positives are on the diagonal. This is where the model correctly predicted a risk classification. Horizontal row elements (excluding the diagonal) reflect the distribution of the false negatives (i.e. they are positive target features for that target level but the model has put them in a different category). This is where for a given risk classification, there are data points that should have been given that risk classification but were categorized elsewhere.

(ii) The recall is calculated across the row for each target level, showing the # of times the model picked the true positive targets for the row's target level. This measures for each risk classification, how often the model was able to pick out the data points that belong to that classification.

The precision is calculated for each column reflecting a target level and measures for each target level, how often the prediction of a positive target level is correct. This measures, for each risk classification, how often the model is correct when it predicts that the data point belongs to that classification.

### Examiner Report

This question tests candidates' knowledge of evaluation techniques for predictive analytics. For full points, the candidates need to be able to calculate the metrics as well as explain the different concepts and the implications of the results.

Most candidates got most of the answer. Many did not discuss the multinomial aspect of the confusion matrix.

## Part b (3 points)

(i) Calculate the accuracy and average class accuracy. Show your work.

(ii) Evaluate each of the performance measures in (i) vs a 79% ROC index.

### Explanation

accuracy = 83% average class accuracy = 88% using harmonic mean

The ROC index is the better measure as it is robust to class imbalance or skew in the data set. Most (80%) of the datapoints in the AUW platform is in the first 2 rate classification. The ROC index measures the ability to distinguish between classes (vs detecting the positive class). You can see this with the average class accuracy at 88%, which is high given that most data points are in rate classifications with lower recall. This is because each rate classification is given equal weight. Accuracy is closer to the ROC index as it captures all the misclassifications but only when there is one threshold where ROC index measures accuracy across different thresholds.

### Examiner Report

While there were candidates that got full points, there were several candidates that mistook full underwriting as part of the accelerated underwriting platform. Some credit was given for the arithmetic form of average class accuracy where harmonic mean would have been a better metric given the imbalance in the data. Many candidates did not explain well how to interpret the results vs the ROC.

## Part c (4 points)

KNO uses mortality slippage to measure the cost of misclassification.

Assume:

- 100% of all classifications better than target will stay.
- 70% of all classifications one class worse than target will go to competitors.
- 100% of all classifications two classes worse than target will go to competitors.

| Mortality slippage cost per policy, by target | NT Risk Class 1 | NT Risk Class 2 | NT Risk Class 3 | Tob Risk Class 1 | Tob Risk Class 2 | Profit per policy |
|---|---|---|---|---|---|---|
| NT Risk Class 1 | 0 | -2,174 | -5,040 | -13,167 | -19,880 | 464 |
| NT Risk Class 2 | 1,821 | 0 | -2,640 | -10,480 | -17,080 | 624 |
| NT Risk Class 3 | 3,823 | 2,392 | 0 | -7,524 | -14,000 | 800 |
| Tob Risk Class 1 | 8,921 | 8,480 | 6,720 | 0 | -6,160 | 1,248 |
| Tob Risk Class 2 | 12,927 | 13,264 | 12,000 | 5,912 | 0 | 1,600 |
| Rated | 22,030 | 24,135 | 24,000 | 19,348 | 14,000 | 2,400 |
| Decline | 31,134 | 35,007 | 36,000 | 32,784 | 28,000 | 3,200 |

Using the mortality slippage cost table provided in the Excel tab Q5\_c:

(i) Construct the gain/loss matrix of the misclassifications. Show your work.

(ii) Analyze the components of the gain/loss.

(iii) Evaluate the overall performance of the revised AUW platform.

### Explanation

c-(i)

Gain/loss matrix, prediction using revised AUW platform ('000):

| Target (original AUW platform) | NT Risk Class 1 | NT Risk Class 2 | NT Risk Class 3 | Tob Risk Class 1 | Tob Risk Class 2 | Total |  |
|---|---|---|---|---|---|---|---|
| NT Risk Class 1 |  | 148 | -45 |  |  |  |  |
| NT Risk Class 2 | -326 |  | 67 |  |  |  |  |
| NT Risk Class 3 |  | -18 |  |  |  |  |  |
| Tob Risk Class 1 |  |  |  |  |  |  |  |
| Tob Risk Class 2 |  |  |  |  |  |  |  |
| Rated |  | -24 | -46 | -36 | -62 | -168 |  |
| Decline |  |  | -35 | -63 | -53 | -151 | -319 |
| Total | -325.606 | 107.0465 | -59.4816 | -99.2706 | -114.8 | -492.111 |  |

c-(ii)

Most of the loss is coming from 2 sources:

(1) the false positive of an NT Risk Class 2 being classified instead as NT Risk Class 1, resulting in mortality loss. This is offset but not fully by the false negative of an NT Risk Class 1 being classified as an NT Risk Class 2, resulting in a gain for those applicants who stayed, but a loss of profit on those who went to the competition.

(2) there will be a loss when an application that was rated or declined end up being issued at a better risk class, i.e false negatives. The sum of those losses, even when the number of false negatives is small, can accumulate to a large loss number, in this case \$319,000, about 65% of the total loss

c-(iii) This model would be considered a strong model with an ROC index of 79%. However, the profit/loss evaluation would indicate that the cost is too high where there are performance gaps. That is, the precision and recall of the classification of NT Risk Class 1 and Risk Class 2 needs to be better and the classification of rated and declines into other classifications need to be minimized.

### Examiner Report

Except for a very small number of candidates, most did not fully arrive at the gain/loss matrix of misclassifications. However, most did get some credit for getting one or more elements of the calculation: (a) mortality slippage (b) gain of the policy (c) retention impact of misclass to lower rate class (30% one class, 0% if more than 1 class) and (d) loss due to some policies going to competition. About half of the candidates did not understand that the mortality slippage matrix is a matrix of losses. In analyzing the components of gain/loss, many candidates also just described the matrix, vs analyze where most of the impact of gain/loss were. Taking into account the numeric result the candidate got, credit was given where the evaluation is reasonable and took into account the accuracy of the platform and the gain/loss result.
