---
id: "cp351-qfiirm-2023f-q1"
exam: "Exam CP-351"
originally_exam: "Exam QFIIRM"
topic: "Market Risk"
learning_objective: "Measuring Risks from Assets and Liabilities"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Market+Risk
  - Concepts/Lognormal+Distribution
  - Concepts/ARCH+Model
points: 8
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e266530e8274c8adc48ea79ad970b4383b3ee75f01a51667619d5b95bcf716b2
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-qfiirm-2023f-q1.md
---

You are working as an actuary in a market risk team for a large insurance company. The chief risk officer (CRO) has asked you to conduct a survey to identify equity risk exposure of the company. You have designed a standardized, one-time questionnaire and distributed it to the following participants:

(i) Junior staff within the market risk team

(ii) Senior investment and risk officers of the company

(iii) Independent consultants that are experts in risk management

In the survey, the independent consultant points out the need to strengthen the company's modeling capability and is proposing to use either an independent lognormal process (ILN) or GARCH (1,1) to model the monthly returns of the Equity Index (EI).

## Part b (2 points)

(i) (1 point) List four important stylized facts about equity price movements.

(ii) (0.5 points) Evaluate how well ILN addresses these four facts.

(iii) (0.5 points) Evaluate how well GARCH addresses these four facts.

### Explanation

(1) Volatility is stochastic not constant

(2) High volatility periods are fairly rare, but tend to be clustered together

(3) When the absolute value of the log-return is high, the return is more likely to be negative than positive

(4) When volatility does move from low to high, it is far more likely to be precipitated by a sudden drop in prices than a sudden increase in prices

(ii) ILN does not comply with any of the stylized facts. For ILN, the volatility is constant, and therefore there is no randomness and no clustering. The log-returns over each non-overlapping period are independent. The log-returns are symmetric about the mean, so jumps up are just as likely as jumps down. Finally, with constant volatility, there is no leverage effect.

(iii) The GARCH model incorporates stochastic volatility, through the

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2023f-q1-1.png)

the leverage effect, where higher volatility clusters are associated with market crashes or failures. Under the GARCH model, high volatility periods are equally likely to be instigated by a random jump up in the stock price as a random jump down.

### Examiner Report

Candidates overall did well on this question. Most candidates were able to list the relevant facts and explain whether they did or did not apply to the ILN and GARCH models.

## Part c (3 points)

Because of recent inflation, the equity market is experiencing high volatility. You are interested in quantitatively assessing the probability that EI will experience a significant decline in the next month.

After reviewing the comments in the survey, you decide to implement a GARCH (1,1) model for the EI monthly log-returns. The junior staff provides you with the following parameters calibrated based on the historical data.

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2023f-q1-2.png)

The EI value at time t = 0 is 400, and the EI value at time t = -1 was 450.

(i) (0.5 points) Explain whether you should use the risk-neutral or real-world measure for this calculation.

(ii) (1 point) Calculate the probability that the EI will drop by more than 20% in a month.

(iii) (1 point) Calculate the number of months after which the expected variance will equal the long-term variance (within 6 decimals).

After reviewing, you realize that the junior staff made a mistake in his

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2023f-q1-3.png)

(iv) (0.5 points) Describe qualitatively how these new parameters will impact the results of the model.

### Explanation

(i) You should use real-world measure for this calculation. The real-world measure captures the true underlying dynamics of price movements and is more suitable for assessing tail risk or analyzing risk mitigation strategies.

(ii) $Y_{0}$ = ln(400/450) = -0.11778

= 0.00065 + 0.1 \* (-0.11778 – 0.003$)^{2}$ + 0.6 \* 0.0036

= 0.004269

$S_{1}$ = 400 \* 0.8 = 320

$Y_{1}$ = ln(320/400) = -0.22314

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2023f-q1-4.png)

Using the Normal Distribution, Probability = 0.000269

0.00065

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2023f-q1-5.png)

Applying the equation above recursively, the value reaches required precision at t=23.

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2023f-q1-6.png)

### Examiner Report

Candidates had mixed performance on this question. In part (i) many candidates could identify to use the Real-World measure but provided limited support. In part (ii), candidates could often calculate Y0 but many could not calculate the other needed values. Some candidates did not apply natural log when calculating the return and receive partial credits. In part (iii), most candidates calculated the long-term volatility but were unable to determine the amount of time needed to converge to the long-term volatility. In part (iv), most candidates correctly identified the impact of one parameter update but not all candidates provided accurate discussion of both.

## Part d (0.5 points)

In addition to the monthly log returns, you would like to model the quarterly, semi-annual and the annual log returns as well. The junior staff responds that this can be done by simply scaling up the parameters of your model based on the time factors.

Critique the junior staff's suggestion.

### Explanation

The junior actuary is not correct. GARCH is not scalable. If we generate daily returns following a GARCH process, and observe the resulting weekly returns, we are observing the sum of dependent random variables, with no simple analytic form for the variance or the distribution.

### Examiner Report

Most Candidates correctly identified that GARCH is not scalable but failed to provide the correct explanation.

## Part e (1.5 points)

The CRO is interested in evaluating market-consistent prices of future cash flows while retaining the same variance process as your model.

Propose an equivalent process that addresses the CRO's needs and describe its distribution in terms of your model's parameters.

(Equation is not required. A detailed explanation of the process would suffice.)

### Explanation

We need the equivalent Q-measure process to be risk-neutral in the period from t-1 to t, which means that

where r is the risk free rate of interest. We can achieve this, retaining the original GARCH

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2023f-q1-7.png)

where a0, a1, and b have the same values under the Q-measure as under the P-measure. This Q-measure is no longer a regular GARCH process, because of the term in σt2 in the equation

The process is called a GARCH-M, or GARCH-in-Mean process.

### Examiner Report

Most Candidates did poorly on this question. Some candidates were able to correctly identify the use of risk-neutral measure and the use of risk free rates and received partial credits.

## Part f (1 point)

The CRO is concerned that your model does not adequately address the leverage effect, where higher volatility clusters are observed in market crashes or failures.

Revise the GARCH model to address the CRO's concern and justify your response.

### Explanation

TGARCH model (for Threshold GARCH) introduces an additional term in the variance equation if the previous period log-return was negative.

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2023f-q1-8.png)

We expect γ &lt; 0, so that there is more of a jump in volatility when Yt-1 is negative than when it is positive, creating the leverage effect that we identified in the data.

### Examiner Report

Most Candidates correctly identified the use of TGARCH but failed to provide the sufficient explanation and support.
