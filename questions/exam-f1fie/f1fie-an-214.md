---
id: "f1fie-an-214"
exam: "Exam F1FIE"
topic: "Variance Swap"
learning_objective: "Derivatives and hedging"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Variance+Swap
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-b
  content_hash: sha256:a6c0107fe6e0ac3759a044f17482db171786223d2cdd2f58d0731eff0b804933
  sources:
    - "Demeterfi, Derman, Kamal and Zou, More Than You Ever Wanted to Know About Volatility Swaps (1999), volatility and variance swap definitions; section VI, sha256:ad289770b42f89cd0046f1e20ae42e4ecc2f15c419e1cd2705576739f762223e — https://emanuelderman.com/wp-content/uploads/1999/02/gs-volatility_swaps.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-214.md
---

A Canadian insurer has sold guarantees on equity segregated funds and hedges their delta with index futures. It buys a variance swap on the index with a strike of ${}22^2$, quoted in volatility points squared. The swap is sized to behave near the strike like a volatility swap of $\$150{,}000$ per volatility point.

## Part a (2 points)

A short test contract runs for five trading days. The daily log returns are 1.2%, -2.0%, 0.4%, -3.1% and 1.5%. Calculate the annualized realized volatility under the usual terms of a variance swap, with 252 days in a year and a mean of zero.

### Answer

29.7%

### Explanation

The squared returns, in percent squared, add to ${}1.44 + 4.00 + 0.16 + 9.61 + 2.25 = 17.46$. The realized variance is

$$\frac{252}{5}(17.46) = 880.0$$

The realized volatility is $\sqrt{880.0} = 29.7\%$.

## Part b (3 points)

(i) Calculate the notional of the insurer's swap per volatility point squared.

(ii) Calculate its payoff if realized volatility over the full term is 16%, and if it is 40%. Compare each with the volatility swap.

### Explanation

**(i)** The notional is ${}150{,}000/(2 \times 22) = \$3{,}409.09$ per point squared.

**(ii)**

| Realized volatility | Variance swap | Volatility swap |
| ---: | ---: | ---: |
| 16% | ${}3{,}409.09(16^2 - 22^2) = -\$777{,}273$ | ${}150{,}000(-6) = -\$900{,}000$ |
| 40% | ${}3{,}409.09(40^2 - 22^2) = \$3{,}804{,}545$ | ${}150{,}000(18) = \$2{,}700{,}000$ |

The variance swap pays more in both cases, because its payoff is convex in volatility. That is why the fair strike of a volatility swap is below the square root of the fair variance strike.

## Part c (3 points)

Explain what the variance swap adds to the insurer's futures hedge. State two risks of the guarantees that it leaves.

### Explanation

The futures offset small moves in the index. The guarantee is like a put option the insurer has sold, so each large move in either direction leaves a loss after the futures have been adjusted. These losses add up to more than was priced when realized volatility is above the level assumed. The variance swap pays in that case, whichever way the index has gone.

The match is imperfect. Any two of these are left:

- The guarantee's losses from volatility depend on where the index is relative to the guarantee and on the time left. The swap pays the same for a given variance at any index level.
- A fall in interest rates raises the value of the guarantees.
- The funds may not follow the index on which the swap is written.
- Policyholders may keep or leave their contracts in numbers that differ from the assumption.
- The seller of the swap may fail to pay, or the contract may cap the realized variance.
- The swap ends long before the guarantees do, and the next one may have a higher strike.

Source: Demeterfi, Derman, Kamal and Zou, [*More Than You Ever Wanted to Know About Volatility Swaps*](https://emanuelderman.com/wp-content/uploads/1999/02/gs-volatility_swaps.pdf) (1999). The figures are illustrative.
