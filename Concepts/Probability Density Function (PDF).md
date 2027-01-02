---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:ef55dfa0eb7fa78fdfc25d899937f304682d4294b9944ec55d008abe86a6c3bf
  sources:
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL), §2.2 densities, Def. 2.2, Thm 2.1 dF/dx = f, density not a probability, PDF pp.68-69 (printed 60-61), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Siegrist (randomservices.org), 3.2 Continuous Distributions, PDF definition f >= 0, integral 1, P(A) = integral over A; single points probability 0, sha256:a6b8f96ad2620d57282798c6fc697c4a604cbd64cdd2407b61e97864aeccc4df — https://www.randomservices.org/random/dist/Continuous.html"
    - "Siegrist (randomservices.org), 3.6 Distribution and Quantile Functions, f(x) = F'(x) where f is continuous, sha256:50c869a04cf2c1fdbb4816de5a7a594436951d2e00cadfa069d12a10d6bd7173 — https://www.randomservices.org/random/dist/CDF.html"
    - "SOA Probability Exam syllabus, November 2026, Topic 2 Univariate Random Variables, learning outcomes a)-f), PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 3.2 Continuous Distributions: f: S → [0, ∞) with ∫ f = 1 is a probability density function, read 2027-01-02, sha256:a6b8f96ad2620d57282798c6fc697c4a604cbd64cdd2407b61e97864aeccc4df — https://www.randomservices.org/random/dist/Continuous.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Probability Density Function (PDF).md
---

![[Media/Figures/Probability_Density_Function_PDF.svg|340]]

> [!why] What a density is for
> A density is for quantities that can take any value in a range, such as the time you wait for a bus. A die has six results, so you can give each one its own probability. A wait has too many possible values for that, and the probability of waiting exactly 5 minutes, to the smallest fraction of a second, is 0. A density gives probabilities to ranges instead, such as a wait between 5 and 10 minutes.

A **Probability Density Function (PDF)** is a function $f(x)$ that describes how the [[Probability|probability]] of a [[Continuous Random Variable|continuous random variable]] $X$ is spread along the real line. The probability that $X$ falls between $a$ and $b$ is the area under $f$ over that interval:

> $$P(a \leq X \leq b) = \int_a^b f(x)\,dx$$

A single value has probability $P(X = x) = 0$, so including or excluding an endpoint changes nothing.

> [!example]- A loss ratio $X$ has density $f(x) = 3x^2$ for $0 \leq x \leq 1$. What is $P(X > 0.5)$? {Example}
> - The density is 0 above 1, so the area runs from 0.5 to the end of the support, 1.
> - The probability is the integral of the density over that interval:
>
> $$
> \begin{aligned}
> P(X > 0.5) &= \int_{0.5}^{1} 3x^2\,dx \\
> &= 1 - 0.125 \\
> &= 0.875
> \end{aligned}
> $$

## Requirements of a density

A function $f$ is a density when it is never negative, so for every $x$

> $$f(x) \geq 0$$

and when the total area under it is

> $$\int_{-\infty}^{\infty} f(x)\,dx = 1$$

- $f(x) = 0$ outside the support of $X$, the set of values $X$ can take, so the integral runs over the support only.

A density given up to a constant, $f(x) = c\,g(x)$, is completed by solving this equation for $c$.

> [!example]- A claim size $X$, in thousands, has density $f(x) = c\,x(3 - x)$ for $0 < x < 3$. What is $c$, and what is $P(X \leq 1)$? {Example}
> - The total area must be 1:
>
> $$
> \begin{aligned}
> 1 &= \int_0^3 c\,x(3 - x)\,dx \\
> &= c\left[\frac{3x^2}{2} - \frac{x^3}{3}\right]_0^3 \\
> &= 4.5c
> \end{aligned}
> $$
>
> - So $c = \frac{2}{9}$.
> - The probability is the area from 0 to 1:
>
> $$
> \begin{aligned}
> P(X \leq 1) &= \int_0^1 \tfrac{2}{9}x(3 - x)\,dx \\
> &= \tfrac{2}{9}\left(\tfrac{3}{2} - \tfrac{1}{3}\right) \\
> &= \tfrac{7}{27} \approx 0.259
> \end{aligned}
> $$

## Densities defined in pieces

When a density is defined by one formula $f_1$ below a break $c$ and another $f_2$ above it, the probability of an interval that crosses the break is

> $$P(a \leq X \leq b) = \int_a^c f_1(x)\,dx + \int_c^b f_2(x)\,dx$$

- $a < c < b$.

> [!example]- The time $X$ to settle a claim, in years, has density $f(x) = \frac{2}{3}x$ for $0 < x \leq 1$ and $f(x) = \frac{2}{3}$ for $1 < x \leq 2$. What is $P(0.5 < X < 1.5)$? {Example}
> - The interval crosses the break at 1, so it takes an area from each piece.
> - Below the break, the area is $\frac{1}{3}(1 - 0.25) = 0.25$, from $\int_{0.5}^{1} \frac{2}{3}x\,dx$.
> - Above the break, $\int_{1}^{1.5} \frac{2}{3}\,dx = \frac{1}{3}$.
> - The probability is $0.25 + \frac{1}{3} = \frac{7}{12} \approx 0.583$.

## The density and the CDF

The density is the slope of the [[Cumulative Distribution Function (CDF)|cumulative distribution function]] $F(x)$:

> $$f(x) = F'(x)$$

When a question gives the CDF, differentiate it to get the density.

> [!example]- A loss $X$ has CDF $F(x) = 1 - (1 + x)e^{-x}$ for $x \geq 0$. What is its density? {Example}
> - Differentiating with the product rule gives $f(x) = -e^{-x} + (1 + x)e^{-x}$.
> - The density is $f(x) = x\,e^{-x}$ for $x \geq 0$.

> [!trap] Reading the height as a probability
> A density is a probability per unit of $x$, so it can exceed 1: a uniform density on $(0, 0.5)$ is 2. Over a short interval of length $h$, $P(x < X < x + h) \approx f(x)\,h$. Only an area under $f$ is a probability.
