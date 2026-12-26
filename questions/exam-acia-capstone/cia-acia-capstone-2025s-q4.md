---
id: "cia-acia-capstone-2025s-q4"
exam: "Exam ACIA-CAPSTONE"
topic: "Linear Regression"
learning_objective: "A5. Predictive analytics"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Linear+Regression
  - Concepts/Variable+Selection
  - Concepts/AIC
  - Concepts/Hypothesis+Testing
  - Concepts/Prediction+Interval
  - Concepts/Ordinary+Least+Squares
points: 25
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c1b
  content_hash: sha256:6f595edd2aece61f7dd19c37783a949facd15fe54e3237654d731806e46dd3d1
  sources:
    - "CIA, ACIA Capstone Exam, May 2025, common part, sha256:23e10207e0a7e6ae7734e1c0566a8b87df13073d54ad21f92dccd82baee5a176 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623655&fid=623656"
    - "CIA, ACIA Capstone Exam, May 2025, sample solutions (zip of a PDF and three workbooks), sha256:6e3770d92ce6103278044e4f75a8f2d1479bfd80bcfe539140f2290b41f81c4a — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=638620&fid=638622"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/cia-acia-capstone-2025s-q4.md
---

*Common Question 4*

In your role as a junior analyst, your actuarial manager, Amanda, has asked you to conduct a linear regression analysis on car insurance data to predict the size of insurance claims. The objective is to predict the size of insurance claims using the dataset "auto\_data.csv," which contains information for 500 independent policies. Each record represents a policyholder and includes the following fields:

![Table, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2025s-q4-1.png)

To load the data in R, you can use the following script:

setwd("your working directory")

auto\_data = read.csv("auto\_data.csv")

To assess the impact of each predictor, you consider a log-transformed linear model as follows:

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2025s-q4-2.png)

## Part a (5 points)

**(i)** Construct a log-transformed linear model in R. Please copy your code and output in the textbox in Brightspace to provide your answer.

**(ii)** Based on the estimation results, write a short memo (maximum 50 words) to your manager to explain the relationship between claim size and credit score. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote partly in French; their answer as the CIA published it is below.*

**(i)**

The character variables have to be changed to factors

```r
auto_data$Region <- as.factor(auto_data$Region)
auto_data$Marital <- as.factor(auto_data$Marital)
auto_data$Insured.sex <- as.factor(auto_data$Insured.sex)
auto_data$Car.use <- as.factor(auto_data$Car.use)
model <- lm(log(AMT_Claim) ~ Duration + Insured.age + Car.age + Region + Years.noclaims +
Credit.score + Marital, data = auto_data)
summary(model)
```

```
> summary(model)

Call:
lm(formula = log(AMT_Claim) ~ Duration + Insured.age + Car.age +
    Region + Years.noclaims + Credit.score + Marital, data = auto_data)

Residuals:
    Min      1Q  Median      3Q     Max
-6.5112 -0.8054  0.0630  0.8576  3.1158

Coefficients:
                 Estimate Std. Error t value Pr(>|t|)
(Intercept)     8.7017027  0.7409141  11.745  < 2e-16 ***
Duration        0.0029451  0.0012477   2.360  0.01864 *
Insured.age     0.0130155  0.0070043   1.858  0.06374 .
Car.age        -0.0346781  0.0154444  -2.245  0.02519 *
RegionUrban     0.0710659  0.1490633   0.477  0.63375
Years.noclaims -0.0223778  0.0067852  -3.298  0.00104 **
Credit.score   -0.0029323  0.0007097  -4.132 4.23e-05 ***
MaritalSingle   0.0386834  0.1255646   0.308  0.75816
---
Signif. codes:  0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1

Residual standard error: 1.284 on 492 degrees of freedom
Multiple R-squared:  0.1075, Adjusted R-squared:  0.09478
F-statistic: 8.464 on 7 and 492 DF,  p-value: 8.517e-10
```

**(ii)**

No solutions deemed sufficient were available.

