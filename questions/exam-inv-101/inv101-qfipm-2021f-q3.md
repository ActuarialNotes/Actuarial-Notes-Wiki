---
id: "inv101-qfipm-2021f-q3"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Credit Risk Modeling"
learning_objective: "Credit Risk Management"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Credit+Risk+Modeling
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e9f489bf8f0e6dc991b1e3b8c7a0d7c57036c37f13f9d0813edb36d99b53bfa8
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 5, pp. 170-172, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 5, pp. 300-305, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2021f-q3.md
---

You have been tasked with modelling the defaults for two bonds in an investment portfolio. You decide to use a Gaussian threshold model for N bonds, as follows:

$y_n$ are latent variables defined by:

$$y_n = \sqrt{\rho_n}\,G + \sqrt{1-\rho_n}\,\varepsilon_n, \quad n = 1, \ldots, N$$

$G, \varepsilon_1, \ldots, \varepsilon_N$ are independent, identically distributed standard normal random variables

$0 \le \rho_n \le 1$

## Part a

Derive the covariance matrix of $[y_1, y_2]$.

### Explanation

$$E(Y_1) = E(\sqrt{\rho_1}\,G + \sqrt{1-\rho_1}\,\varepsilon_1) = \sqrt{\rho_1}\,E(G) + \sqrt{1-\rho_1}\,E(\varepsilon_1) = \sqrt{\rho_1}(0) + \sqrt{1-\rho_1}(0) = 0$$

$$E(Y_2) = E(\sqrt{\rho_2}\,G + \sqrt{1-\rho_1}\,\varepsilon_2) = \sqrt{\rho_2}\,E(G) + \sqrt{1-\rho_2}\,E(\varepsilon_2) = \sqrt{\rho_2}(0) + \sqrt{1-\rho_2}(0) = 0$$

$$Var(Y_1) = Var(\sqrt{\rho_1}\,G + \sqrt{1-\rho_1}\,\varepsilon_1) = \rho_1 Var(G) + (1-\rho_1)Var(\varepsilon_1) = \rho_1(1) + (1-\rho_1)(1) = 1$$

$$Var(Y_2) = Var(\sqrt{\rho_2}\,G + \sqrt{1-\rho_2}\,\varepsilon_1) = \rho_2 Var(G) + (1-\rho_2)Var(\varepsilon_2) = \rho_2(1) + (1-\rho_2)(1) = 1$$

$$Corr(Y_1,Y_2) = Cov(Y_1,Y_2) = E\big((Y_1-E(Y_1)) \times (Y_2-E(Y_2))\big) = E(Y_1Y_2)$$

$$= E\big((\sqrt{\rho_1}\,G + \sqrt{1-\rho_1}\,\varepsilon_1) \times (\sqrt{\rho_2}\,G + \sqrt{1-\rho_2}\,\varepsilon_2)\big) = E(\sqrt{\rho_1}\sqrt{\rho_2}\,G^2) = \sqrt{\rho_1}\sqrt{\rho_2}\,Var(G) = \sqrt{\rho_1}\sqrt{\rho_2}$$

The covariance matrix of $[Y_1, Y_2]$ is:

$$\begin{bmatrix} 1 & \sqrt{\rho_1}\sqrt{\rho_2} \\ \sqrt{\rho_1}\sqrt{\rho_2} & 1 \end{bmatrix}$$

Candidates could use generalized variables such as $E(Y_i)$ but they are expected to substitute back i = 1 and 2 to arrive at covariance as $\sqrt{\rho_1}\sqrt{\rho_2}$ in the final step.

### Examiner Report

Candidates performed as expected on this section. A handful of candidates confused covariance matrix with a correlation matrix and did not derive the variances of $y_{1}$ and $y_{2}$.

## Part b

One of your coworkers suggests modelling the latent variables in a different way, as follows:

$y_n$ are latent variables defined by:

$$y_n = \sqrt{\rho}\,G + \sqrt{1-\rho}\,\varepsilon_n, \quad n = 1, \ldots, N$$

$G, \varepsilon_1, \ldots, \varepsilon_N$ are independent, identically distributed standard normal random variables

$0 \le \rho \le 1$

Explain the implications of using the simplified model your coworker recommends.

### Explanation

