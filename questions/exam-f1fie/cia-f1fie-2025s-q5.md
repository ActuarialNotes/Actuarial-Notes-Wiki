---
id: "cia-f1fie-2025s-q5"
exam: "Exam F1FIE"
topic: "Delta Hedging"
learning_objective: "Derivatives and hedging"
difficulty: hard
type: multi-part
no_solution: true
year: 2025
session: Spring
wiki_link:
  - Concepts/Delta+Hedging
  - Concepts/Volatility
  - Concepts/ARCH+Model
  - Concepts/Hedging
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-26
  last_checked_by: agent:validate-v1
  content_hash: sha256:f741f22ce642f3d7343d52c83d3b593abaf89db621ac498f8288aea80e3bed00
  sources:
    - "CIA FCIA Exam 1-FIE, Spring 2025, question paper, sample solutions and Excel files (zip), Question 5, pp.9–10; sample solutions, p.9 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=850021&fid=850022 (sha256 dde2407670398a7e80efb8021b603402c811a95526756b8de17d89c1386d4c75)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/cia-f1fie-2025s-q5.md
---

Your team is assisting FIE Life to build a delta-hedging program for its existing portfolio. This table shows the portfolio that FIE Life currently holds:

Portfolio summary

| | Total number of units (in the portfolio) | Current position |
|---|---|---|
| Call option | 5,000 | Short |
| Put option | 4,000 | Long |
| Stock | 3,000 | Long |

Consider the following option information:

You are given the following data for the call and put options at Week 0:

- Stock price = \$120
- Strike price = \$120
- Interest rate = 4%
- Volatility = 30%
- Time to expiration (in year) = 1

Consider the following delta-hedging program information:

- The portfolio is managed using a delta-hedging strategy.
- If the portfolio delta falls outside the range of ±500 in any period, it will be rebalanced to bring the delta back within that range (not to zero).
- Rebalancing begins in Week 0.
- Assume a flat yield curve at a continuously compounded rate of 4%, with no changes to the portfolio composition other than stock trades made for delta hedging.
- All delta values are calculated using the Black-Scholes model.

## Part a (1 point)

Calculate the total delta of the portfolio before rebalancing at Week 0. Please use the "F1FIE Q5a" tab in the Excel sheet to provide your answer.

### Explanation

No solutions deemed sufficient were available.

## Part b (5 points)

Your manager intends to develop a stochastic model to simulate stock price movements and assess their impact on rebalancing costs within the delta-hedging program. Your manager asks you to perform the calculations (for a quarter) in the following table:

| Week | Stock price | Delta (call) | Delta (put) | Delta (stock) | Number of stock | Portfolio delta | Stock purchased | Number of stock (rebalanced) | Purchase cost | Cumulative cost | Interest cost |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 120 | | | | | | | | | | |
| 1 | 123 | | | | | | | | | | |
| 2 | 119 | | | | | | | | | | |
| 3 | 175 | | | | | | | | | | |
| 4 | 146 | | | | | | | | | | |
| 5 | 167 | | | | | | | | | | |

Assume there is no transaction cost. Complete this table, using the "F1FIE Q5b"' tab in the Excel sheet to provide your answer.

### Explanation

No solutions deemed sufficient were available.

## Part c (1 point)

Please use the textboxes in Brightspace to provide your answers to the following:

Your manager comments: "The model currently uses implied volatility as an input. However, realized volatility should be used instead, as it provides a better fit to actual market prices."

Verify your manager's comment.

### Explanation

No solutions deemed sufficient were available.

## Part d (1 point)

Your manager tells you that stock prices follow this process:

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f1fie-2025s-q5-1.png)

This stock process assumes the volatility is constant. Your manager would like to add the stochastic volatility model to this stock process. Based on the GARCH (generalized autoregressive conditional heteroscedastic) model, your manager creates the stochastic process of the variance rate as follows:

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f1fie-2025s-q5-2.png)

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f1fie-2025s-q5-3.png)

Explain this stochastic process of the variance rate.

### Explanation

No solutions deemed sufficient were available.

## Part e (1 point)

Suggest how to incorporate this formula into the stock price process. Justify your answer.

### Explanation

No solutions deemed sufficient were available.
