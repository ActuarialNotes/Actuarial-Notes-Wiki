---
id: "cp351-qfiirm-2020f-q4"
exam: "Exam CP-351"
originally_exam: "Exam QFIIRM"
topic: "Copula"
learning_objective: "Tools and Strategies to Manage ALM Risks"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Copula
points: 6.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:2f3652d0c5868a94d5cd6ee75d5a1bd9f7bb17c30106d1c848dfb705754fed57
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.51-53, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.77-79, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-qfiirm-2020f-q4.md
---

*Part (d) is no longer on this exam and left out.*

You are an analyst in the investment department of a large insurance company. You wish to simulate a collateralized debt obligation (CDO) after calibrating your copula to fit market prices.

## Part a (2 points)

(i) Describe the steps necessary to simulate a loss distribution given random variables $X_{1}$ , $X_{2}$ , ..., $X_{n}$ with distributions $F_{1}$ , $F_{2}$ , ..., $F_{n}$ , and a copula C ( $u_{1}$ , ..., $u_{n}$ ).

(ii) Compare and contrast the use of rank correlation and linear correlation for copula calibration.

### Explanation

(i)

1. From the copula distribution, draw a joint sample of uniforms $(u_1, u_2, \ldots, u_n)$
2. For each uniform calculate the percentile of the risk-distribution $F_i^{-1}(u_i)$
3. Sum the individual distribution percentiles to get the total loss $\sum_i F_i^{-1}(u_i)$
4. Repeat 1-3 for sufficient number of samples to produce the simulated loss disitribution

(ii)

- Both are simple scalar measures that cannot fully specify the joint distribution when the margianls are provided.
- For a given copula, rank correlation is invariant as the marginal distribution changes. This is an advantage not true of linear correlation.

### Examiner Report

Candidate performance was fair on this question. Most candidates could accurately describe the steps to simulate the loss distribution, however some could not sufficiently contrast rank and linear correlations.

## Part b (1 point)

The company is considering purchasing two CDOs – CDO A and CDO B. You have been asked to assess their risks.

CDO A contains 100 equally-weighted, investment-grade issuers. You are given the market prices for the three tranches. Using the one-factor Gaussian copula model, you calculate the correlation needed to replicate the market prices for each tranche, as shown:

| Seniority | Correlation |
|---|---|
| Equity | 20% |
| Mezzanine | 18% |
| Senior | 25% |

Your coworker reviews your results and states:

1. The underlying default dependence structure is not a function of tranche seniority.

2. The correlations should be identical for all tranches.

Critique your coworker's statements.

### Explanation

1. The first statement is correct.

The default behavior of these entities does not depend at all on how a separate entity may combine, tranche and sell exposure.

2. The statement is partially correct.

The one-factor Gaussian model assumes that all underlying entities share a uniform correlation with all others. However, using different correlations for each tranche allows the model to fit to market prices.

### Examiner Report

Candidates performed poorly on this question. Many candidates incorrectly stated that the first statement was false.

## Part c (1.5 points)

CDO B contains 20 equally-weighted issuers. Historical data indicates that this CDO has the following properties:

- Asymmetric default risk, as the issuers are clustered around certain locales/industries
- High tail dependence between the bond issuers

To model defaults on a tranche from this CDO, you are considering the following copulas:

1. Gaussian Copula

2. Student-t Copula

3. Gumbel Copula

Assess the appropriateness of each copula to quantify the risks of this CDO.

### Explanation

- The Gumbel copula is symmetric, so fails to account for the first property. It does exhibit tail dependence.
- A Gaussian copula exhibits no tail dependence, so fails the second property.
- A Student t-copula has tail-dependence and can be asysmmetric with more than two dimensions, which addresses both properties. The Student t-copula is the most appropriate.

### Examiner Report

Candidate performance was fair on this question. Many candidates correctly identified the Gaussian copula as inappropriate; however, some identified Gumbel as most appropriate.

## Part e (1.5 points)

The company has set the following objectives should a similar financial crisis occur:

- Limit the exposure to loss from credit defaults
- Maintain sufficient liquidity to be able to act on potential acquisition opportunities during a crisis

You are developing actions that can be taken to meet the above objectives. In doing so, you take note that your firm has a substantial long position in mezzanine tranches.

You are considering the following potential actions:

1. Sell protection on super-senior tranches instead of mezzanine tranches

2. Reduce the allocation in CDOs and purchase treasuries

3. Purchase credit default swaps (CDS) for hedging

Assess the effectiveness of each action in meeting the company's objectives.

### Explanation

1. Sell protection on super-senior tranches instead of mezzanine tranches

Effective in limited credit losses: It is very unlikely that super-senior tranches would experience any credit losses or material impacts from single-name defaults, even in a financial crisis similar to 2008.

Not effective in maintaining liquidity: The value of the positions could still decrease substantially and may require posting collateral, limiting liquidity, similar to AIG's situation.

2. Reduce the allocation in CDOs and purchase treasuries

Effective in limiting credit losses: Limits direct credit exposure

Effective in maintaining liquidity: Removes risk of collateral calls; also, high-quality bonds provide regular interest income and maintain liquidity in crisis events

3. Purchase credit default swaps (CDS) for hedging

Not effective limiting credit losses: During the financial crisis, mezzanine tranche hedges often failed; indeed standard models sometimes gave hedge ratios with the wrong sign. Current standard models still suffer most of the same defects. A failed hedge would exacerbate the impact of spread widening or default.

Not effective maintaining liquidity: Purchasing a CDS hedge requires regular premium payments, and potentially delayed timing to settlement which can limit liquidity

### Examiner Report

Candidates performed poorly on this question, as most did not comment on the effectiveness of each action for each objective.

## Part f (0.5 points)

Recommend the most appropriate action.

### Explanation

Reducing the allocation in CDOs and purchasing treasuries is the most appropriate action, as it best satisfies both of the company's objectives.

### Examiner Report

Candidates performed well on this question.
