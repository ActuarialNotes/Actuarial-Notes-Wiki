---
id: "cia-f3pc-2025s-q4"
exam: "Exam F3PC"
topic: "Model Risk"
learning_objective: "Economic capital modelling and aggregation of risks"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Model+Risk
  - Concepts/Model+Governance
  - Concepts/Copula
  - Concepts/Severity+Distribution
  - Concepts/Frequency+Distribution
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-cia
  content_hash: sha256:9641c94bc890486e56f2d2689115f8255e3ba47c4afff4ac92dc19a8e4eca828
  sources:
    - "CIA Exam F3PC April 2025 paper, Q4, pp. 6-7, sha256:a053b7f9f5957bda1ad3e15fe10f0a8b56d9311e85ad8a2eee275bbc177cd768 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Exam.pdf"
    - "CIA Exam F3PC April 2025 sample solutions, Q4, sha256:1573658ee964da66c94bd5928adc25d04444be98eb3ff215a2e7fec73269e39f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Sample%20Solutions.pdf"
    - "CIA Exam F3PC April 2025 sample solutions workbook, Q4 tabs, sha256:3daabf4f3564277062242994d3a47319183838bcd0e67123af7cd50f84a8a7fb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=F3PC%20Sample%20Solutions.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-f3pc/cia-f3pc-2025s-q4.md
---

You are an actuary working for Coppa Insurance Company (CIC). CIC recently hired some co-op students, who are on rotation in the risk team. You were tasked with explaining CIC's risk models to the new hires. Thus, you prepared the following simple numerical example to demonstrate application of CIC's risk models.

Assume we have three random variables. $X^{A}$ denotes annual losses from line of business A, $X^{B}$ denotes annual losses from line of business B, and $X^{C}$ denotes annual losses from line of business

C. $X^{A}$ \~Normal(1400, $400^{2}$), $X^{B}$ \~Gamma(4, 250), $X^{C}$ \~Lognormal(2, $5^{2}$).

According to CIC's risk manager, the policy is to accept the lines of business if the probability that all losses remain below the selected threshold is 80%. CIC would transfer to reinsurance the portion of the losses greater than this threshold.

## Part a (0.75 points)

Assuming that all losses are independent, determine what loss threshold results in CIC accepting the business. Use the tab "F3PC Q4(a)" in the worksheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

| a) |  | x |  |  | P(X<x) |  |  |
|---|---|---|---|---|---|---|---|
|  | A~N | 2069.450328 | 1400 | 160000.00 | 95.29% |  |  |
|  | B~G | 2069.450328 | 4 | 250.00 | 96% |  |  |
|  | C~LogN | 2069.450328 | 2 | 25 | 87% |  |  |
|  |  |  |  |  | 80.0% | 80% | -0.00557233356892% |

Loss threshold of 2069.45 results in accepting the business

## Part b (0.25 points)

Assume the copula function for the dependence is C($u_{1}$, $u_{2,}$ $u_{3}$) = ($u_{1}^{-5}$ + $u_{2}^{-5}$ + $u_{3}^{-5}$ -1$)^{-1/5}$. Calculate the probability that all losses are below the threshold. Use the tab "F3PC Q4(b)" in the worksheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

|  | x |  |  | P(X<x) |  |
|---|---|---|---|---|---|
| A~N | 2069.450328 | 1400 | 160000.00 | 95.29% | 1.272823268 |
| B~G | 2069.450328 | 4 | 250.00 | 96% | 1.19550768 |
| C~LogN | 2069.450328 | 2 | 25 | 87% | 2.004833645 |
|  |  |  |  |  | 78% |

78% probability of all being below threhsold

## Part c (1.5 points)

You are modelling the frequency and severity of a new type of loss. Comment on the appropriateness of using exponential, negative binomial, lognormal or Pareto distributions. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

The exponential distribution only has one parameter and is not skewed enough to the right to be a right fit. It cannot represent the sophisitication of most claim severity risks.

The negative binomial is a counting function, it does not hold much sense to use it as a severity. It does not have a fat tail too. However, for the frequency, it is usually used because of its capacity to have an higher variance than its mean, so it usually means that it can be variable.

The log normal could be used, because it hold a fatter tail than the exponential, however, since all its moments are defined, if we need an extremely fat tail distribution it doesn't hold.

The pareto can be suitable, since it does have a fat tail distribution. It would be good for the severity

## Part d (2.5 points)

The co-op students rotate through the model risk assessment area, where they learn to evaluate model risk management and model governance. You provide them with two tables that present the inventory of CIC's six sales models (shown in the first column) and descriptions of how CIC manages each model (shown in subsequent columns).

| Model name | Model use | Model ownership | Model user | Input data | Links to other models |
|---|---|---|---|---|---|
| Price Optimization | Determine prices that maximize revenue | Pricing actuarial | Pricing actuarial and underwriting | Premiums, claims, exposures, expenses | Uses output from Loss Cost Model, Expense Model |
| Renewal Prediction Model | Predict likelihood of policy cancellations | Pricing actuarial and underwriting | Pricing actuarial and underwriting | Policy details, historical purchase patterns, claims history | None |
| Premium Forecast | Forecast monthly premium volume by line of business | Pricing actuarial | Pricing actuarial | Policy count, premiums written, forecasted rate changes | Uses output from Price Optimization Model |
| Fraud Detection | Identify fraud in policy applications | Underwriting | Pricing actuarial and underwriting | Public records, criminal checks | Links directly to public data and criminal database |
| Marketing Type | Measure effectiveness of marketing initiatives | Marketing | Marketing | Source of referral of new business, types of marketing strategies | None |
| Natural Language Processing Model for Customer Service | Use chatbot to handle customer calls before directing to a live agent | External vendor | External vendor | Customer conversations | None |

![Table, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f3pc-2025s-q4-1.png)

Please use the textbox in Brightspace to provide your answers to the following questions:

Based on the information provided in the tables:

**(i)** (1.25 points) Identify and explain five potential problems with the management of these models.

**(ii)** (1.25 points) For each issue identified, provide a recommendation to address the problem.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)**

1. The renewal prediction model has not been updated, vetted or monitored in over 5 years.

2. The customor service model says it has been vetted by the external vendor, we do not have any proofs.

3. The fraud mode has no monitoring.

4. The marketing type model has information from the owner, however could not provide dates and reports.

5. The loss cost and expense model is not present in the list, however it is used by the price optimization

**(ii)**

1. Monitor, at least the model to make sure it is still good, and update / vet if necessary.

2. We would want proofs of the vetting.

3. Even if the model is recent, we would want a monitoring report done.

4. we would want the reports and the date to make sure it happened.

5. we would want the information on the two models because it is an input.
