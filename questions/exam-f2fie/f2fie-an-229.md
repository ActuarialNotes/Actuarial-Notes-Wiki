---
id: "f2fie-an-229"
exam: "Exam F2FIE"
topic: "Volatility Surface"
learning_objective: "Advanced option pricing"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Volatility+Surface
  - Concepts/Mixture+Distribution
points: 6
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:378bd4da402b7cf70ab4aead125a5e49285cb419729f889b113c130d51f33a65
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-229.md
---

A stock is at 50, and rates and dividends are zero. A model gives its price in six months a volatility of 20% with probability 0.6 and 40% with probability 0.4. The forward price is 50 in both cases. Black-Scholes call prices are:

| Strike | At 20% | At 40% |
| ---: | ---: | ---: |
| 45 | 5.886 | 8.206 |
| 50 | 2.819 | 5.623 |
| 55 | 1.106 | 3.734 |

## Part a (2 points)

Calculate the model's price for each call.

### Answer

6.81, 3.94 and 2.16

### Explanation

- 45: ${}0.6(5.886) + 0.4(8.206) = 6.81$
- 50: ${}0.6(2.819) + 0.4(5.623) = 3.94$
- 55: ${}0.6(1.106) + 0.4(3.734) = 2.16$

## Part b (2 points)

The implied volatilities of these prices are 28.5%, 28.0% and 28.4%. A colleague expected 28.0% at every strike, "the average of 20% and 40% with those weights". Explain the pattern.

### Explanation

**Sample answer**

At the money the Black-Scholes price is almost a straight line in volatility, so averaging prices gives nearly the average volatility of 28%. Away from the money the price curves upwards as volatility rises. The high-volatility case then adds more to the average price than the low one takes away, and the implied volatility is above 28%.

In other words the mixture has fatter tails than a single lognormal distribution, and options at 45 and 55 are paid for the tails.

**What earns credit:** the average is taken over prices and not volatilities, and the convexity of the price or the fatter tails.

## Part c (2 points)

The market shows 32% at a strike of 45 and 26% at 55. Suggest a change to the mixture that could fit it, and the condition it must satisfy.

### Explanation

**Sample answer**

Give the components different forward prices, with a lower one for the 40% case. Bad outcomes and high volatility then come together, which raises the value of low strikes and lowers that of high ones.

The weighted average of the forward prices must still be 50, or the model would misprice the stock itself. For example, 47 for the 40% case needs $(50 - 0.4 \times 47)/0.6 = 52$ for the other.

**What earns credit:** a lower forward price in the high-volatility case, and the average equal to the market's forward price.

Source: [*Randomization of Short-Rate Models, Analytic Pricing and Flexibility in Controlling Implied Volatilities*](https://arxiv.org/pdf/2211.05014), on densities built from mixtures of lognormals. The figures are the solution's own.
