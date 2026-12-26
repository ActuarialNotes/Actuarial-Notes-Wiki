---
id: "cp351-qfiirm-2021f-q4"
exam: "Exam CP-351"
originally_exam: "Exam QFIIRM"
topic: "Copula"
learning_objective: "Tools and Strategies to Manage ALM Risks"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Copula
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:1260e351c1994ecaf6a174da505bb125cb6c2d14b68b3e98190f594cb9707f81
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.57-59, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.83-87, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-qfiirm-2021f-q4.md
---

You are a market risk analyst for an institutional asset management firm and are assigned the task of assessing tail risks for a large client's portfolio.

The portfolio's asset allocation includes only two asset classes, public equities and venture capital. To assess the joint return distribution of the portfolio, you consider three types of copulas:

1. Fundamental copula

2. Implicit copula

3. Explicit copula

## Part a (2 points)

(i) Describe each type of copula listed above.

(ii) Recommend the best copula to model returns for this portfolio. Justify your response.

### Explanation

(i) Fundamental copulas capture basic relationships between random variables (e.g. independence, monotonicity, and counter-monotonicity) and are derived from a clear relationship between the risks.

Implicit copulas are derived from existing multivariate distributions

Explicit copulas are multivariate functions that meet the definition of a copula but are not otherwise derived from existing multivariate distributions

(ii) An explicit copula is the best choice for this portfolio.

Explicit copulas can be determined based on a statistical analysis of the dependency structure between the risks.

The asset classes in question (Venture Capital and Public Equity) have very different return distribution characteristics, including high skew and kurtosis for Venture Capital and high volatility for Public Equity. As a result, they are unlikely to conform to a single implicit copula.

Fundamental copulas are too simplistic for distinct asset classes.

### Examiner Report

Performance on this question part was fair. Most candidates correctly described each type of copula listed through qualitative descriptions and by providing correct examples. Few candidates, however, identified the explicit copula as the appropriate recommendation with sufficient justification.

## Part b (2.5 points)

As a first step to building your model, you consider two basic functional forms the copula could take:

Form A : $C_{1}$ ( u, v) = max (u, v)

Form B : $C_{2}$ (u, v) = uv

(i) List three requirements a function C :[ 0,1]${}^{2}$ → [0,1] must meet for C to be a copula.

(ii) Assess whether each of Form A and Form B is a copula. Justify your response.

(iii) Identify the functional form of each of the upper and lower bounds of all bivariate copulas.

### Explanation

(i) A function $C: [0,1]^2 \to [0,1]$ must meet the following three criteria to be a copula:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2021f-q4-2.png)

(ii) Form A is not a copula as it fails the condition (for example) that the marginal distributions be uniform: $C(u, 1) = \max(u, 1) = 1 \neq u$.

Form B is a copula, as it can be demonstrated to satisfy all three requirements to be a copula as follows:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2021f-q4-4.png)

(iii)

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2021f-q4-5.png)

### Examiner Report

Candidates performed poorly on this question part. Many candidates did not identify all three requirements for a function to be a copula. Further, most struggled to assess whether each of Form A and Form B was a copula for the correct reasons. Many candidates, however, correctly identified the functional forms of the upper and lower bounds of all bivariate copulas.

## Part c (1.5 points)

Your manager reviews your initial results and recommends that you consider a copula that can incorporate tail-dependency. Your colleague suggests using the following form:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2021f-q4-6.png)

(i) Define upper and lower tail dependence.

(ii) Explain the interpretation and importance of lower tail dependence in the context of portfolio risk management.

(iii) Assess whether the copula $C_{C}$ (u, v) above exhibits lower tail dependence. Justify your response.

### Explanation

(i)

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2021f-q4-7.png)

Expressed mathematically, lower tail dependence is given by

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2021f-q4-8.png)

And upper tail dependence is given by

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2021f-q4-9.png)

(ii) The interpretation and importance of lower tail dependence in the context of portfolio risk management include the following:

- Risk management is focused on adverse tails of distributions and joint behavior in the tails is important for understanding how to manage such risks
- Tail dependency captures the insight that there is increased dependency in adverse conditions where "everything goes wrong together"
- Lower tail dependency indicates that, in severe down scenarios, losses are likely to occur together
- The more severe the loss is on one asset class, the more near-certain it is both asset classes experience large losses

(iii)

The copula $C_c(u, v)$ is a Clayton copula which is known to exhibit lower tail dependence. Further, the lower tail dependence of the copula can be calculated as follows:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2021f-q4-11.png)

Because $\frac{1}{4} > 0$, the copula is shown to exhibit lower tail dependence.

### Examiner Report

Candidates performed well on this part of the question. Most could qualitatively or quantitatively define upper and lower tail dependence, interpret tail dependence in a risk management context, and identify lower tail dependence in the copula listed.

## Part d (1 point)

You conclude that a Gumbel copula is most appropriate for the client's portfolio and need to determine the copula's single parameter. You obtain a selection of paired return data for the portfolio's two asset classes.

Describe two methods of calibrating the copula parameter.

### Explanation

Two methods of calibrating the copula parameter are as follows:

- Estimate Kendall's Tau from the data sample. Then, choose the parameter such that the Tau of the copula generates the same value. This is appropriate because Tau depends only on the copula, not the marginal distributions.
- Apply Maximum Likelihood Estimation (MLE) to the sample using the empirical estimator for the marginal distribution function

### Examiner Report

Performance on this question part was fair. Most candidates correctly described at least one of the two methods below, but many could not identify and describe both.
