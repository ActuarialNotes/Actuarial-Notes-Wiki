---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-28
  last_checked_by: agent:validate-v1
  content_hash: sha256:08ed93f80de6e9c9f0252a4a753549ded8be8f678edc18b0ddaa9a0c46027588
  sources:
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §5.1.1 Joint PMF, sum over R_XY = 1; P((X,Y) in A) = sum of P_XY over A; marginal PMFs by summing, HTML fetched 2026-12-19, sha256:1ef5f5f4c0bc086a2d3a4687102fd27b39321d932d9a87e062ddcb286a5ab801 — https://www.probabilitycourse.com/chapter5/5_1_1_joint_pmf.php"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §5.1.3 Conditioning and Independence, conditional PMF P_X|Y = P_XY/P_Y; independence gives product, HTML fetched 2026-12-19, sha256:150b7cd11102c665a7cf5bf0086fdcb1aae0fd06d5630615b454ef04d9135b79 — https://www.probabilitycourse.com/chapter5/5_1_3_conditioning_independence.php"
    - "Orloff & Bloom, MIT OCW 18.05 (Spring 2022), Reading 7a: Joint Distributions, Independence, §3.1 joint pmf properties 0 <= p <= 1 and double sum 1, p.2; §3.7 marginals as row and column sums, p.7, sha256:12cf136bbcbef819e1a2530cbfcf15ea06ae83ec4f9ce6c0f6186c87b01d09f4 — https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class07-prep-a.pdf"
    - "Frees et al., Loss Data Analytics (OpenActTexts), Ch. 5 Aggregate Loss Models, §5.1/5.3 collective risk model S_N = X_1 + ... + X_N, HTML fetched 2026-12-19, sha256:09489050a45e6eb2ee0d96804458eb22c936a61716227e08ad0398b9cba870d4 — https://openacttexts.github.io/Loss-Data-Analytics/ChapAggLossModels.html"
    - "SOA Probability Exam (Exam P) syllabus, November 2026, Topic 3 Multivariate Random Variables (23-30%), objective and outcomes a-i, PDF p.4, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "Siegrist (randomservices.org), Probability Measure, increasing property and Bonferroni's inequality: bounds on the probability of an intersection, sha256:381bc53d4a8e0bf0259a5ce1093eb2d759a56e205c38c362ddb3b1a03879c7e6 — https://www.randomservices.org/random/prob/Probability.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Joint Probability Function.md
---

![[Media/Figures/Joint_Probability_Function.svg|340]]

> [!why] What a joint probability function is for
> A joint probability function is for seeing how two random variables go together. Suppose 40% of households have two adults and 40% have two cars. The share with both could be anything from 0% to 40%, and the two separate figures can't tell you which. A joint probability function gives the probability of each pair of values, such as two adults and two cars.

A **Joint Probability Function** of discrete [[Random Variable|random variables]] $X$ and $Y$ gives the probability that $X = x$ and $Y = y$ at the same time:

> $$f(x, y) = P(X = x, Y = y)$$

Every value of $f(x, y)$ is at least 0, and the values over all pairs add to 1:

> $$\sum_x \sum_y f(x, y) = 1$$

The continuous counterpart is the [[Joint Probability Density Function|joint density]].

> [!idea] The idea
> Every probability about $X$ and $Y$ is a sum of values of their joint probability function.

Adding a row of the table gives a [[Marginal Probability Function|marginal probability]]. Dividing a row by its total gives a [[Conditional Probability Function|conditional probability function]].

> [!example]- $X$ and $Y$ are each 0 or 1, with $f(0, 0) = 0.5$, $f(0, 1) = 0.2$ and $f(1, 0) = 0.2$. What is $f(1, 1)$? {Example}
> - The four values add to 1.
> - $f(1, 1) = 1 - 0.5 - 0.2 - 0.2 = 0.1$.

## The probability of an event

The probability of an event about $X$ and $Y$ is

> $$P\big((X, Y) \in R\big) = \sum_{(x, y) \in R} f(x, y)$$

- $R$ is the set of pairs $(x, y)$ for which the event holds.

> [!example]- What is the probability of at least two claims in total? {Example}
> $X$ and $Y$ are the numbers of auto and home claims, with the joint probability function below.
>
> The joint probability function:
>
> | | $Y = 0$ | $Y = 1$ | $Y = 2$ |
> | --- | --- | --- | --- |
> | $X = 0$ | 0.30 | 0.15 | 0.05 |
> | $X = 1$ | 0.20 | 0.20 | 0.10 |
>
> > [!answer]-
> > - At least two claims in total means $x + y \ge 2$.
> > - The pairs are $(0, 2)$, $(1, 1)$ and $(1, 2)$.
> > - The probability is $0.05 + 0.20 + 0.10 = 0.35$.

## The distribution of a sum

The probability that $X + Y$ equals $s$ adds the pairs whose values add to $s$:

> $$P(X + Y = s) = \sum_x f(x, s - x)$$

An [[Aggregate Loss Model|aggregate loss]] is such a sum, with one term for each claim.

> [!example]- For the auto and home claims above, what is the probability of exactly two claims in total? {Example}
> - The pairs that add to 2 are $(0, 2)$ and $(1, 1)$.
> - $P(X + Y = 2) = 0.05 + 0.20 = 0.25$.

The distribution of a difference is found the same way: list every pair, and add the probabilities of the pairs whose values differ by $d$. For independent $X$ and $Y$, each pair's probability is the product $f(x, y) = P(X = x)\,P(Y = y)$.

## A joint probability function given by a formula

When $f(x, y)$ is a formula with an unknown constant, the constant makes the values over the support add to 1. Only the pairs in the support are added.

> [!example]- $f(x, y) = c(x + y)$ for $x$ and $y$ in $\{0, 1, 2\}$ with $x \le y$. What is $c$? {Example}
> - The pairs with $x \le y$ are $(0, 0)$, $(0, 1)$, $(0, 2)$, $(1, 1)$, $(1, 2)$ and $(2, 2)$.
> - Their values of $x + y$ add to $0 + 1 + 2 + 2 + 3 + 4 = 12$.
> - So $12c = 1$ and $c = \frac{1}{12}$.

> [!trap] Summing over the wrong support
> Summing $x + y$ over all nine pairs in the example gives 18 and the wrong $c = \frac{1}{18}$. Add only the pairs the support allows.

Counts of several categories, such as claims by type, have a joint probability function of their own, the [[Multivariate Distribution#The multinomial distribution|multinomial distribution]].
