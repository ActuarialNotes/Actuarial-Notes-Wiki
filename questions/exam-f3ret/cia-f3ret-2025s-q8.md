---
id: "cia-f3ret-2025s-q8"
exam: "Exam F3RET"
topic: "Economic Capital"
learning_objective: "Mathematics of financial risks"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Economic+Capital
  - Concepts/Stochastic+Model
  - Concepts/Operational+Risk
  - Concepts/Market+Risk
  - Concepts/Risk+Measure
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:a2624640b5534d31fe17ec15eeccb809c48aedd37833766169487559bdd70903
  sources:
    - "CIA, April 2025 F3RET exam, sample solutions and workbook (zip), sha256:694e6fc1ebae4ad9914b58ae9a7563b59a6298d5924bd04fe4e452aa3567d43d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816706&fid=816707"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/cia-f3ret-2025s-q8.md
---

You are the actuary in charge of economic capital modelling and investment decision-making for a pension fund. Consider the graph representing the Markowitz approach to portfolio selection:

![Exhibit, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f3ret-2025s-q8-1.png)

## Part a (2.25 points)

Perform the following tasks:

**(i)** (1 point) State the name or property of the following points/curves plotted above; please use the Brightspace textbox to provide your answer.

**(i)** (0.25 points) Point A

**(ii)** (0.25 points) Line C

**(iii)** (0.25 points) Curve A

**(iv)** (0.25 points) Point B

**(ii)** (1.25 points) Discuss four shortcomings of Markowitz's portfolio theory from the perspective of a pension fund. Please use the Brightspace textbox to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

**(i)**

**(i)** Optimal portfolio (highest Sharpe ratio)

**(ii)** C: This is the CML, with this line we use the assumption that one can borrow at the risk-free rate to invest in the market

**(iii)** Curve A: This is the frontier, with this curve one cannot borrow at the risk-free rate and invest in the market, all the points below this curve are not optimal in terms of risk/benefit

**(iv)** B: This is a portfolio that is not efficient, because it is not on curve A

**(ii)** No solutions deemed sufficient were available.

> [!quote]- Original answer (French)
>
> **(i)**
>
> **(i)** Portefeuille optimaux (Ratio de sharpe le plus élevé)
>
> **(ii)** C : C'est la CML, avec cette droite on utilise l'hypothèse que l'On peut emprunter au taux sans risque pour investir dans le marché
>
> **(iii)** Courbe A : C'est la frontière, avec cette courbe on ne peut pas emprunter au taux sans risque et investir dans le marché, tous les points sous cette courbe ne soit pas optimal en terme de risque/bénéfice
>
> **(iv)** B : C'est un portfeuille qui n'est pas effcient, car il n'est pas sur la courbe A
>
> **(ii)** No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The answer the CIA published stops before this point.*

**(ii) Four shortcomings for a pension fund**

1. **It ignores the liabilities.** The theory measures risk by the volatility of the assets. A pension fund's risk is that the assets fall short of the pensions. Long bonds look risky in the graph, but they rise and fall with the liabilities, so they lower the risk to the funded status. The risk-free asset of the graph, a short-term investment, is risky for the fund.
2. **It covers one period.** The fund pays pensions for decades, receives contributions and rebalances. A portfolio that is efficient for one year may not be efficient for a horizon of many years.
3. **It uses variance and assumes that returns are well described by it.** Variance counts gains and losses alike. Share returns have more extreme losses than a normal distribution allows, and correlations rise in a crisis. The fund cares most about large losses.
4. **It depends on estimates that are hard to make.** The result is sensitive to small changes in the expected returns, volatilities and correlations. Private assets are valued by appraisal, which makes them look less volatile than they are, and the theory then puts too much money in them.

The theory also assumes that the fund can borrow at the risk-free rate, as Line C does beyond Point A, and that every asset can be traded at any time without cost. Neither holds for most pension funds.

## Part b (1.25 points)