> [!quote]- Original answer (French)
>
> **(i)**
>
> On doit changer en facteur les variables à charactères
>
> ```r
> auto_data$Region <- as.factor(auto_data$Region)
> auto_data$Marital <- as.factor(auto_data$Marital)
> auto_data$Insured.sex <- as.factor(auto_data$Insured.sex)
> auto_data$Car.use <- as.factor(auto_data$Car.use)
> model <- lm(log(AMT_Claim) ~ Duration + Insured.age + Car.age + Region + Years.noclaims +
> Credit.score + Marital, data = auto_data)
> summary(model)
> ```
>
> ```
> > summary(model)
>
> Call:
> lm(formula = log(AMT_Claim) ~ Duration + Insured.age + Car.age +
>     Region + Years.noclaims + Credit.score + Marital, data = auto_data)
>
> Residuals:
>     Min      1Q  Median      3Q     Max
> -6.5112 -0.8054  0.0630  0.8576  3.1158
>
> Coefficients:
>                  Estimate Std. Error t value Pr(>|t|)
> (Intercept)     8.7017027  0.7409141  11.745  < 2e-16 ***
> Duration        0.0029451  0.0012477   2.360  0.01864 *
> Insured.age     0.0130155  0.0070043   1.858  0.06374 .
> Car.age        -0.0346781  0.0154444  -2.245  0.02519 *
> RegionUrban     0.0710659  0.1490633   0.477  0.63375
> Years.noclaims -0.0223778  0.0067852  -3.298  0.00104 **
> Credit.score   -0.0029323  0.0007097  -4.132 4.23e-05 ***
> MaritalSingle   0.0386834  0.1255646   0.308  0.75816
> ---
> Signif. codes:  0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
>
> Residual standard error: 1.284 on 492 degrees of freedom
> Multiple R-squared:  0.1075, Adjusted R-squared:  0.09478
> F-statistic: 8.464 on 7 and 492 DF,  p-value: 8.517e-10
> ```
>
> **(ii)**
>
> No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to (ii). Its figures are computed from the question's own data, not typed.*

**(ii)**

To: Amanda

Drivers with higher credit scores have smaller claims, with the other predictors held constant. Each extra point lowers the expected claim by about 0.29%, and 100 points by about 25%. The output gives strong evidence that this effect isn't chance.

*Where the figures come from: the model is for the log of the claim, so a coefficient b multiplies the claim by e^b for each point. The output in (i) gives b = -0.0029323 for Credit.score.*

## Part b (5 points)

Amanda inquires whether there is statistical evidence to support that the true coefficient for Years.noclaims is less than -0.01.

**(i)** Conduct an appropriate analysis at the 0.05 significance level in R. Please copy your code and output in the textbox in Brightspace to provide your answer.

**(ii)** Write a memo (maximum 100 words) to Amanda. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

**(i)**

```r
(beta <- coef(model)["Years.noclaims"])
(stderror <- summary(model)$coefficients["Years.noclaims", "Std. Error"])
(z <- (beta - (-0.01)) / stderror)
(p_value <- pnorm(z))
```

```
> (beta <- coef(model)["Years.noclaims"])
Years.noclaims
   -0.02237777
> (stderror <- summary(model)$coefficients["Years.noclaims", "Std. Error"])
[1] 0.006785175
> (z <- (beta - (-0.01)) / stderror)
Years.noclaims
     -1.824238
> (p_value <- pnorm(z))
Years.noclaims
    0.03405806
```

**(ii)**

Hello Amanda, the analysis of the model indicates that the coefficient associated with Years.noclaims is significantly less than -0,01 (estimated value: -0,0152 ; standard error: 0,0038 ; p-value = 0,0341). Since the p-value is below the 5 % threshold, we can reject the null hypothesis that the variable is not significant. We can conclude that a higher number of years without claims reduces the predicted amount of future claims.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The memo's estimate and standard error (-0,0152 and 0,0038) aren't the ones in the output, which are -0.0224 and 0.0068. The p-value of 0.0341 is right.
> - The null hypothesis is that the coefficient is -0.01 or more. It isn't that the variable has no effect. Rejecting it is evidence that the coefficient is below -0.01.

