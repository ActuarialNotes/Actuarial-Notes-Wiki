---
id: "capstone-an-001"
exam: "Exam ACIA-CAPSTONE"
topic: "Sample Space"
learning_objective: "A1. Probability"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Sample+Space
  - Concepts/Mutually+Exclusive+Events
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:7f6d2646a2d9c78055cf3d867f384a56bb7b6d710fcd8e422fe05e003ee6c6ce
  sources:
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed.), section 1.2, sample spaces and events, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-001.md
---

A tenant's insurance policy covers fire and theft. An actuary will record one outcome for each policy year and give each outcome a probability. Which list of outcomes is a sample space for the experiment?

- A) A fire claim; a theft claim; no claim
- B) A fire claim only; a theft claim only; both a fire claim and a theft claim
- C) At least one claim; at least one fire claim; no claim
- D) No claim; a fire claim only; a theft claim only; both a fire claim and a theft claim
- E) No claim; exactly one claim; two or more claims; both a fire claim and a theft claim

## Explanation

The outcomes of a sample space can't occur together, and one of them has to occur whatever happens in the year. List **D** sorts every year by whether there was a fire claim (yes or no) and a theft claim (yes or no), so each year matches exactly one outcome. The answer is **D**.

**Why not the others**

- **A** has no single outcome for a year with both claims. That year matches the first two.
- **B** leaves out a year with no claim, so the probabilities of its outcomes wouldn't add to 1.
- **C** counts a year with a fire claim twice, because a fire claim is also a claim.
- **E** counts a year with one fire claim and one theft claim twice: under "two or more claims" and under "both".
