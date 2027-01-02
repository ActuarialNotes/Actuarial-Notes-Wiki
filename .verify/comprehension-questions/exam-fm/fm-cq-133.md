---
target: comprehension-questions/exam-fm/fm-cq-133.md
created: 2027-01-02
---

## [F-001] Option B is an interest-only loan unless a sinking fund is also built up
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- severity: minor
- status: open
- locus: option B's explanation
- claim: "is the sinking fund method, in which the whole principal is repaid in one sum at the end of the term."
- evidence: Option B describes only interest payments and a single repayment of principal. The SOA calls that an interest-only loan (sample question 343, p.145). In the University of Texas notes on loan repayment (p.25 and p.28), the sinking fund method also has the borrower paying a level deposit into a separate account each period to build up the principal, and option B mentions no deposits.
- source_rank: 1
- proposed_action: Replace with: "- **B** is an interest-only loan. It becomes the sinking fund method when the borrower also makes regular deposits into a fund that repays the principal at the end."
- applied: true
- fingerprint: 82ecb5395571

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
- checks_run: answered A without seeing the key, and it matches; compared with the source: the definition of amortization and the description of each other option; every explanation line read; answered again after the correction without seeing the key: A, matches
- sources_checked: Hartman, Theory of Interest Lecture 4: Loans (Brigham Young University), loan terminology, slide 3, sha256:02c6d2aa2a893b8ae34152d5f06847c32f0f2db6fcb2f98bddca9e5c1b988369 — https://hartman.byu.edu/docs/274Files/Stat274_Lecture4.pdf; Cudina, Loan Repayment Methods (University of Texas at Austin), amortized loans, p.3, sha256:e180909b9222b51e22216ca96a1f5cce8e0295d87e5d059626a50a312a70c241 — https://web.ma.utexas.edu/users/mcudina/Lecture5_2and3.pdf; Cudina, Loan Repayment Methods (University of Texas at Austin), the sinking fund method, p.25, sha256:e180909b9222b51e22216ca96a1f5cce8e0295d87e5d059626a50a312a70c241 — https://web.ma.utexas.edu/users/mcudina/Lecture5_2and3.pdf
- note: The cited sources support the correct answer. One issue with the wording was found and corrected in this check.
