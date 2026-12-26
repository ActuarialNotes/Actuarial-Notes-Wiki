---
id: "cia-acia-capstone-2025s-q3"
exam: "Exam ACIA-CAPSTONE"
topic: "Random Forest"
learning_objective: "A5. Predictive analytics"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Random+Forest
  - Concepts/Variable+Importance
  - Concepts/Bias-Variance+Tradeoff
  - Concepts/Poisson+Regression
  - Concepts/Offset+Variable
  - Concepts/Regression+Tree
  - Concepts/Bagging
points: 25
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:7f45e5b8e67291c00cdbfe0cb0e752e7fe3fea9513740588ea8c7c41207c11dd
  sources:
    - "CIA, ACIA Capstone Exam, May 2025, common part, sha256:23e10207e0a7e6ae7734e1c0566a8b87df13073d54ad21f92dccd82baee5a176 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623655&fid=623656"
    - "CIA, ACIA Capstone Exam, May 2025, sample solutions (zip of a PDF and three workbooks), sha256:6e3770d92ce6103278044e4f75a8f2d1479bfd80bcfe539140f2290b41f81c4a — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=638620&fid=638622"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/cia-acia-capstone-2025s-q3.md
---

*Common Question 3*

In your role as a junior analyst, your actuarial manager has asked you to review and expand upon a peer's work involving machine learning methods to predict the number of car insurance claims (NB\_Claim). The dataset includes 1,000 observations with 10 potential predictor variables listed below:

Categorical predictors

| | |
|---|---|
| Insured.sex: | Male/Female |
| Marital: | Single/Married |
| Car.use: | Private/Commute/Farmer/Commercial |
| Region: | Rural/Urban |

Numerical predictors

| | |
|---|---|
| Duration: | Duration of the insurance coverage of a given policy, in days |
| Insured.age: | Age of insured driver |
| Car.age: | Age of vehicle |
| Credit.score: | Credit score of insured driver |
| Annual.miles.drive: | Annual miles expected to be driven |
| Years.noclaims: | Number of years without any claims |

## Part a (5 points)

Your peer has constructed a Random Forest (RF) model using two bootstrapped regression trees as shown in the figure below.

Use this RF model to predict the number of claims for the policyholder Participant 1. Please use the textbox in Brightspace to provide your answer.

![Exhibit, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2025s-q3-1.png)

Name: Participant1

| | |
|---|---|
| Insured.sex: Male | Insured.age: 49 |
| Marital: Married | Car.age: 3 |
| Car.use: Private | Credit.score: 832 |
| Region: Urban | Annual.miles.drive: 6,213 |
| Duration: 350 | Years.noclaims: 15 |

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

In Regression Tree 1, Car.use = Private (included in Commute, Farmer, Private), go left. As the credit.score=832 which is greater than 750, go left: leaf value = 0.013.

In Regression Tree 2, Credit.score (of 832)>750, go left. Duration =350 which is greater than 278, than go right: Insurer.age = 49 which is smaller than 76, go left: leaf value = 0.032

Random Forecast prediction = (0.013 + 0.032)/2 = 0.0225, roughly 0.2

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The average, 0.0225, rounds to 0.02, not 0.2.

## Part b (5 points)

RF models typically improve in predictive performance as more trees are included. Describe how increasing the number of trees affects the model's variance and bias and the model's performance. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Variance: Random Random Forest reduces variance by averaging predictions from multiple trees built on different bootstrap samples.

Bias: Averaging multiple trees' results. Single-tree bias can be offset; more diverse trees may lower overall bias.

Performance: Reduced variance improves generalization; however, adding too many tress results in diminishing returns (performance won't keep improving forever).

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - Averaging doesn't offset bias. Each bootstrapped tree has the same expected prediction, so their average has the same bias as one tree. Adding trees lowers the variance only.

## Part c (6 points)

Your manager has requested that more trees be added to the RF model and that you use this updated model to assess and rank the predictor variables by their importance in predicting the number of claims. The variable importance plot for an RF model with 300 trees is shown below.

Identify three of the most important and least important predictor variables from this plot and explain to your manager how the importance of each predictor is measured. Please use the textbox in Brightspace to provide your answer.

![Exhibit, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2025s-q3-2.png)

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Top 3 most Important: Credit.score (the highest one, ranked by importance), Insured.age, Years.noclaims (right in plot) help reduce node impurity in decision trees.

Top 3 Unimportant: Region, Car.use, Insured.sex (left in plot). Importance is measured by average impurity reduction (e.g. gini/variance) across all trees when a variable is used to split nodes. Higher values indicate greater predictive power.

## Part d (4 points)

Your manager has also asked you and your peer to construct a Poisson regression model. Recognizing that some predictors might be redundant, the following results were obtained after performing backward selection: Call:

glm(formula = NB\_Claim \~ Insured.sex + Car.age + Credit.score + Region + offset(log(Duration)), family =

poisson("log"), data = autodata)

Coefficients:

Estimate Std. Error z value Pr(>|z|)

(Intercept) -6.453954 1.156748 -5.579 2.41e-08 \*\*\*

Insured.sexMale 0.475221 0.272394 1.745 0.08105 .

Car.age -0.077929 0.034374 -2.267 0.02339 \*

Credit.score -0.004181 0.001357 -3.081 0.00206 \*\*

RegionUrban 0.983515 0.467754 2.103 0.03550 \*

---

Signif. codes: 0 '\*\*\*' 0.001 '\*\*' 0.01 '\*' 0.05 '.' 0.1 ' ' 1

(Dispersion parameter for poisson family taken to be 1)

Null deviance: 373.13 on 999 degrees of freedom

Residual deviance: 351.23 on 995 degrees of freedom

AIC: 476.46

Number of Fisher Scoring iterations: 6

Using the Poisson regression model, predict the number of claims for Participant 1 based on his profile. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

For Poisson regression: NB\_Claim \~ Insured.sex + Car.age + Credit.score + Region + offset(log(Duration))

Coeffients: Intercept = -6.453954, which for categorical: male = 1, urban =1

For Participant 1: s=-6.453954+0.475221(1)-0.077929\*(3)-0.004181\*(832)+0.098351(1)+log(350) = -2/7448

Predicted claims: y\_hat = e^s = 0.064

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The coefficient for an urban region is 0.983515, not 0.098351. The linear predictor is then -2.850, and the predicted number of claims is 0.058, not 0.064.

## Part e (5 points)

Your manager is interested in the relationship between a policyholder's credit score and the number of claims. Your peer interpreted the result as follows: "The model coefficient for Credit.score is -0.004181. Since the effect is significant with a small p-value (0.00206), this means that a one-unit increase in credit score decreases the expected number of claims by 0.004181 in a year, given that all other predictors remain constant."

Your peer has asked you to review their interpretation and provide feedback. Revise the interpretation as necessary and write a brief email to your manager to communicate your findings. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Subject: Credit Score Coefficient Feedback

Dear Manager,

Your peer's interpretation should clarify the log-scale effect: a 10unit higher credit score reduces expected claims by \~0.42% (via multiplicative factor), not an absolute 0.004 decrease. The significant p-value supports the negative relationship.

Please feel free to reach out if any questions. Thank you!

Best Regards,

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - A 10-point higher credit score lowers expected claims by about 4.1% (1 - exp(-0.04181)). The 0.42% in the answer is the effect of one point.
