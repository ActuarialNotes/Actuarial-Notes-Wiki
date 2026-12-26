---
id: "cia-f1pc-2024f-q9"
exam: "Exam F1PC"
topic: "Generalized Linear Model"
learning_objective: "Pricing – segmentation"
difficulty: medium
type: multi-part
no_solution: true
year: 2024
session: Fall
wiki_link:
  - Concepts/Generalized+Linear+Model
  - Concepts/Classification+Ratemaking
  - Concepts/Data+Quality
  - Concepts/Rating+Variable
points: 9
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:f8d6b7997a9df797976263451837aed36938910aaa8cb46f21448ce79c3c0629
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1pc/cia-f1pc-2024f-q9.md
---

You are a consultant who is bidding on a contract with Alpha-2-Omega (A2O) insurance, a medium-sized Canadian property and casualty insurance company. A2O writes residential homeowner insurance throughout Canada, although it primarily provides coverage to homeowners in Ontario and British Columbia. The consulting contract is to help A2O build and implement a generalized linear model (GLM), which will be used in its ratemaking analysis to estimate the pure premium of A2O's business.

## Part a (2 points)

As you are preparing for your interview, propose and explain four questions you would ask A2O to determine whether this project is appropriate for their organization.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part b (1 point)

You were offered the contract, and on your first day, a data scientist who works at A2O approaches you and suggests you use the following variables in your GLM:

1. replacement cost of the home.

2. home type (townhouse or single-family home).

3. age of the home (1-100 years).

4. policy's deductible.

Evaluate whether each of the proposed variables is suitable for use in a GLM and explain any transformations you might make to the variables to make them more suitable for use.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part c (2 points)

Before starting to work on developing the model, you ask Julie, a junior actuarial analyst on the pricing team, to prepare the data for your model.

Referring to the Standards of Practice, explain at least four (4) specific steps you would ask Julie to perform to review and prepare the data before using it in the model.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part d (0.5 points)

Julie sends you the following email while she is working on this task:

Hi,

I remember from the other day that you mentioned to me that I should develop and trend the data to use in the model. I was wondering whether I could just use "year" as a variable, which should pick up effects of time. This might save us some time by not having to develop losses, on-level the premium, etc. What do you think about that approach?

Briefly respond to Julie's email, clearly stating whether or not you believe her suggestion is appropriate in this situation and explaining why.

After receiving the data, you build the following two GLMs:

| GLM 1 | GLM 2 |
|---|---|
| - Factor 1: The replacement cost of the home | - Factor 1: The replacement cost of the home |
| - Factor 2: The home type | - Factor 2: The home type |
| - Factor 3: The age of the home | |

After you have built both models, you ask Julie to help you evaluate the model fit to choose between the models.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part e (1 point)

Evaluate each of the following statements with respect to deviance as a measure of model fit. Explain whether the statement is correct or the conditions under which it is correct:

**(i)** (0.25 point) The deviance statistic measures the deviance between the fitted model with respect to the saturated model.

**(ii)** (0.25 point) When the deviance is negative, the fitted model is unacceptable.

**(iii)** (0.25 point) When the deviance is positive, the fitted model is acceptable.

**(iv)** (0.25 point) The deviance cannot take the value of zero because a perfect model does not exist.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part f (0.5 points)

Julie has sent you the following data on the deviance of each model:

| Models | Deviance |
|---|---|
| GLM 1 | 19.48 |
| GLM 2 | 26.12 |

Recommend the choice of model based on the deviance statistics. Justify your choice.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part g (2 points)

Propose and explain two model enhancements that you would consider implementing in this model. Also explain the consequences of implementing the model without making such enhancements.

### Explanation

No answer yet. The CIA published this paper without solutions.
