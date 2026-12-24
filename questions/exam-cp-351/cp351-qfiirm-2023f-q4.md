---
id: "cp351-qfiirm-2023f-q4"
exam: "Exam CP-351"
originally_exam: "Exam QFIIRM"
topic: "Model Risk"
learning_objective: "Tools and Strategies to Manage ALM Risks"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Model+Risk
  - Concepts/Parameter+Risk
  - Concepts/Model+Governance
points: 6.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:daaece269ed93258953f86966d322fd21c1ca49e830d67c414114275809fbf58
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.68-69, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.99-101, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-qfiirm-2023f-q4.md
---

You have applied for a model governance position at an actuarial software and consulting firm. Interviewers are in discussions with you on various topics related to model risk and model governance.

The first interviewer asks about model risk and model governance.

## Part a (1 point)

(i) (0.5 points) Identify the two main sources of model risk.

(ii) (0.5 points) List the main purposes of model governance.

### Explanation

(i) Model Risk can be from misused model or from incorrect models.

(ii) The main purposes of model governance are:

- Managing different life stages
- Managing inventory
- Assessing the materiality of the model being used

### Examiner Report

Candidates did well on this section, with most getting full credit on the first part of the question. Some candidates struggled with identifying key purposes of model governance. Only two model governance functions were required to receive full credit in (a)(ii).

## Part b (1.5 points)

The second interviewer states: "Some of the companies we work with are small with limited resources; we work with these companies to develop proxy models that can deliver the needed results with the resources available."

(i) (1 point) List four methods for constructing proxy models.

(ii) (0.5 points) Identify two risks of using proxy models.

### Explanation

1. Representative scenarios – run a smaller set of scenarios that captures the same risks as the full set.

2. Parametric curve fitting – use the full set of simulations to fit a function that generates an output based on the set of important variables.

3. Non-parametric curve-fitting – use machine learning techniques or other advanced techniques to approximate the more sophisticated model; use that model prospectively in the form of an approximating function.

4. Replacing elements of full model with simplified model points – for example, using a smaller set of representative policies instead of the entire population of policies the insurer sells to/has inforce.

(ii)

1. Representative scenarios or simplifactions may capture only limited information or fail to capture tail risk; approximating functions may have limited domain of applicability.

2. Proxy models are also susceptible to relationships breaking down, which can happen very quickly.

### Examiner Report

Most candidates received partial credit for each subpart. To receive full credit on (b)(ii) candidates needed to call out both that the simplifications may only capture limited information, but also that proxy models are susceptible to relationships breaking down.

## Part c (3 points)

The interviewer notes that client companies are very concerned about estimating parameters, in particular, understanding the parameter risk of their models.

(i) (1 point) Explain the conditions when standard errors can be used to estimate parameter uncertainty.

(ii) (0.5 points) Describe the key advantage of Bayesian methods over MLE for assessing parameter uncertainty.

(iii) (1.5 points) Describe the steps to simulate values from the predictive distribution using the Markov Chain Monte-Carlo (MCMC) algorithm given a prior $p$ and likelihood function $L$.

### Explanation

- Large sample sizes ensure an MLE estimate that is usually asymptotically normally distributed, and a robust standard error.
- Therefore, the standard errors can be used to construct a confidence interval around the MLE estimate of the parameter.

(ii) Bayesian methods provide the full range of potential parameters values along with associated probabilities, not just point estimates.

(iii)

1. Generate N samples parameter sets $(\theta_i)$ from the posterior $\pi = c \times L(\boldsymbol{\theta}) \times p(\boldsymbol{\theta})$ (only 1 pt if posterior function is not defined)
2. Generate N uniform variates $U_j$ from the uniform distribution on (0,1), where j = 1, 2, ..., N.
3. Convert the uniform random variates to values from the predictive distribution by calculating values $X_j$ such that the CDF of each $X_j$ using $\boldsymbol{\theta_i}$ is $U_i$

i.e., F($X_{j}$ |a = $a_{j}$,θ = $\theta _{j}$) = $U_{j}$

### Examiner Report

Most candidates struggled with this part, particularly the more technical subparts (i) and (iii). To receive full credit on (i), candidates needed to call out both the normality assumptions and the necessary sample size. For (iii), candidates often failed to describe each of the required steps from prior to simulation.

## Part d (1 point)

Another interviewer describes a new model being developed of real-world exchange rates between US Dollars (USD) and an emerging-market nation Buranda outside of North America with currency BUR. The model is to be used to decide investment returns of held-to-maturity pension plan assets.

- The model uses a weekly projection time-step.
- Model USD/BUR performance is benchmarked to long-established FX models for USD/Canadian dollars and USD/Mexican pesos.
- The model parameters require at least 10 years of data to fully calibrate. Buranda was part of a larger neighboring nation until 8 years ago; due to their shared history, that nation's historical exchange rate with USD is used when USD/BUR is unavailable.

Critique the appropriateness of the model characteristics above.

### Explanation

Point 1: Weekly projection is to be too fine-grained for the use, adding unnecessary complexity. Monthly data would likely be more appropriate.

Point 2: Neither pair is an appropriate benchmark. Canada is not emerging and neither Canada nor Mexico are in SE Asia; both economies are well understood. Currency pairs for countries similar in size, population, region, and other economic metrics should be used.

Point 3: This method may be appropriate if the two rates are highly correlated.

### Examiner Report

Candidates did fairly well on this question; most received at least partial credit. Many did not appropriately evaluate on the third point, where suitable data proxies can be supportable given the lack of recent data and economic intermingling.
