---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e75b801a97df956725f09cdac344e1d5147a561282ae7f6d6a19327290e96583
  sources:
    - "Bradley, Hax and Magnanti, Applied Mathematical Programming (MIT), chapter 1, sha256:b3021d306933bb61b4b7fc3872063f64c717e81b3a0867bd1eced8749a12ef12 — https://web.mit.edu/15.053/www/AMP-Chapter-01.pdf"
    - "SOA, CP 311 Curated Past Exam Solutions, pp. 87-92 (simulation of a loan) and 26-29 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf"
    - "SOA, CP 311 Model Solutions, November 2025, pp. 14-16 (weaknesses of a simulation), sha256:9d2fcea85d73fc588c17151893b1ed2d0563be9c192b51681d7d4709814a512a — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp311-solutions.pdf"
    - "MIT OpenCourseWare 15.060, Data, Models, and Decisions, Fall 2014, lecture summaries, sha256:9ee71bcdb65ea15ecc8e0f496f3e9815fe35aa08cd4aa35e9ac34091eb881f3c — https://ocw.mit.edu/courses/15-060-data-models-and-decisions-fall-2014/pages/lecture-summaries/"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Simulation Modeling.md
---

**Simulation Modeling** is the estimation of an uncertain result by drawing its random inputs many times and computing the result for each draw. Each draw is a **trial**. Together, the trials approximate the distribution of the result, so they show its spread and its chance of a loss as well as its average.

Simulation is used when the result depends on several random inputs, or on them in a way too complicated to solve by formula. It takes five steps:

1. Write the result as a formula in its inputs.
2. Choose a distribution for each uncertain input.
3. Draw a value of each input and compute the result.
4. Repeat for many trials.
5. Read the average, the spread and the percentiles off the results.

## Drawing the inputs

Each draw starts from a random number $u$ that is uniform between 0 and 1. For a discrete input, add up the probabilities in order, and take the first value whose cumulative probability is at least $u$. For a normal input, turn $u$ into a standard normal value $z$ and compute

> $$x = \mu + \sigma z$$

- $\mu$ and $\sigma$ are the mean and standard deviation of the input.
- $z$ is the point that a standard normal variable falls below with probability $u$.

The [[Inversion Method]] covers other distributions.

> [!example]- What is the profit in this one trial of a product launch? {Example}
> Profit in millions is the number of units sold, times the margin per unit, less a fixed cost of $\$10$ million. The margin is normal with a mean of $\$5$ and a standard deviation of $\$1$. The random number for sales is $u = 0.62$, and for the margin $z = -1.2$.
>
> | Units sold (millions) | Probability | Cumulative probability |
> | --- | ---: | ---: |
> | 2 | 0.30 | 0.30 |
> | 3 | 0.50 | 0.80 |
> | 4 | 0.20 | 1.00 |
>
> > [!answer]-
> > - The first cumulative probability of at least $0.62$ is $0.80$, so sales are 3 million units.
> > - The margin is $5 + 1(-1.2) = \$3.80$.
> > - The profit is $3(3.80) - 10 = \$1.4$ million.

## Reading the results

- The **average** estimates the expected result.
- The **standard deviation** measures the spread.
- The share of trials below zero estimates the **probability of a loss**.
- A low percentile, such as the 5th, shows how bad an unusual year could be. The average of the trials below it shows how bad such years are when they come.

The average of $n$ trials is itself an estimate. Its 95% [[Confidence Interval|confidence interval]] is

> $$\bar{x} \pm 1.96\,\frac{s}{\sqrt{n}}$$

- $\bar{x}$ and $s$ are the average and standard deviation of the trials.

Halving the width of the interval takes four times as many trials.

> [!example]- Should the firm launch the product after seeing these results? {Example}
> The launch above was simulated $10{,}000$ times. The average profit was $\$4.49$ million and the standard deviation $\$4.62$ million. There was a loss in $1{,}755$ trials. The 5th percentile was a loss of $\$1.98$ million.
>
> > [!answer]-
> > - The 95% interval for the expected profit is $4.49 \pm 1.96(4.62/100)$, or $\$4.40$ to $\$4.58$ million.
> > - The probability of a loss is about $17.6\%$.
> > - In one year out of twenty, the loss is $\$1.98$ million or worse.
> > - The expected profit is clearly positive. The launch is right if the firm can accept a loss about one time in six, which is a question for its [[Risk Appetite|risk appetite]].

## Weaknesses and how to fix them

| Weakness | Repair |
| --- | --- |
| Too few trials | Run more, and report the confidence interval |
| Inputs drawn as if [[Independent Random Variables|independent]] when they move together | Draw them with their [[Correlation|correlation]] |
| Trend or season ignored | Build it into the input's mean |
| A distribution that can't produce values already seen | Choose one whose range covers them |
| Impossible values, such as a negative price | Set a floor, or choose a distribution that stays positive |

> [!example]- Why is a binomial distribution with 10 trials wrong for this claim count? {Example}
> A model draws the yearly number of large claims from a [[Binomial Distribution|binomial distribution]] with $n = 10$. Last year there were 11 large claims.
>
> > [!answer]-
> > - The binomial count can't exceed $n$, so the model gives 11 claims a probability of zero.
> > - It therefore understates the chance of a bad year.
> > - A [[Poisson Distribution|Poisson]] or [[Negative Binomial Distribution|negative binomial]] distribution has no upper limit.
> > - The negative binomial suits counts whose variance is larger than their mean.

> [!trap] Deciding on the average alone
> Two projects with the same average can have very different chances of a loss. Compare the whole distributions, and check them against how much loss the firm can bear.
