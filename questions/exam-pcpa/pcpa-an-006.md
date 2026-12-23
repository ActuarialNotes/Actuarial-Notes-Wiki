---
id: "pcpa-an-006"
exam: "Exam PCPA"
topic: "Stakeholder Reporting"
learning_objective: "Dealing with Data"
difficulty: hard
type: multiple-choice
bloom: evaluate
wiki_link:
  - Concepts/Stakeholder+Reporting
  - Concepts/Data+Quality
  - Concepts/Missing+Data
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:cf0279f882b134edb7dacb313129e3aa9ca1b2db4c9ab59e1c94a01d67a73b3f
  sources:
    - "ASB, ASOP No. 23 Data Quality (Doc. 185, Dec 2016), §2.1 appropriate data, §3.2(b) selection and alternative data, PDF pp.7-8; §3.5 reliance on data supplied by others, subject to §§3.3-3.4 and disclosed, PDF p.10, sha256:784c57a1379b189b234452dc7fe18d391ae86e7f5fb8815d14d35400eb3e7bdf — https://www.actuarialstandardsboard.org/wp-content/uploads/2017/01/asop023_185.pdf"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §4.1 PDF p.47 (asking for predictive data that isn't collected today), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-pcpa/pcpa-an-006.md
---

An actuary is building a model to price new commercial property policies. The head of underwriting offers a file of roof-condition scores and says the score is the best predictor of loss in the company. The actuary learns that:

- 1,080 of the 9,000 policies in the modelling data have a score.
- 970 of those 1,080 were scored by an adjuster visiting after a claim.
- No score is available when a new policy is quoted.

How should the actuary treat the score for this model?

- A) Leave the current scores out, and ask whether roofs could be scored before a quote
- B) Use the scores, since the head of underwriting is an expert on what drives losses
- C) Use the scores, since policies with a score have far more claims than those without
- D) Use the scores, after giving the other 7,920 policies the average score
- E) Leave the scores out, since an actuary may not rely on data another department supplies

## Explanation
Data are appropriate when they suit the model's purpose, which here is to price a policy before any claim has happened. About 90% of the scores (970 of 1,080) exist because a claim happened, and none would be known at the time of a quote. The score mostly records the outcome the model is meant to predict. The underwriter's idea may still be right, so the actuary asks for a score that could be collected before the quote. The answer is **A**.

**Why not the others**

- **B** takes the expert's word in place of a check. The underwriter's knowledge is a good reason to look at roof condition, but it doesn't make this file suitable.
- **C** has cause and effect the wrong way round. Scored policies have more claims because a claim is what led to most of the scores.
- **D** fills the gaps and keeps the problem. The recorded scores would still come mostly from policies that had a claim, and a new policy would still have no score.
- **E** reaches the right action for these scores from a rule that doesn't exist. An actuary may rely on data supplied by others, subject to review, and discloses the reliance.

**Reading:** ASOP No. 23, Sections 3.2 (selecting appropriate data and considering alternatives) and 3.5 (relying on data supplied by others).