> [!quote]- Original answer (French)
>
> **(i)**
>
> ```r
> (beta <- coef(model)["Years.noclaims"])
> (stderror <- summary(model)$coefficients["Years.noclaims", "Std. Error"])
> (z <- (beta - (-0.01)) / stderror)
> (p_value <- pnorm(z))
> ```
>
> ```
> > (beta <- coef(model)["Years.noclaims"])
> Years.noclaims
>    -0.02237777
> > (stderror <- summary(model)$coefficients["Years.noclaims", "Std. Error"])
> [1] 0.006785175
> > (z <- (beta - (-0.01)) / stderror)
> Years.noclaims
>      -1.824238
> > (p_value <- pnorm(z))
> Years.noclaims
>     0.03405806
> ```
>
> **(ii)**
>
> Bonjour Amanda, l'analyse du modèle nous indique que le coefficient associé à Years.noclaims est significativement inférieur à -0,01 (valeur estimée : -0,0152 ; erreur standard : 0,0038 ; p-valeur = 0,0341). Le p-valeur étant inférieur au seuil de 5 % nous pouvons rejeter l'hypothèse nulle que la variable n'est pas significative. On peut conclure qu'un plus grand nombre d'années sans réclamations réduit le montant des réclamations futur prédit.

## Part c (4 points)

Consider a policyholder, Policyholder1, whose profile was not included in the development of the Poisson regression model.

Using his profile information below, calculate a 90% prediction interval in R for the claim size. Please copy your code and output in the textbox in Brightspace.

Policyholder1 &lt;- data.frame(Duration = 366, Insured.age = 37, Car.age = 5, Region =

as.factor("Urban"),Years.noclaims = 10, Credit.score = 769, Marital = as.factor("Married"))

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

```r
Policyholder1 <- data.frame(Duration = 366, Insured.age = 37, Car.age = 5, Region =
                              as.factor("Urban"),Years.noclaims = 10, Credit.score = 769, Marital = as.factor("Married"))
pred_log <- predict(model, newdata = Policyholder1, interval = "prediction", level = 0.90)
(pred_dollar <- exp(pred_log)
```

```
> (pred_dollar <- exp(pred_log))
       fit      lwr      upr
1 2164.904 259.1206 18087.36
```

## Part d (6 points)

Amanda has requested an analysis to determine if the current model can be simplified by removing redundant predictors.

**(i)** Perform backward selection using the Akaike information criterion (AIC) in R as the selection criterion. Please copy your R code and output in the textbox in Brightspace.

**(ii)** Write an email to Amanda (maximum 150 words) that reports the resulting model and highlights the significance of the remaining predictors. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

**(i)**

```r
(model_aic <- step(model, direction = "backward", trace = TRUE))
summary(model_aic)
```

```
> (model_aic <- step(model, direction = "backward", trace = TRUE))
Start:  AIC=257.93
log(AMT_Claim) ~ Duration + Insured.age + Car.age + Region +
    Years.noclaims + Credit.score + Marital

                 Df Sum of Sq    RSS    AIC
- Marital         1    0.1565 811.31 256.02
- Region          1    0.3747 811.53 256.16
<none>                        811.16 257.93
- Insured.age     1    5.6929 816.85 259.42
- Car.age         1    8.3121 819.47 261.02
- Duration        1    9.1861 820.34 261.56
- Years.noclaims  1   17.9329 829.09 266.86
- Credit.score    1   28.1467 839.30 272.98

Step:  AIC=256.02
log(AMT_Claim) ~ Duration + Insured.age + Car.age + Region +
    Years.noclaims + Credit.score

                 Df Sum of Sq    RSS    AIC
- Region          1    0.4026 811.72 254.27
<none>                        811.31 256.02
- Insured.age     1    5.5589 816.87 257.44
- Car.age         1    8.1972 819.51 259.05
- Duration        1    9.3226 820.64 259.74
- Years.noclaims  1   18.2185 829.53 265.13
- Credit.score    1   28.7962 840.11 271.46

Step:  AIC=254.27
log(AMT_Claim) ~ Duration + Insured.age + Car.age + Years.noclaims +
    Credit.score

                 Df Sum of Sq    RSS    AIC
<none>                        811.72 254.27
- Insured.age     1    5.8435 817.56 255.86
- Car.age         1    8.4607 820.18 257.45
- Duration        1    9.9538 821.67 258.37
- Years.noclaims  1   19.0659 830.78 263.88
- Credit.score    1   29.2266 840.94 269.96

Call:
lm(formula = log(AMT_Claim) ~ Duration + Insured.age + Car.age +
    Years.noclaims + Credit.score, data = auto_data)

Coefficients:
   (Intercept)        Duration     Insured.age         Car.age
Years.noclaims    Credit.score
      8.780205        0.003039        0.013073       -0.034840
-0.022884       -0.002971

> summary(model_aic)

Call:
lm(formula = log(AMT_Claim) ~ Duration + Insured.age + Car.age +
    Years.noclaims + Credit.score, data = auto_data)

Residuals:
    Min      1Q  Median      3Q     Max
-6.5151 -0.8076  0.0778  0.8587  3.1190

Coefficients:
                 Estimate Std. Error t value Pr(>|t|)
(Intercept)     8.7802049  0.7259687  12.094  < 2e-16 ***
Duration        0.0030391  0.0012348   2.461 0.014186 *
Insured.age     0.0130727  0.0069321   1.886 0.059907 .
Car.age        -0.0348401  0.0153537  -2.269 0.023689 *
Years.noclaims -0.0228836  0.0067179  -3.406 0.000712 ***
Credit.score   -0.0029709  0.0007044  -4.217 2.94e-05 ***
---
Signif. codes:  0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1

Residual standard error: 1.282 on 494 degrees of freedom
Multiple R-squared:  0.1069, Adjusted R-squared:  0.09783
F-statistic: 11.82 on 5 and 494 DF,  p-value: 8.128e-11
```

