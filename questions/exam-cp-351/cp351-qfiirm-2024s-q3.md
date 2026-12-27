---
id: "cp351-qfiirm-2024s-q3"
exam: "Exam CP-351"
originally_exam: "Exam QFIIRM"
topic: "Market Risk"
learning_objective: "Measuring Risks from Assets and Liabilities"
difficulty: medium
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Market+Risk
  - Concepts/Lognormal+Distribution
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b3dfc3fd49a421444d0a126e1fe1397e8c0447146fa4b6bfc1d8ab652b7568d8
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.31-32, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.40-43, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
    - "CP 351 curated past exam workbook, tab QFI IRM S24 Q3, sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-qfiirm-2024s-q3.md
---

You are a quantitative analyst at MNO Market Makers, a firm specializing in providing liquidity in the equity markets. Your firm is considering becoming a market maker for company IJK's stocks. You are tasked with assessing the profitability and risk of this deal.

The past year's monthly IJK share prices, $S_{IJK,}$ and volume, $V_{IJK,}$ are given below.

| Month | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| $S_{\mathrm{IJK}}$ (\$) | 50 | 39 | 32 | 38 | 47 | 46 | 50 | 43 | 36 | 43 | 39 | 40 |
| $V_{\mathrm{IJK}}$ (millions) | 8 | 7 | 4 | 6 | 5 | 8 | 6 | 5 | 5 | 10 | 5 | 4 |

You decide to use the independent lognormal model (ILN) to model the stock prices.

## Part a (2.5 points)

(i) (1 point) Estimate the monthly mean log-return, $\hat{\mu}$, and monthly volatility, $\hat{\sigma}$, from the provided data.

IJK's current share price is \$35.

(ii) (1.5 points) Calculate the probability that IJK's share price is above \$40 in 6 months.

### Explanation

For part i) the mean and monthly volatility are calculated as follows. Note that both the population and sample volatility were accepted.

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2024s-q3-2.png)

= -0.02029

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2024s-q3-3.png)

= 0.15798

For part ii), the starting stock price of \$35 provided in the question must be used.

$S_{6}$ = \$40

$S_{0}$ = \$35

Scaling to 6 months,

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2024s-q3-4.png)

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2024s-q3-5.png)

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2024s-q3-6.png)

= 0.254755

### Examiner Report

Candidates performed as expected on this question. Candidates are reminded to show their calculation steps to receive partial credits.

## Part b (2.5 points)

(i) (1.5 points) Describe the shortcomings of the ILN model.

(ii) (1 point) Recommend an alternative model to address the ILN model's shortcomings.

### Explanation

For part i),

The ILN does not capture important behaviors of stock price movements:

1. Volatility under ILN is constant, while it's observed that volatility is random (changes over time) and tends to cluster (if volatility is high today, it's more likely for it to be high tomorrow and vice versa).

2. The log-returns are assumed to be independent over each non-overlapping period, while in reality when the absolute value of the log-return is high, it is more likely to be negative than positive. That is, stocks are more likely to fall in value quickly, but recover more slowly, than they are to jump up in value.

3. The log-returns are assumed to be symmetric about the mean, so jumps up are just as likely as jumps down. However, negative spikes are more common than positive, and the negative spikes are more extreme than the positive. Furthermore, when a large positive return is recorded, it almost always follows a large negative return, so is part of a recovery from an event.

4. There is no leverage effect. The leverage effect means that high volatility is associated with crash type events, and with the immediate recovery period following a crash, while rising markets tend to be associated with periods of lower volatility. When volatility does move from low to high, it is far more likely to be precipitated by a sudden drop in prices (a negative return) than by a sudden increase in prices

For part ii),

Recommend either the GARCH model or Regime Switching model. Variants of these models were also accepted.

GARCH

- Incorporates stochastic (random) volatility
- Incorporates volatility clustering
- However, no mechanism to incorporate the leverage effect. Some variations on the GARCH model address this
- Not scalable, i.e. if we generate daily returns following a GARCH process, and observe the resulting weekly returns, we are observing the sum of dependent random variables, with no simple analytic form for the variance or the distribution
- The GARCH model is flexible, and is used in a wide range of short and long term settings
- Fatter tailed than the ILN model

or

Regime Switching model

- like the GARCH model, the regime switching model allows sudden jumps in volatility.
- Volatility switches suddenly from high to low. The swift change from low to high volatility, and from high to low volatility in the RS model is more consistent with markets, where sudden upward jumps in volatility are common, and a few market influencers switching from selling to buying can create sudden downward volatility shifts.
- Relatively easy to use especially in Monte Carlo simulations
- Fatter tailed than the ILN model
- Needs more data for an adequate fit, and would be used for longer time horizons (need more than one year of data if decide on this model

### Examiner Report

Candidates performed above average on this question, with most able to describe the shortcomings and propose an alternative model. For part i), at least three shortcomings were needed to receive full credits. Candidates that listed and did not describe the shortcomings, or justify their choice of model, received only partial credits.
