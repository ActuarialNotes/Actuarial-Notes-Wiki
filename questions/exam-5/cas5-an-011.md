---
id: "cas5-an-011"
exam: "Exam 5"
topic: "Bayesian Credibility"
learning_objective: "Ratemaking"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Bayesian+Credibility
  - Concepts/Bayes+Theorem
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:92069c40952c4a5ceb3e0ea2c8e589c8648e071fd9c8e99e07e485158523a73e
  sources:
    - "Frees et al., Loss Data Analytics (open text), Ch.9, §9.5, posterior from Bayes' theorem and the expected loss given past losses, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html"
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.12, Bayesian Analysis, p.223 (PDF p.235), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-5/cas5-an-011.md
---

An insurer's policies belong to two classes that can't be told apart when a policy is written. Each policy has at most one claim a year, and its class doesn't change. Given the class, years are independent.

| Class | Share of policies | Annual claim probability |
|---|---|---|
| Low | 70% | 0.05 |
| High | 30% | 0.20 |

Every claim costs \$4,000. A policy chosen at random had a claim in its first year.

Calculate the policy's expected claim cost in its second year, using Bayesian credibility.

- A) \$380
- B) \$500
- C) \$579
- D) \$800
- E) \$4,000

## Explanation

Multiply each class's prior share by the probability of the observed claim:

$$
\begin{align*}
\text{Low} &: 0.70 \times 0.05 = 0.035 \\
\text{High} &: 0.30 \times 0.20 = 0.060 \\
\text{Total} &= 0.095
\end{align*}
$$

The posterior probabilities are:

$$
\begin{align*}
P(\text{Low} \mid \text{claim}) &= 0.035 / 0.095 \\
&= 0.3684 \\
P(\text{High} \mid \text{claim}) &= 0.060 / 0.095 \\
&= 0.6316
\end{align*}
$$

Weight each class's claim probability by its posterior probability, then multiply by the cost of a claim:

$$
\begin{align*}
\text{Expected claims} &= 0.3684 (0.05) + 0.6316 (0.20) \\
&= 0.1447 \\
\text{Expected cost} &= 4{,}000 \times 0.1447 \\
&= \mathbf{579}
\end{align*}
$$

The answer is **C**.

**Why not the others**

- **A** uses the prior shares, 70% and 30%, and ignores the claim in the first year.
- **B** gives the two classes equal weight.
- **D** assumes the policy must be in the high class. The claim makes that class more likely, not certain.
- **E** uses the policy's own experience alone, one claim in one year.