**(ii)**

To: Amanda

From: ACIA-C exam candidate

Subject: Backward selection by AIC

Hello Amanda,

I performed a backward selection using the Akaike information criterion (AIC) in order to simplify the model as you had requested. The final model selected includes five variables: Duration, Insured.age, Car.age, Years.noclaims and Credit.score. The variables Region and Marital were removed because they did not improve the explanatory power of our model enough.

In this new model, four of the five remaining variables are statistically significant at the 5 % level: Duration(p = 0,014), Car.age (p = 0,024), Years.noclaims (p= 0,0007) and Credit.score (p&lt; 0,001). The model is now simpler; after removing variables, we obtain an AIC of 254,27 instead of 257,93 without having lost predictive power.

Do not hesitate to write to me if you have any additional questions.

Regards,

ACIA-C exam candidate

> [!quote]- Original answer (French)
>
> **(i)**
>
> ```r
> (model_aic <- step(model, direction = "backward", trace = TRUE))
> summary(model_aic)
> ```
>
> ```
> > (model_aic <- step(model, direction = "backward", trace = TRUE))
> Start:  AIC=257.93
> log(AMT_Claim) ~ Duration + Insured.age + Car.age + Region +
>     Years.noclaims + Credit.score + Marital
>
>                  Df Sum of Sq    RSS    AIC
> - Marital         1    0.1565 811.31 256.02
> - Region          1    0.3747 811.53 256.16
> <none>                        811.16 257.93
> - Insured.age     1    5.6929 816.85 259.42
> - Car.age         1    8.3121 819.47 261.02
> - Duration        1    9.1861 820.34 261.56
> - Years.noclaims  1   17.9329 829.09 266.86
> - Credit.score    1   28.1467 839.30 272.98
>
> Step:  AIC=256.02
> log(AMT_Claim) ~ Duration + Insured.age + Car.age + Region +
>     Years.noclaims + Credit.score
>
>                  Df Sum of Sq    RSS    AIC
> - Region          1    0.4026 811.72 254.27
> <none>                        811.31 256.02
> - Insured.age     1    5.5589 816.87 257.44
> - Car.age         1    8.1972 819.51 259.05
> - Duration        1    9.3226 820.64 259.74
> - Years.noclaims  1   18.2185 829.53 265.13
> - Credit.score    1   28.7962 840.11 271.46
>
> Step:  AIC=254.27
> log(AMT_Claim) ~ Duration + Insured.age + Car.age + Years.noclaims +
>     Credit.score
>
>                  Df Sum of Sq    RSS    AIC
> <none>                        811.72 254.27
> - Insured.age     1    5.8435 817.56 255.86
> - Car.age         1    8.4607 820.18 257.45
> - Duration        1    9.9538 821.67 258.37
> - Years.noclaims  1   19.0659 830.78 263.88
> - Credit.score    1   29.2266 840.94 269.96
>
> Call:
> lm(formula = log(AMT_Claim) ~ Duration + Insured.age + Car.age +
>     Years.noclaims + Credit.score, data = auto_data)
>
> Coefficients:
>    (Intercept)        Duration     Insured.age         Car.age
> Years.noclaims    Credit.score
>       8.780205        0.003039        0.013073       -0.034840
> -0.022884       -0.002971
>
> > summary(model_aic)
>
> Call:
> lm(formula = log(AMT_Claim) ~ Duration + Insured.age + Car.age +
>     Years.noclaims + Credit.score, data = auto_data)
>
> Residuals:
>     Min      1Q  Median      3Q     Max
> -6.5151 -0.8076  0.0778  0.8587  3.1190
>
> Coefficients:
>                  Estimate Std. Error t value Pr(>|t|)
> (Intercept)     8.7802049  0.7259687  12.094  < 2e-16 ***
> Duration        0.0030391  0.0012348   2.461 0.014186 *
> Insured.age     0.0130727  0.0069321   1.886 0.059907 .
> Car.age        -0.0348401  0.0153537  -2.269 0.023689 *
> Years.noclaims -0.0228836  0.0067179  -3.406 0.000712 ***
> Credit.score   -0.0029709  0.0007044  -4.217 2.94e-05 ***
> ---
> Signif. codes:  0 '***' 0.001 '**' 0.01 '*' 0.05 '.' 0.1 ' ' 1
>
> Residual standard error: 1.282 on 494 degrees of freedom
> Multiple R-squared:  0.1069, Adjusted R-squared:  0.09783
> F-statistic: 11.82 on 5 and 494 DF,  p-value: 8.128e-11
> ```
>
> **(ii)**
>
> À : Amanda
>
> De : Candidat à l'examen AICA-C
>
> Objet : Sélection descendante par AIC
>
> Bonjour Amanda,
>
> J'ai effectué une sélection descendante en utilisant le critère d'information d'Akaike (AIC) afin de simplifier le modèle comme vous aviez demandeze. Le modèle final retenu inclut cinq variables: Duration, Insured.age, Car.age, Years.noclaims et Credit.score. Les variables Region et Marital ont été retirées car elles n'amélioraient pas assez le pouvoir explicatif de notre modèle.
>
> Dans ce nouveau modèle, quatre des cinq variables restantes sont statistiquement significatives au seuil de 5 % : Duration(p = 0,014), Car.age (p = 0,024), Years.noclaims (p= 0,0007) et Credit.score (p&lt; 0,001). Le modèle est maintenant plus simple après avoir retiré des variables nous obtenons un AIC de 254,27 au lieu de 257,93 sans avoir perdu de pouvoir prédictif.
>
> N'hésitez pas à m'écrire si vous avez des questions supplémentaires.
>
> Cordialement,
>
> Candidat à l'examen AICA-C

