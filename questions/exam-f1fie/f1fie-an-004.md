---
id: "f1fie-an-004"
exam: "Exam F1FIE"
topic: "Feynman-Kac Theorem"
learning_objective: "Mathematics, statistics and stochastic calculus"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Feynman-Kac+Theorem
  - Concepts/Risk-Neutral+Valuation
  - Concepts/Stochastic+Differential+Equation
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:855419cb621703c2d74c46d07870e5ad081e5c0c8e3f743c2e89f76e3a7b79f3
  sources:
    - "Black-Scholes Pricing and Hedging (Chapter 6) - Introduction to Stochastic Finance with Market Examples, Proposition 6.1, sha256:167696a4bbddc0a46390bb60e20e70fa3912df0a1ff520012d1405561eba3b38 — https://personal.ntu.edu.sg/nprivault/MA5182/black-scholes-pde.pdf"
    - "Martingale Approach to Pricing and Hedging (Chapter 7) - Introduction to Stochastic Finance with Market Examples, section 7.4, equations 7.21-7.25, sha256:2d96693eb19e6e0959f8df0d08fc07b916aca56ca5377ad5f3ee3f602503f0f6 — https://personal.ntu.edu.sg/nprivault/MA5182/martingale-pricing-hedging.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-004.md
---

The value $V(t,S)$ of a claim satisfies

$$\frac{\partial V}{\partial t} + 0.03\,S\,\frac{\partial V}{\partial S} + 0.03125\,S^2\,\frac{\partial^2 V}{\partial S^2} - 0.03\,V = 0$$

with $V(T,S) = \ln S$ at its maturity date $T$. The claim pays in dollars. The share price is now 80, and the claim matures in 1.5 years.

## Part a (2 points)

Use the Feynman-Kac theorem to write $V$ as an expected value. State the process that $S$ follows inside the expectation.

### Explanation

$$V(t,S) = E\!\left[e^{-0.03(T-t)}\ln S_T \,\middle|\, S_t = S\right], \qquad dS = 0.03\,S\,dt + 0.25\,S\,dW$$

- The factor on the first derivative gives the drift, ${}0.03\,S$.
- The factor on the second derivative is half the squared volatility, so $\sigma^2 = 0.0625$ and $\sigma = 0.25$.
- The factor on $V$ gives the discount rate, 3%.

## Part b (3 points)

Calculate the value of the claim today, to three decimal places.

### Answer

4.187

### Explanation

For geometric Brownian motion, $\ln S_T$ has a mean of $\ln S + (0.03 - 0.25^2/2)(T-t)$.

$$E[\ln S_T] = \ln 80 + (0.03 - 0.03125)(1.5) = 4.38203 - 0.00188 = 4.38015$$

$$V = e^{-0.03(1.5)}(4.38015) = 0.95600 \times 4.38015 = \mathbf{4.187}$$

**Common wrong entries**

- **4.232** uses a mean of $\ln S + 0.03(1.5)$, without the $-\sigma^2/2$ from Itō's lemma.
- **4.380** isn't discounted.

## Part c (2 points)

Show that your formula satisfies the differential equation.

### Explanation

Let $\tau = T - t$ and $V = e^{-0.03\tau}\left[\ln S - 0.00125\,\tau\right]$.

- $V_t = 0.03\,V + 0.00125\,e^{-0.03\tau}$, because $\partial\tau/\partial t = -1$.
- $S\,V_S = e^{-0.03\tau}$ and $S^2V_{SS} = -e^{-0.03\tau}$.

The left side is

$$0.03V + e^{-0.03\tau}\left(0.00125 + 0.03 - 0.03125\right) - 0.03V = 0$$

At $\tau = 0$ the formula gives $\ln S$, as required.

## Part d (2 points)

An analyst checks the value by simulation. The analyst's share prices grow at 8% a year, which is the share's expected return, and the payoffs are discounted at 3%. State the value the simulation will approach, and explain the difference.

### Explanation

The simulation approaches

$$e^{-0.045}\left[\ln 80 + (0.08 - 0.03125)(1.5)\right] = 4.259$$

which is 0.072 too high. The theorem's expectation belongs to the process whose drift is in the equation, ${}0.03\,S$. With a drift of ${}0.08\,S$ the simulation solves a different equation. The equation has the interest rate as its drift because the claim can be hedged with the share.

Source: Privault, *Black–Scholes Pricing and Hedging* ([lecture notes](https://personal.ntu.edu.sg/nprivault/MA5182/black-scholes-pde.pdf)) and *Martingale Approach to Pricing and Hedging* ([lecture notes](https://personal.ntu.edu.sg/nprivault/MA5182/martingale-pricing-hedging.pdf)), for the two approaches to one price. The claim and the figures are illustrative.
