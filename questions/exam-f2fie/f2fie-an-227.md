---
id: "f2fie-an-227"
exam: "Exam F2FIE"
topic: "Volatility Surface"
learning_objective: "Advanced option pricing"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Volatility+Surface
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:eca5b683cf300155941f9cac38c79ab7c5ddd2a476f3c5c36b93732a4c1e8a89
  sources:
    - "Gatheral and Jacquier, Arbitrage-free SVI volatility surfaces, sha256:d4f938b8b988dbd594160a791df5ef5dd9a1740287f26f6f8034258e3c21c7cc — https://arxiv.org/pdf/1204.0646"
    - "Haugh, The Black-Scholes Model, sha256:a84225df571d081f2eb2079d8e1160d51af50c72e4fd2c52f5073ac39d6884bb — http://www.columbia.edu/~mh2078/FoundationsFE/BlackScholes.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-227.md
---

An analyst builds a volatility surface from thin quotes on an index. Interest rates and dividends are zero, and the index is at 95.

| Quote | Value |
| :--- | ---: |
| Implied volatility, 3 months, strike 95 | 24.0% |
| Implied volatility, 6 months, strike 95 | 16.5% |
| Call price, 1 year, strike 90 | 8.40 |
| Call price, 1 year, strike 95 | 5.90 |
| Call price, 1 year, strike 100 | 3.30 |

## Part a (2 points)

Test the two implied volatilities for calendar arbitrage, and find the lowest six-month volatility that would pass.

### Answer

They fail, and the lowest volatility is 16.97%

### Explanation

Total variance $\sigma^2T$ can't fall as the expiry gets longer at the same strike relative to the forward.

- 3 months: ${}0.24^2(0.25) = 0.01440$
- 6 months: ${}0.165^2(0.5) = 0.01361$

The second is lower, so the quotes allow arbitrage. The limit is $\sqrt{0.0144/0.5} = 16.97\%$.

## Part b (3 points)

Test the three call prices, and describe a trade that would profit from any fault.

### Explanation

**Sample answer**

The prices should fall as the strike rises, which they do, and be convex in the strike. The butterfly costs ${}8.40 - 2(5.90) + 3.30 = -0.10$, which is negative, so they fail.

Buy one call at 90 and one at 100, and sell two at 95. The trader receives 0.10 today. At expiry the position is worth between 0 and 5 and never less than zero, so the 0.10 is free of risk before trading costs. A negative price here is the same as a negative risk-neutral probability around 95.

**What earns credit:** the convexity test with its figure, the correct trade, and a payoff that can't be negative.

## Part c (2 points)

The bid-ask spread on each one-year call is 0.20. Discuss whether the arbitrage is real, and what the analyst should do before using the surface.

### Explanation

**Sample answer**

It probably isn't. The trade buys two calls at the ask and sells two at the bid. Half the spread on each of four calls is 0.40, more than the 0.10 gained. The fault lies in using middle prices of thin quotes.

The surface still can't be used as it stands, because a local volatility model would meet a negative density. The analyst should fit a smooth form with conditions that rule out both kinds of arbitrage, and give less weight to quotes with wide spreads.

**What earns credit:** the cost of trading against the gain, and a smoothing method that keeps the no-arbitrage conditions.

Source: Gatheral and Jacquier, [*Arbitrage-free SVI volatility surfaces*](https://arxiv.org/pdf/1204.0646), on calendar spread and butterfly arbitrage; Haugh, [*The Black-Scholes Model*](http://www.columbia.edu/~mh2078/FoundationsFE/BlackScholes.pdf) (2016). The figures are the solution's own.
