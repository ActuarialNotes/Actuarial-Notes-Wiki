---
id: "inv201-qfiqf-2022s-q12"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Option Greeks"
learning_objective: "Applications and Risks of Derivatives"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Option+Greeks
  - Concepts/Black-Scholes+Model
  - Concepts/Call+Option
  - Concepts/Put+Option
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:465b047eae20f453c5c9c029a98050fd57020198cb7d746c410e60fa2d8fc535
  sources:
    - "SOA INV 201 curated past questions, Spring 2022, Question 12, PDF pp. 61-62, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Spring 2022, Question 12, PDF pp. 131-133, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2022s-q12.md
---

Assume the Black-Scholes (B-S) framework.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q12-1.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q12-2.png)

## Part a

Show that the Gamma of the European call is:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q12-3.png)

### Explanation

The SOA's published set has no model solution for this part.

> [!note] Editor's note
> Differentiating the call price gives $\frac{\partial C}{\partial S} = N(d_1) + \frac{S N'(d_1) - Ke^{-rT}N'(d_2)}{S\sigma\sqrt T}$, where $T$ is the time to expiry. The second term is zero by the identity given, so delta is $N(d_1)$. Differentiating again gives $\Gamma = \frac{N'(d_1)}{S\sigma\sqrt T}$. *Solution by Actuarial Notes (not yet checked by a person).*

### Examiner Report

Overall, candidates performed well on this question. For part a, to receive full credit, candidates must also show the derivation of the first derivative. For part e, to receive full credit, candidates must provide appropriate critique that is consistent with the source material.

## Part b

Prove that the Gamma of a European call is equal to the Gamma of an otherwise equivalent European put.

### Explanation

Apply the put-call parity equation:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q12-5.png)

## Part c

Identify whether each of the following statements is true or false. Briefly justify your answer.

(i) Gamma approaches 0 for deep-in-the money calls.

(ii) Gamma approaches 1 for deep-out-of-the-money puts.

(iii) For an out-of-the-money option with an underlying asset price that is exhibiting low volatility, Gamma is expected to be relatively low.

(iv) For an option that happens to be right at-the-money very near to the expiry date, a stable Gamma is likely to be observed.

### Explanation

(i) True. For deep-in-the-money calls, the delta has to stay close to +1. The delta will not change much irrespective of the change in the price of the underlying, and thus the rate of change (i.e., gamma) must be close to 0.

(ii) False. For deep out-of-the-money puts, the delta has to stay close to 0. Changes in delta will be strictly limited and so gamma must be close to 0.

(iii) True. Due to low volatility, the probability that the price of the underlying will cross the strike price before the expiry date is relatively low, so we should not expect a strong sensitivity of the delta of the option to changes in the price of the underlying asset.

(iv) False. For small increases or decreases in the price of the underlying, the option delta will quickly converge to 1 or 0 for call or to -1 to 0 for put, so gamma is very unstable.
