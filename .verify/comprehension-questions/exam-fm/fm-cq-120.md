---
target: comprehension-questions/exam-fm/fm-cq-120.md
created: 2027-01-02
---

## [F-001] Option C's explanation is true only for payments slightly above $2,000
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- severity: minor
- status: open
- locus: option C's explanation
- claim: "would hold for a payment above \$2,000, which draws the fund down a little each year."
- evidence: Option C says the fund makes more than 25 payments and then runs out. At 4%, $50,000 supports 25 payments of $3,200.60, because 50,000 divided by the 25-year annuity factor is 3,200.60. A larger payment gives fewer than 25: at $5,000 a year the fund lasts about 13 payments.
- source_rank: 5
- proposed_action: Replace with: "- **C** would hold for a payment a little above \$2,000, which draws the fund down slowly."
- applied: true
- fingerprint: 130a415a7e67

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
- checks_run: answered D without seeing the key, and it matches; compared with the source: 50,000 × 0.04 = 2,000; the number of payments recomputed for payments above $2,000; every explanation line read; answered again after the correction without seeing the key: D, matches
- sources_checked: Hartman, Theory of Interest Lecture 3: Annuities (Brigham Young University), perpetuities, slide 25, sha256:a1dd8de2e2620e96606c71bfd18bda5137526131344366e6d330e63da536f67a — https://hartman.byu.edu/docs/274Files/Stat274_Lecture3.pdf
- note: The cited sources support the correct answer. One issue with the wording was found and corrected in this check.
