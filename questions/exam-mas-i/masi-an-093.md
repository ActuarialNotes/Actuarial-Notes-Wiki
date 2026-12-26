---
id: "masi-an-093"
exam: "Exam MAS-I"
topic: "Model Structure"
learning_objective: "Extended Linear Models"
difficulty: easy
type: matching
bloom: understand
wiki_link:
  - Concepts/Model+Structure
  - Concepts/Link+Function
  - Concepts/Poisson+Regression
  - Concepts/Logistic+Regression
  - Concepts/Gamma
  - Concepts/Tweedie+Distribution
  - Concepts/Response+Variable
answer: "1D 2C 3A 4B"
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:7be842f46169875286fd2fe24efd8d8359570d869af180805b8d55f2a27a276f
  sources:
    - "Goldburd, Khare & Tevet, Generalized Linear Models for Insurance Rating, CAS Monograph No. 5 (CAS syllabus reading for MAS-II, Exam 8 and PCPA), 2.6 exposure offset ln(exposure) for a claim count with varying term lengths, PDF p.28; 2.5 weights, average severity row weighted by claim count, PDF pp.26-27; 2.7.1 gamma severity, PDF p.29; Tweedie density with a point mass at 0, PDF p.34; 2.8 logistic regression, renewal as a binary target, logit link, PDF pp.35-36, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "Larsen, \"Generalized Linear Models\", CAS Study Note (rev. June 2016), MAS-I reading, Tweedie distributions: 1 < p < 2 compound Poisson-gamma for data combining zeros with continuous positive values, PDF p.2, sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf"
    - "CAS Exam MAS-I Content Outline 2026, Domain C tasks 1-9 and readings (Dobson & Barnett, Hogg, James et al., Larsen), PDF p.5, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-i/masi-an-093.md
---

A personal auto insurer is building four GLMs from the same policy file. For each response described below, choose the response distribution and link that best match the behaviour of the data. An option may be used more than once or not at all.

## Items
1. Loss cost per policy: about 92% of policies have no loss, and the rest have a positive, right-skewed loss amount.
2. Whether each policy renews at its next term (yes or no).
3. The number of claims each policy reports during its term, with terms of different lengths.
4. The average size of the claims of each policy that had at least one claim: always positive, right-skewed, with a standard deviation roughly proportional to the mean.

## Matches
- A) Poisson, log link
- B) Gamma, log link
- C) Binomial, logit link
- D) Tweedie with power $p$ between 1 and 2, log link
- E) Normal, identity link

## Explanation
**Item 1: D.** A response with a point mass at zero and a continuous, skewed positive part is the compound Poisson-gamma, the Tweedie distribution with $p$ between 1 and 2; the log link keeps fitted loss costs positive and multiplicative. **B** cannot handle the zeros (a Gamma has no mass at zero), **A** is for integer counts, and **E** would ignore both the spike and the skew.

**Item 2: C.** A yes/no outcome is Bernoulli (binomial with one trial); the logit link maps the probability onto the whole real line, so fitted probabilities stay between 0 and 1. **E** (a linear probability model) can give fitted values outside $[0, 1]$, and **A** treats the outcome as a count that could exceed 1.

**Item 3: A.** Non-negative integer counts are modelled with a Poisson response; the log link makes rating factors multiplicative and lets the different term lengths enter as an offset of $\ln(\text{exposure})$. **C** would need a fixed maximum number of claims, and **B** and **D** are for amounts, not counts.

**Item 4: B.** Positive, skewed amounts whose standard deviation grows in proportion to the mean have variance $\phi\mu^2$, the Gamma variance function; the log link gives multiplicative relativities. Because only policies with a claim are in this data set there are no zeros, so **D**'s point mass at zero is unnecessary, and **E** assumes a constant variance and allows negative fitted values. (Average severities should also carry the claim count as a prior weight.)
