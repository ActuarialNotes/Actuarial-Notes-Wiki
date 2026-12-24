---
aliases:
  - Inferential Statistics
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ea9606d98ae8df8c02041bdc4939585747c4cd9f1ac485b1be54c02cd66393fe
  sources:
    - "Orloff and Bloom, Introduction to Statistics, 18.05 Class 10 prep, MIT OpenCourseWare (Spring 2022), pp.1-3, sha256:e410da384d1be284e55c35a8fc40547791ad67cbc84091a0f13ae00ab9b4810f — https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class10-prep-a.pdf"
    - "NIST/SEMATECH e-Handbook 7.1.3, tests, sha256:7267707db04600e59d80dd2f9a10bcacd8014c6648ff800c1073d3a1e57ff704 — https://www.itl.nist.gov/div898/handbook/prc/section1/prc13.htm"
    - "NIST/SEMATECH e-Handbook 7.1.4, intervals, sha256:c46b42028d5638f37399d3da235c7f0298f03582908e232de4d95c1afb743db1 — https://www.itl.nist.gov/div898/handbook/prc/section1/prc14.htm"
    - "NIST/SEMATECH e-Handbook 7.1.5, tests and intervals, sha256:c47982140c2f157f45186de6e73c1feeca4bfa069dcda04e7ce65bbe2a388bb1 — https://www.itl.nist.gov/div898/handbook/prc/section1/prc15.htm"
    - "Loss Data Analytics, model selection chapter, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Statistical Inference.md
---

**Statistical Inference** is the use of sample data to draw conclusions about the population or random process that produced the data. The process is described by a model with an unknown parameter $\theta$. The data $X_1, \ldots, X_n$ are treated as random, so every conclusion carries a statement of probability. Statistical inference has three main forms.

| Form | Question answered | Result |
|---|---|---|
| Point estimation | What is the best single value for $\theta$? | An [[Estimator|estimate]] $\hat{\theta}$ |
| Interval estimation | Which values of $\theta$ are plausible? | A [[Confidence Interval|confidence interval]] |
| Hypothesis testing | Do the data contradict a claimed value of $\theta$? | [[Hypothesis Testing|Reject or do not reject]] $H_0$ |

> [!example]- What does each form of inference say about the mean claim? {Example}
> A [[Random Sample|random sample]] of 100 claims has mean $\$5{,}200$. The population standard deviation is known to be $\$2{,}000$. The current rates assume a mean claim of $\$4{,}700$.
>
> > [!answer]-
> > - The point estimate of the mean claim $\mu$ is $\hat{\mu} = 5{,}200$.
> > - The standard error is $2{,}000/\sqrt{100} = 200$.
> > - The 95% confidence interval is $5{,}200 \pm 1.96(200)$, which is $4{,}808$ to $5{,}592$.
> > - The test of $H_0: \mu = 4{,}700$ has $z = (5{,}200 - 4{,}700)/200 = 2.5$. This is above 1.96, so $H_0$ is rejected at the 5% level in a two-sided test.

The interval and the test agree. A two-sided test at level $\alpha$ rejects a value of $\theta$ exactly when that value lies outside the $100(1-\alpha)\%$ confidence interval built from the same data.

## Sampling distributions

A **statistic** is anything computed from the data, such as the sample mean. A different sample would give a different value, and the [[Sampling Distribution|sampling distribution]] describes how the statistic varies from sample to sample. It supplies the standard error in the interval and the critical value in the test.

## Descriptive, inferential and predictive analysis

| Analysis | Aim | Insurance example |
|---|---|---|
| Descriptive | Summarize the data collected | The average claim in last year's file was $\$5{,}200$ |
| Inferential | Draw a conclusion about the process behind the data | The mean claim is above the $\$4{,}700$ in the rates |
| [[Predictive Analytics|Predictive]] | Forecast new observations | The claims of a policy written next year |

> [!trap] Giving the parameter a probability
> The true mean is fixed and the interval is random. A 95% confidence level means that about 95% of intervals built this way from repeated samples would contain the mean.