You wish to use the 95th percentage value at risk measure to estimate the monthly economic capital (EC) for the market risk of the portfolio of equities and derivatives. You have gathered the historical returns data of this portfolio. In fact, you have gathered 60 historical monthly returns. Your actuarial student has ordered the worst 10 monthly returns in the table below:

| Rank | Portfolio monthly returns |
|---|---|
| 1 | -3.00% |
| 2 | -2.53% |
| 3 | -2.28% |
| 4 | -2.15% |
| 5 | -2.00% |
| 6 | -1.95% |
| 7 | -1.89% |
| 8 | -1.50% |
| 9 | -1.01% |
| 10 | -0.86% |

The intention of the student is to estimate the EC using the empirical approach.

Assume the current market value of this portfolio is \$10 million.

Estimate the EC for market risk by using the empirical approach per the student's intention. Please use the attached Excel file – tab Q8b to provide your answer.

### Explanation

No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part. Its figures are computed from the question's own data, not typed.*

The empirical approach treats each of the 60 months as equally likely, so each has a probability of 1.67%. A 95% value at risk leaves 5% of the outcomes beyond it, which is $5\% \times 60 = 3$ months.

The 3 worst months lie beyond the value at risk, so it is the loss in rank 4, or 2.15% a month. The economic capital is that share of the \$10 million portfolio: **\$215,000**.

**The convention matters.** Some would take the loss in rank 3 itself, since 3 months out of 60 had a loss of at least that size. That gives 2.28%, or \$228,000, which is a little more prudent. The answer above uses the same definition as part (d): the smallest loss that is exceeded with a probability of at most 5%.

Either way, the estimate rests on three or four months out of five years. One unusual month would change it.

## Part c (2.5 points)

A colleague disagrees with the empirical estimate of the EC obtained earlier. This colleague strongly believes that a stochastic approach will be appropriate to capture the market risk in the portfolio.

Justify the merits of the above assertion and describe how you may use a stochastic methodology to estimate the EC for market risk. Please use the Brightspace textbox to provide your answer.

### Explanation

No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part.*

**Merits of the assertion.** The colleague has a good case.

- **Few data points.** The empirical estimate depends on the three or four worst of 60 months. It can't show a loss worse than the worst month in the sample.
- **The portfolio holds derivatives.** Their value isn't proportional to the value of the shares. Past returns also reflect the options the fund held then, and today's options may have other strikes and terms.
- **The past five years may not contain a crisis.** A model can include events that the sample missed, and can use today's volatility.
- **More than one figure.** A simulation gives the whole distribution, so the fund can read the value at risk, the tail value at risk and the causes of the worst results.

The model also has costs. Its results depend on the distributions and correlations chosen, it takes time and skill, and it can look more precise than it is. The empirical estimate is a useful check on it.

**Method**

1. **Choose the risk factors** that drive the portfolio, such as share indexes, their volatility, interest rates and exchange rates.
2. **Choose and fit a model** for their joint monthly changes. It should allow heavy tails and volatility that changes over time, and correlations that are stronger in bad markets. The model is fitted to longer history and to current option prices.
3. **Simulate** many monthly scenarios, for example several thousand.
4. **Revalue the portfolio in every scenario.** The derivatives are priced again with an option pricing model, because a formula based on the change in the share price alone would miss their curvature.
5. **Order the losses.** The 95th percentile is the value at risk, and the average of the losses beyond it is the tail value at risk. The EC is based on the measure that the fund has adopted.
6. **Validate.** Compare the model with the 60 months of history, count how often the losses exceed the estimate, test the main assumptions, and run enough scenarios for the result to be stable. Add stress tests for events the model can't describe.

## Part d (4 points)

A modeller has specified the loss distribution for the exposure to operational risk as follows:

| Loss amount (\$ million) | Probability |
|---|---|
| 0 | 0.9 |
| 100 | 0.05 |
| 500 | 0.02 |
| 1000 | 0.03 |

The modeller is looking to estimate the EC for operational risk.

Perform the following tasks:

