---
id: "f1fie-an-225"
exam: "Exam F1FIE"
topic: "Immunization"
learning_objective: "Fixed-income securities"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Immunization
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:d65adc81f40441efadbc8b093dc076c80d25000a337fa916adade379b3cd59fa
  sources:
    - "Society of Actuaries, Exam FM sample solutions, solutions 104 to 108, Redington immunization, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-225.md
---

An insurer must pay $\$40$ million in 3 years and $\$60$ million in 12 years on guaranteed contracts. The yield curve is flat at 4% a year. It can buy zero-coupon bonds of any term.

## Part a (3 points)

Calculate the present value of the liabilities, their Macaulay duration and their Macaulay convexity (the present-value-weighted average of the squared times to payment).

### Answer

73.04 million dollars, 7.618 years and 78.27

### Explanation

- The present values are ${}40(1.04)^{-3} = 35.560$ and ${}60(1.04)^{-12} = 37.476$, a total of $\$73.036$ million.
- The duration is $\dfrac{35.560(3) + 37.476(12)}{73.036} = 7.618$ years.
- The convexity is $\dfrac{35.560(9) + 37.476(144)}{73.036} = 78.27$.

## Part b (3 points)

Two portfolios have the same present value and duration as the liabilities. Portfolio X holds zero-coupon bonds of 5 and 10 years. Portfolio Y holds zero-coupon bonds of 2 and 15 years.

(i) Calculate the amounts invested in Portfolio Y.

(ii) Calculate the convexity of each portfolio and determine which one immunizes the liabilities.

### Explanation

**(i)** If $w$ is the share in the 2-year bond, ${}2w + 15(1 - w) = 7.618$, so $w = 0.5678$. The insurer invests $\$41.47$ million in the 2-year bond and $\$31.56$ million in the 15-year bond.

**(ii)** For Portfolio X, ${}5w + 10(1-w) = 7.618$ gives $w = 0.4764$.

- Convexity of X: ${}0.4764(25) + 0.5236(100) = 64.27$.
- Convexity of Y: ${}0.5678(4) + 0.4322(225) = 99.51$.

Only **Portfolio Y** immunizes. Its convexity exceeds the 78.27 of the liabilities, so a small parallel change in yields either way leaves it worth at least as much as they are. Portfolio X has the same duration and too little convexity. If yields move to 5% or 3%, it falls short by about $\$0.04$ million or $\$0.05$ million.

With more than one liability, matching present value and duration isn't enough. The assets have to be spread more widely in time than the liabilities.

## Part c (3 points)

The insurer buys Portfolio Y. The curve then changes shape at once: the yield for a term of $t$ years becomes ${}4\% + 0.1\%(t - 7)$.

(i) Calculate the surplus or shortfall.

(ii) Explain the result and recommend a change.

### Explanation

**(i)** The bonds held pay ${}41.473(1.04)^2 = 44.857$ in 2 years and ${}31.563(1.04)^{15} = 56.843$ in 15 years. The new yields are 3.5%, 3.6%, 4.5% and 4.8% for 2, 3, 12 and 15 years.

- Assets: $\dfrac{44.857}{1.035^2} + \dfrac{56.843}{1.048^{15}} = 70.01$.
- Liabilities: $\dfrac{40}{1.036^3} + \dfrac{60}{1.045^{12}} = 71.35$.

The shortfall is about $\$1.34$ million.

**(ii)** Immunization assumes that every yield moves by the same amount. Here the curve steepened, and the 15-year bond lost more than the 12-year liability did. The wide spread that gives Portfolio Y its convexity is what exposes it to a change in the curve's shape.

The insurer should bring the asset payments closer to the liabilities, for example with bonds of 3 and 12 years, which match the payments exactly. If exact terms aren't available, it can use terms just outside the liabilities on each side, match key rate durations and rebalance as time passes.

Source: Society of Actuaries, [Exam FM sample solutions](https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf), for the conditions of Redington immunization and its limit to small parallel changes. The figures are illustrative.
