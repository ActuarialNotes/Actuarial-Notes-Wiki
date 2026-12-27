---
id: "atpa-an-009"
exam: "Exam ATPA"
topic: "Data Quality"
learning_objective: "Working with Data"
difficulty: medium
type: multiple-choice
bloom: evaluate
wiki_link:
  - Concepts/Data+Quality
  - Concepts/Missing+Data
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:0997cbef10dca87fc65d3d4fb40e86455a22da7ef2f7ddd37d4ddb5d6e8afcbb
  sources:
    - "ASB, ASOP No. 23 Data Quality (Doc. 185, Dec 2016), §2.5 a review is not as detailed as an audit; §3.3(a)-(b); §3.8(c) no audit required; §4.1(d)-(e) disclosures, PDF pp.7-12, sha256:784c57a1379b189b234452dc7fe18d391ae86e7f5fb8815d14d35400eb3e7bdf — https://www.actuarialstandardsboard.org/wp-content/uploads/2017/01/asop023_185.pdf"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §4.2 PDF pp.47-48 (deleting records with an error can lose a systematic group; replace and add an error flag), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-atpa/atpa-an-009.md
---

Reviewing a personal auto file before modelling, an actuary plots driver age. The distribution is smooth from 16 to 95, except for a spike of 3,800 policies, about 4% of the file, at an age of exactly 0. Which response is most appropriate?

- A) Learn the field's definition from the data owner, correct the ages from source where practical, treat the rest as missing, and disclose what was done.
- B) Delete the 3,800 records, since an age of 0 is impossible and the remaining 96% of the file is enough to fit the model.
- C) Keep the ages as recorded, since the model will fit a separate relativity to them and the fit will absorb the problem.
- D) Replace each 0 with the file's mean age, with no indicator, so that the variable has no gaps when the model is fitted.
- E) Audit every transaction in the policy administration system before using any part of the file for the model.

## Explanation

A spike at one round or extreme value, out of line with an otherwise smooth distribution, is a typical sign of a placeholder code. An age of 0 is often a default written when the field was left blank, so these are missing values in disguise. The actuary first learns why the values occur, corrects them from the source where practical, and otherwise sets them to missing and handles them explicitly, for example with an imputed value and a missing-value flag. The questionable values and the steps taken are disclosed. The answer is **A**.

**Why not the others**

- **B** deletes whole records, discarding their other information, and removes whichever group tends to leave age blank. Setting the value to missing keeps the record.
- **C** lets the model fit a relativity to "age 0", which describes no driver.
- **D** imputes without a flag, so the model cannot tell the filled values from real ones.
- **E** overstates what is required. ASOP No. 23 asks for a review of the data for reasonableness and consistency, not an audit.