**(i)** (1 point) Explain why each of the three main types of financial institution (banks, insurance companies and pension funds) should be concerned with operational risk. Please use the Brightspace textbox to provide your answer.

**(ii)** (0.5 points) Estimate the 90th value at risk for the loss distribution. Please use the attached Excel file – tab Q8dii to provide your answer.

**(iii)** (0.5 points) Estimate the 93rd value at risk for the loss distribution. Please use the attached Excel file – tab Q8diii to provide your answer.

**(iv)** (1 point) Estimate the 93rd tail value at risk for the loss distribution. Please use the attached Excel file – tab Q8div to provide your answer.

**(v)** (1 point) Recommend the appropriate EC to report among the three estimates and justify your answer. Please use the Brightspace textbox to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote partly in French; their answer as the CIA published it is below.*

**(i)** No solutions deemed sufficient were available.

**(ii)**

|  | Answer |
|---|---|
| VaR 90% | 0 |

**(iii)** No solutions deemed sufficient were available.

**(iv)** No solutions deemed sufficient were available.

**(v)** No solutions deemed sufficient were available.

> [!quote]- Original answer (French)
>
> **(i)** No solutions deemed sufficient were available.
>
> **(ii)**
>
> |  | Réponse |
> |---|---|
> | VaR 90% | 0 |
>
> **(iii)** No solutions deemed sufficient were available.
>
> **(iv)** No solutions deemed sufficient were available.
>
> **(v)** No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The answer the CIA published stops before this point. Its figures are computed from the question's own data, not typed.*

**(i) Operational risk in each type of institution**

Operational risk is the risk of loss from failed processes, people or systems, or from outside events. None of the three is paid for bearing it, so all of them should try to reduce it.

- **Banks** process a very large number of payments and trades every day. An error, a fraud, a rogue trader or a system failure can cause a large loss quickly and can shake the confidence of depositors. Regulators require capital for it.
- **Insurance companies** rely on correct underwriting, pricing, reserving and claims payment over many years. An error in a model or a claims system can repeat over thousands of policies. Unfair sales practices can lead to lawsuits and fines.
- **Pension funds** keep records of members for decades and pay benefits calculated from them. Errors in the data, late notice of deaths, failures by outside managers or administrators, and cyber attacks all cost money. A fund has no shareholders to absorb the loss, so it falls on the sponsor or the members, and the administrator has a fiduciary duty to prevent it.

**Cumulative distribution for (iii) and (iv)**

| Loss (\$ million) | Probability | Cumulative probability |
|---:|---:|---:|
| 0 | 0.90 | 0.90 |
| 100 | 0.05 | 0.95 |
| 500 | 0.02 | 0.97 |
| 1,000 | 0.03 | 1.00 |

**(iii)** The value at risk is the smallest loss whose cumulative probability is at least 93%. A loss of 0 has a cumulative probability of only 90%, so the 93rd value at risk is **\$100 million**.

**(iv)** The tail value at risk is the average of the worst 7% of outcomes. The losses of 500 and 1000 make up 5%, and 2% of the probability at 100 completes the 7%:

$$\frac{0.02 \times 100 + 0.02 \times 500 + 0.03 \times 1000}{0.07} = 600$$

The 93rd tail value at risk is **\$600 million**.

**(v) Recommendation.** Report the tail value at risk of **\$600 million**.

- The 90th value at risk is \$0. It says that no capital is needed, although there is one chance in ten of a loss of at least \$100 million.
- The 93rd value at risk is \$100 million. It would cover the smallest loss only, and it ignores a 5% chance of losing \$500 million or \$1000 million. A small change in the confidence level also moves it a long way.
- The tail value at risk uses the size of the losses beyond the threshold, which is where operational risk does its damage. It is also a coherent measure.

Even this amount wouldn't cover the largest loss, so the fund should add controls, insurance and a plan for that event. If the expected loss of \$45 million is already in the budget, the capital for unexpected losses is \$555 million.
