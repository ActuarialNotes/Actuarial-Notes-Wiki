---
id: "pcpa-an-001"
exam: "Exam PCPA"
topic: "Business Strategy"
learning_objective: "Model Interpretation and Presentation"
difficulty: easy
type: matching
bloom: understand
wiki_link:
  - Concepts/Business+Strategy
  - Concepts/Predictive+Analytics
  - Concepts/Logistic+Regression
  - Concepts/Pure+Premium
answer: "1C 2A 3E 4B"
points: 1
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:8a72c95ae4adbf002749632175da4fcae6f4698fc4031333197f80a350683dfb
  sources:
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §2.7-2.8 PDF pp.29-35 (severity, frequency, pure premium targets; binary targets: whether a policyholder will renew, whether a claim exceeds a threshold); §3.1 PDF p.41 (goal may be a rating plan, underwriting criteria or renewal probability), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-pcpa/pcpa-an-001.md
---

A commercial property insurer will build a separate predictive model for each business goal below. Match each goal to the target variable its model should predict. Each option is used at most once.

## Items
1. Choose which new submissions get an on-site inspection, because a few very large losses drive the results.
2. Set new rating relativities for the policies written next year.
3. Choose which expiring policies the service team should phone before they leave for a competitor.
4. Plan how many adjusters to hire for next year's claims.

## Matches
- A) Pure premium per unit of exposure
- B) Expected number of claims
- C) Probability that a policy has a large loss
- D) Average amount of a claim, given that one occurs
- E) Probability that a policy renews

## Explanation
The business goal decides what the model predicts.

**Item 1: C.** The decision is yes or no for each submission, and what matters is whether a large loss is likely. **D** is the tempting choice. It describes the size of a claim once there is one and ignores how likely the policy is to have one.

**Item 2: A.** A relativity compares the expected loss cost of one class of policy with another, so the model needs losses per unit of exposure. **B** leaves out the cost of the claims, and **D** leaves out how often they happen.

**Item 3: E.** The service team can only affect whether the customer stays, so the model predicts renewal. **A** would rank policies by how costly they are, which doesn't say who is about to leave.

**Item 4: B.** Adjusters' workload depends mainly on how many claims arrive. **A** and **D** are dollar amounts, and one large claim would move them far more than it moves the workload.

**D** is not used. An average claim amount is one half of a frequency and severity model for pricing, and none of the four goals needs it alone.