- The coworker's structure has a simplistic pattern in the correlation structure. Both bond obligors depend on the global factor G in the same way.
- The coworker's structure has a common covariance between all state variables.
- My structure has each credit counterparty affected by the global state variable in a different way
- My structure will have 3 parameters that need to be estimated. (If this was extended to include a larger portfolio of N bonds it would lead to N+1 parameters, in this case N=2.) Therefore the simplified model could reduce the computational efforts and statistical power of the estimated parameters.

### Examiner Report

Candidates performed below average on this section. While most candidates could point out the statistical feature of the simplified structure, very few of them successfully highlighted the difference against the original structure in order to explain the implications of using the simplified model.

## Part c

You define a default trigger for your model as follows:

$$\mathbb{I}_{\mathcal{D}_n} \equiv \mathbb{I}_{\{y_n \le K_n\}} = \begin{cases} 1: & \text{when firm } n \text{ defaults before time } T \\ 0: & \text{otherwise} \end{cases}$$

You are also given:

$$p_n = \mathbb{E}(\mathbb{I}_{\mathcal{D}_n}), \quad p_{m,n} = \mathbb{E}(\mathbb{I}_{\mathcal{D}_m}\mathbb{I}_{\mathcal{D}_n})$$

Derive an expression for $\rho(\mathbb{I}_{\mathcal{D}_1}, \mathbb{I}_{\mathcal{D}_2})$, the correlation between default variables $\mathbb{I}_{\mathcal{D}_1}$ and $\mathbb{I}_{\mathcal{D}_2}$.

### Explanation

$$\rho(I_{D_1}, I_{D_2}) = \frac{cov(I_{D_1}, I_{D_2})}{\sqrt{var(I_{D_1})}\sqrt{var(I_{D_2})}} = \frac{P(D_1 \cap D_2) - P(D_1)P(D_2)}{\sqrt{P(D_1)(1-P(D_1))}\sqrt{P(D_2)(1-P(D_2))}}$$

The default variable is a Bernoulli random variable which allows us to simplify this further.

$$\frac{P(D_1 \cap D_2) - P(D_1)P(D_2)}{\sqrt{P(D_1)(1-P(D_1))}\sqrt{P(D_2)(1-P(D_2))}} = \frac{p_{1,2} - p_1p_2}{\sqrt{p_1p_2(1-p_1)(1-p_2)}}$$

Note that directly copying from formula sheet without the required derivation would only receive partial credit.

### Examiner Report

Candidates performed below average on this question. Approximately half of the candidates successfully defined correlation and worked through covariances, variances, probabilities of correlated Bernoulli random variables to arrive at the answer using:

## Part d

Explain how the expression for the correlation derived in part (c) compares to the correlation between latent variables $y_1$ and $y_2$.

### Explanation

From part a) of the question, we know that the correlation of the latent variables is:

$\rho(Y_1, Y_2) = \sqrt{\rho_1}\sqrt{\rho_2}$ (note from the simplified model in (b), this simplifies to just $\rho$)

The correlation between default variables is different from the correlation between latent variables. The difference between the two correlations are:

- The correlation for the latent variables and the default variables are similar and are related however they are different. Default correlation depends on the unconditional default probabilities and also on the joint probability of default between the two counterparties
- The latent variables are composed of normal random variables while the default variable is a Bernoulli random variable.

### Examiner Report

Candidates performed poorly on this section. Candidates were not able to explain in statistical terms the differences between the correlation of latent variables and of the correlation of default variables. A few even failed to infer from the correlation expressions to conclude they are different.

## Part e

Your coworker is considering an alternative default trigger specification:

$$\mathbb{I}_{\mathcal{D}_n} = \begin{cases} 1 & \text{if } y_n = K_n \\ 0 & \text{if } y_n \ne K_n \end{cases}, \quad n = 1, \ldots, N$$

$K_n$ are constant

Explain why it would be inappropriate to use this default trigger as defined by your coworker.

### Explanation

Computation of the probability of default is not possible if threshold is defined in this way. The probability of default is $p_n = P(D_n) = P(Y_n = K_n)$. The latent variable is a normal random variable so this probability would not be defined given it is a continuous function.

It would be difficult to interpret this default threshold in real life. The way your coworker has defined probability of default means that default only occurs at a specific value. Hence, this can be interpreted as the obligor defaults only at a specific level of financial health which would not make sense in a real world context.

Note that solely stating that an alternative trigger could be based on a range would only receive partial credits.

### Examiner Report

Candidates performed as expected on this section. Most candidates were able to articulate the nature of point-probability within a continuous distribution; a few were able to extend this interpretation of the default trigger.
