---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:f65d28cd8c9ead016bba2c748c65c727507d7f482d1889a5b6f19cb8dfda2747
  sources:
    - "Orloff & Bloom, MIT OCW 18.05 (Spring 2022), Reading 7b: Covariance and Correlation, correlation definition and Properties 1-3 (-1 <= rho <= 1; rho = +/-1 iff Y = aX + b) p.5; Ex. 2 zero covariance with Y = X^2 p.3, sha256:71f8a7b5f3b2233de2e8722ec1372f5704195efc2a6fb72c50c8ef505f92c4dc — https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class07-prep-b.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Covariance and Correlation, cor(a + bX, c + dY) = cor(X,Y) if bd > 0 and -cor(X,Y) if bd < 0; independent implies uncorrelated, HTML fetched 2026-12-19, sha256:23ef4758146296b9865ca3f82f0e849934a667dcc8643afaa28147ad146feef7 — https://www.randomservices.org/random/expect/Covariance.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Random Samples, Sample Correlation and Regression, sample covariance with 1/(n-1) and r = s(x,y)/(s(x)s(y)), HTML fetched 2026-12-19, sha256:1009a5a6a129ee5592aed6c2b914973ae82bb7e7685c477c4c205dbe47fd7072 — https://www.randomservices.org/random/sample/Covariance.html"
    - "SOA Probability Exam (Exam P) syllabus, November 2026, Topic 3 Multivariate Random Variables (23-30%), objective and outcomes a-i, PDF p.4, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "SOA Probability Exam (Exam P) syllabus, January 2027, Topic 3 e): covariance and correlation coefficient for discrete random variables only, p.4; readings pp.5-7, sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf"
    - "SOA Exam P sample questions, May 2026, full-text search: no sample correlation, sha256:91e8823b1b5b9ba903af0802641e2e58f3be315b24d41f218b39dc6f7e41bbe1 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-questions.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Covariance and Correlation: cor(a + bX, Y) = ±cor(X, Y), + for b > 0 and − for b < 0, read 2027-01-02, sha256:23ef4758146296b9865ca3f82f0e849934a667dcc8643afaa28147ad146feef7 — https://www.randomservices.org/random/expect/Covariance.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Correlation Coefficient.md
---

![[Media/Figures/Correlation_Coefficient.svg|340]]

The **Correlation Coefficient** $\rho(X, Y)$ of two [[Random Variable|random variables]] $X$ and $Y$ is a measure of the strength and direction of the linear relationship between them, on a scale from $-1$ to 1. It is the [[Covariance|covariance]] divided by the product of the [[Standard Deviation|standard deviations]]:

> $$\rho(X, Y) = \frac{\text{Cov}(X, Y)}{\sigma_X\,\sigma_Y}$$

- $\sigma_X = \sqrt{\text{Var}(X)}$ and $\sigma_Y = \sqrt{\text{Var}(Y)}$ are the standard deviations.
- $-1 \le \rho(X, Y) \le 1$, with $\rho = \pm 1$ exactly when $Y = a + bX$ for constants $a$ and $b \ne 0$.

[[Independent Random Variables|Independent random variables]] have covariance 0, so their correlation coefficient is 0.

> [!example]- A policyholder's numbers of auto claims $X$ and home claims $Y$ in a year have $\text{Var}(X) = 0.24$, $\text{Var}(Y) = 0.53$ and $\text{Cov}(X, Y) = 0.12$. What is $\rho(X, Y)$? {Example}
> - The standard deviations are $\sigma_X = \sqrt{0.24} = 0.490$ and $\sigma_Y = \sqrt{0.53} = 0.728$.
> - $\rho(X, Y) = \frac{0.12}{(0.490)(0.728)}$, which is 0.336.
> - The two counts have a moderate positive linear relationship.

## Covariance from the correlation coefficient

Solving the definition for the covariance gives

> $$\text{Cov}(X, Y) = \rho(X, Y)\,\sigma_X\,\sigma_Y$$

> [!example]- Two losses have standard deviations 30 and 40 and correlation coefficient 0.25. What is the standard deviation of their total? {Example}
> - The covariance is $(0.25)(30)(40) = 300$.
> - By the [[Covariance#Variance of a sum|variance of a sum]], the variance of the total is $900 + 1{,}600 + 600$, which is 3,100.
> - The standard deviation is $\sqrt{3{,}100} = 55.68$.

> [!trap] Variances in the denominator
> The denominator is the product of the standard deviations, not of the variances. For the auto and home claims, $\frac{0.12}{(0.24)(0.53)} = 0.943$, which overstates the relationship almost threefold.

## Correlation of linear functions

For constants $a$, $b$, $c$ and $d$ with $a$ and $c$ not 0, changing the units or the origin of $X$ or $Y$ changes the correlation coefficient at most in sign:

> $$
> \begin{aligned}
> & \rho(aX + b,\ cY + d) \\
> & \quad = \text{sign}(ac)\,\rho(X, Y)
> \end{aligned}
> $$

- $\text{sign}(ac)$ is 1 when $a$ and $c$ have the same sign, and $-1$ when they differ.

> [!example]- What is the correlation coefficient of the auto cost $10X$ and the home cost $5Y$? {Example}
> Each auto claim costs 10 and each home claim costs 5.
>
> > [!answer]-
> > - The covariance becomes $(10)(5)(0.12) = 6$.
> > - The standard deviations become $10(0.490) = 4.90$ and $5(0.728) = 3.64$.
> > - $\rho = \frac{6}{(4.90)(3.64)} = 0.336$, the same as for the counts.

## On other exams

### The sample correlation coefficient

For $n$ observed pairs $(x_i, y_i)$ with means $\bar{x}$ and $\bar{y}$, the sample correlation coefficient is

> $$
> r = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\sum (x_i - \bar{x})^2 \sum (y_i - \bar{y})^2}}
> $$

$|r|$ is close to 1 only when the points lie close to a straight line. Points on a tight curve can still have $r$ near 0.

> [!example]- The points $(-1, 1)$, $(0, 0)$ and $(1, 1)$ lie exactly on $y = x^2$. What is their sample correlation coefficient? {Example}
> - The means are $\bar{x} = 0$ and $\bar{y} = \frac{2}{3}$.
> - The products of deviations are $(-1)(\frac{1}{3})$, $(0)(-\frac{2}{3})$ and $(1)(\frac{1}{3})$, which add to 0.
> - $r = 0$, although $y$ is determined by $x$.
