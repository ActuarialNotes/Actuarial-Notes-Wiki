---
target: comprehension-questions/exam-fm/fm-cq-156.md
created: 2027-01-02
---

## [F-001] The question does not say the remainder is too small for another full payment
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- severity: major
- status: open
- locus: stem and option D's explanation
- claim: The stem says only that "Nine full payments of $K$ leave a remainder owing", and the explanation says option D "cannot happen. If the remainder with interest were $K$ or more, another full payment could be made."
- evidence: The payment at time 10 is smaller than K only if the remainder with a period's interest is below K, and the stem does not give that condition. SOA sample question 232 (p.96) has ten payments of 250 on a loan of 4,000 at 5%, then a much larger payment a year later, which the SOA calls a balloon payment. On that loan the amount owing after nine payments is 3,448.67, and with a year's interest it is 3,621.11, far above 250. Option A would then describe the payment at time 10. The BYU loans lecture (slide 21) reaches a smaller payment only because the number of full payments is the whole-number part of n.
- source_rank: 1
- proposed_action: Say in the question that the remainder is too small for a tenth full payment.
- applied: true
- fingerprint: cd5ed5ca88f8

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
- confidence: medium
- checks_run: answered B without seeing the key, and it matches; compared with the source: the definitions of both endings; the size of the time 10 payment recomputed for a small and a large remainder; every explanation line read; answered again after the correction without seeing the key: B, matches
- sources_checked: Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), drop and balloon payments, slide 21, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf; Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), loan terminology, slide 3, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf; SOA Exam FM Sample Questions (rev. Aug 2026), Q 232, balloon payment a year after the last level payment, questions PDF p.96, sha256:801a89ce4fa585441c6476f07a7edbbe67f2efaea049321ba1c636d51666065b — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf
- note: The cited sources support the correct answer. One issue with the wording was found and corrected in this check.