## Part e (5 points)

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2025s-q4-11.png)

backward selection.

Please use the textbox in Brightspace to indicate your answer to the following questions.

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2025s-q4-12.png)

Brightspace to provide your answer.

**(ii)** Write a memo (maximum 150 words) to your peer explaining two general factors considered in variable

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2025s-q4-13.png)

the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

**(i)**

No, R^2 is not an adequate criterion for variable selection. It measures the proportion of the variance of the variable explained by the model, but it does not penalize the model for its complexity, so adding variables will always increase R^2 and this will favour more complex models. The AIC makes it possible to find a balance between the quality of the prediction and complexity.

**(ii)**

Hello,

When selecting variables for a regression model, two factors are considered: the quality of the model and its complexity (i.e., the number of variables). The problem with R^2 is that it does not penalize the model for its complexity, so adding variables will always increase R^2 and this will favour more complex models. The AIC makes it possible to find a balance between the quality of the prediction and complexity. It penalizes models with more variables.

> [!quote]- Original answer (French)
>
> **(i)**
>
> Non, le R^2 n'est pas un critère adéquat pour la sélection de variables. Il mesure la proportion de la variance de la variable expliquée par le modèle mais il ne pénalise pas le modèle pour sa complexité donc ajouter des variables va toujours augmenter le R^2 et cela va venir avantager les modèles plus complexes. L'AIC permet de trouver un équilibre entre la qualité de la prédiction et la complexité.
>
> **(ii)**
>
> Bonjour,
>
> Lors de la sélection de variables pour un modèle de régression, on considère deux facteurs : la qualité du modèle et sa complexité (soit le nombre de variables). Le problème du R^2 est qu'il ne pénalise pas le modèle pour sa complexité donc ajouter des variables va toujours venir augmenter le R^2 et cela va venir avantager les modèles plus complexes. L'AIC permet de trouver un équilibre entre la qualité de la prédiction et la complexité. Il vient pénaliser les modèles avec plus de variables.
