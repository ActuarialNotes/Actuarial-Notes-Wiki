---
id: "cia-acia-capstone-2024f-q2"
exam: "Exam ACIA-CAPSTONE"
topic: "Ordinary Least Squares"
learning_objective: "A5. Predictive analytics"
difficulty: medium
type: multi-part
no_solution: true
year: 2024
session: Fall
wiki_link:
  - Concepts/Ordinary+Least+Squares
  - Concepts/Model+Diagnostics
  - Concepts/F-Distribution
  - Concepts/Student's+t-Distribution
points: 25
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-26
  last_checked_by: agent:validate-v1
  content_hash: sha256:0ef73c7618ad8c9a3562b7b37698f46cc2bc40970dc1adbb2a2fc3111e89fe14
  sources:
    - "CIA ACIA Capstone Exam, September 2024 paper, Question 2, p.4-8, sha256:3f18b295e34b1604533198a9a5321f30f2cc09a7a63616e0ded87acd9ade16ca — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616952&fid=616953"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/cia-acia-capstone-2024f-q2.md
---

*Common Question 2*

You are a junior analyst at ABC Insurance. Sarah, your actuarial manager, asks you to conduct a linear regression analysis using national health-care data to predict life expectancy. The dataset consists of health-related official statistics from 139 countries. All variables are numerical and described in the following table.

| Label | Description |
|---|---|
| LIFEEXP ($Y$) | Life expectancy at birth, in years |
| FERTILITY ($x_{1}$) | Total fertility rate, births per woman |
| HEALTHEXPEND ($x_{2}$) | Health expenditure per capita, purchasing power parity in USD |
| ILLITERATE ($x_{3}$) | Adult illiteracy rate, % aged 15 and older |
| PUBLICEDUCATION ($x_{4}$) | Public expenditure on health, % of GDP |

For the regression modelling, you use the linear model

$Y= \beta_{0} + \beta_{1}x_{1} + \beta_{2}x_{2} + \beta_{3}x_{3} + \beta_{4}x_{4} + \epsilon ,$

where $\epsilon$ is normally distributed with mean zero and variance $\sigma^{2}$. The following figure shows the pairwise scatterplots and correlations between all variables. Note: To see the figure more clearly, please right-click on the image and select "Open Image in New Tab" to view a larger high-resolution image.

![Exhibit, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2024f-q2-1.png)

After running the lm function in R, you obtain the following output.

```text
> model_1 <- lm(LIFEEXP ~ FERTILITY + ILLITERATE + HEALTHEXPEND +
                PUBLICEDUCATION,  data = life_data)

> summary(model_1)

Call:
lm(formula = LIFEEXP ~ FERTILITY + ILLITERATE + HEALTHEXPEND +
   PUBLICEDUCATION, data = life_data)

Residuals:
     Min       1Q   Median       3Q      Max
-22.3376  -2.8956   0.3389   3.7869  11.6770

Coefficients:
                 Estimate Std. Error t value Pr(>|t|)
(Intercept)     81.017945   2.031512  39.881  < 2e-16 ***
FERTILITY       -4.479311   0.598781  -7.481 8.73e-12 ***
HEALTHEXPEND     0.002633   0.000578   4.556 1.16e-05 ***
ILLITERATE      -0.006877   0.047205  -0.146    0.884
PUBLICEDUCATION -0.423476   0.284923  -1.486    0.140
---
Signif. codes:  0 ‘***’ 0.001 ‘**’ 0.01 ‘*’ 0.05 ‘.’ 0.1 ‘ ’ 1

Residual standard error: 6.454 on 134 degrees of freedom
Multiple R-squared:  0.6761,  Adjusted R-squared:  0.6664
F-statistic: 69.93 on 4 and 134 DF,  p-value: < 2.2e-16
```

## Part a (4 points)

Using the fitted model, predict the life expectancies for countries A and B. Please use the Brightspace textbox to provide your answer.

| Country | FERTILITY | HEALTHEXPEND | ILLITERATE | PUBLICEDUCATION |
|---|---|---|---|---|
| A | 3.2 | 504 | 18.8 | 10.7 |
| B | 1.3 | 226 | 1.0 | 3.2 |

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part b (4 points)

Construct a 95% confidence interval for the true coefficient associated with FERTILITY. You are given the following excerpt from the Student's t-distribution table, where $T$ is a t-distribution. Please use the Brightspace textbox to provide your answer.

| Degrees of freedom | $\mathrm{P}(T\leq t)$ | | | |
|---|---|---|---|---|
| | $t= 0.9$ | $t= 0.95$ | $t= 0.975$ | $t= 0.99$ |
| 133 | 1.287949 | 1.656391 | 1.977961 | 2.354712 |
| 134 | 1.287901 | 1.656305 | 1.977826 | 2.354498 |
| 135 | 1.287854 | 1.656219 | 1.977692 | 2.354287 |

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part c (5 points)

According to the summary output, there is no linear relationship between ILLITERATE and LIFEEXP because of the large p-value associated with $\beta_{3}$. Your peer, who is not familiar with linear regression, has pointed out that this result is counterintuitive, given the negative relationship between ILLITERATE and LIFEEXP seen in the pairwise scatterplot matrix above. Prepare a 150-word note to your peer explaining this counterintuitive result. Please use the Brightspace textbox to provide your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part d (6 points)

Sarah wonders whether removing the predictors ILLITERATE and PUBLICEDUCATION could significantly impact the model fit. A common approach to assess this is to conduct appropriate hypothesis testing. State the null and alternative hypotheses for the statistical test. Then, perform the hypothesis testing at significance level 5% using the following outputs. Share your conclusion with Sarah in a 100-word email. Please use the Brightspace textbox to provide your answer.

```text
> model_1 <- lm(LIFEEXP ~ FERTILITY + HEALTHEXPEND + ILLITERATE +
                PUBLICEDUCATION, data = life_data)

> model_2 <- lm(LIFEEXP ~ FERTILITY + HEALTHEXPEND,
                data = life_data)

> model_3 <- lm(LIFEEXP ~ ILLITERATE + PUBLICEDUCATION,
                data = life_data)

> anova(model_1)["Residuals", "Sum Sq"]
[1] 5581.794

> anova(model_2)["Residuals", "Sum Sq"]
[1] 5674.518

> anova(model_3)["Residuals", "Sum Sq"]
[1] 9668.022

> qf(p = 0.95, df1 = 2, df2 = 134)
[1] 3.063715
```

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part e (6 points)

Sarah also asks you to assess the validity of the model assumptions. The figures below are commonly used model diagnostic plots. Based on this plot, assess the validity of the model assumptions (i.e., assess the linearity, heteroscedasticity, normality and influential points). Prepare a 100-word note explaining your findings to Sarah. Please use the Brightspace textbox to provide your answer.

Note: To see the figure more clearly, please right-click on the image and select "Open Image in New Tab" to view a larger high-resolution image.

![Exhibit, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2024f-q2-2.png)

### Explanation

No answer yet. The CIA published this paper without solutions.
