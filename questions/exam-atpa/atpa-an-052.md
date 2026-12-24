---
id: "atpa-an-052"
exam: "Exam ATPA"
topic: "Actuarial Communication"
learning_objective: "Model Explainability and Communication"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Actuarial+Communication
  - Concepts/Link+Function
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6f8da4ca16ba8f39599d5d1d66a4ed3ae90d671dd6fa3da32ca18995ad2aa92d
  sources:
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §2.1.2-2.1.3 PDF pp.14-16 (log link gives multiplicative factors); §9.1 PDF p.99 (a coefficient need not be a causal effect), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "ASB, ASOP No. 41 Actuarial Communications (Dec 2010), §3.1.2 clarity, PDF p.9, sha256:7b3cb1144736290c1a53075f869c8b6514af8c5c24008798e1449a6d9dce1999 — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop041_120.pdf"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §6.2.1 PDF pp.74-76 (testing a drop in deviance needs the deviances and the dispersion), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-atpa/atpa-an-052.md
---

A log-link frequency GLM for personal auto gives a coefficient of 0.405 for an at-fault claim in the prior three years. The finding is going into a two-page summary for the vice-president of personal lines.

Which sentence states the finding best for that reader?

- A) Drivers with an at-fault claim in the last three years are expected to have about 50% more claims than otherwise similar drivers.
- B) Drivers with an at-fault claim in the last three years are expected to have about 40.5% more claims than otherwise similar drivers.
- C) An at-fault claim in the last three years causes a driver's future claims to rise by about 50% compared with similar drivers.
- D) The at-fault indicator enters the log-link GLM with a coefficient of 0.405 and significantly reduces the model's deviance.
- E) Drivers with an at-fault claim in the last three years are expected to have about 150% more claims than otherwise similar drivers.

## Explanation

In a log-link model a coefficient multiplies the expected outcome by $e^{\hat{\beta}}$, other variables held fixed, so the percentage change is

$$e^{0.405} - 1 = 0.499 \approx 50\%$$

A non-technical reader needs that effect in plain units, as a comparison with otherwise similar drivers, without the model's vocabulary. The answer is **A**.

**Why not the others**

- **B** reads the coefficient itself as the percentage change. On the log scale 0.405 is a change of $e^{0.405} - 1 = 50\%$, and the gap between the two widens as the coefficient grows.
- **C** gets the size right but says the claim causes the increase. The model describes an association between the indicator and frequency.
- **D** is written for a modeler, and claims a drop in deviance the results given don't show. Coefficients and deviance mean nothing to this reader, and the sentence never says what happens to frequency.
- **E** takes the multiplier $e^{0.405} = 1.50$ as the percentage increase. A multiplier of 1.50 is 50% more claims, not 150% more.
