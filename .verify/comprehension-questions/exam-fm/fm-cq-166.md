---
target: comprehension-questions/exam-fm/fm-cq-166.md
created: 2027-01-02
---

## [F-001] A loan's rate can change from one payment to the next
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- severity: minor
- status: open
- locus: option D's explanation
- claim: "D supposes the rate varies by row. One rate $i$ applies to every row."
- evidence: Stated without limit, this is not true of every loan. SOA Exam FM Sample Question 407 (PDF p.172) has a loan at a nominal 4% for five years and 6% afterwards, and the BYU loans lecture (PDF pp.26 and 29) works a loan whose rate changes. Option D is still wrong, because the schedule shows how the payment is split.
- source_rank: 1
- proposed_action: Replace with: "- **D** gives a date and a rate. The schedule shows how the payment is split and what is still owed."
- applied: true
- fingerprint: 82745a99ead5

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: Corrected on 2 January 2027. The question was then answered again without the key, and the answer matches.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: answered without seeing the key: B, matches; columns of the schedule compared; every line of the explanation checked; answered again after the correction without seeing the key: B, matches
- sources_checked: Hartman, Stat 274 Theory of Interest, Lecture 4: Loans (Brigham Young University), one line of the amortization schedule, PDF p.6; example, PDF p.8, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf
- note: The cited sources support the correct answer. One issue with the wording was found and corrected in this check.
