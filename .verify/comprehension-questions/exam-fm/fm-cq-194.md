---
target: comprehension-questions/exam-fm/fm-cq-194.md
created: 2027-01-02
---

## [F-001] The reason given for option D does not fit its numbers
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- severity: minor
- status: open
- locus: option D's explanation
- claim: "D moves the coupon the wrong way, as though the rate fell to keep the coupon's total fixed."
- evidence: Each coupon is the face value times the coupon rate. If the rate fell to keep the coupon fixed while the face value doubled, each coupon would be unchanged, which is option B. For each coupon to halve, as option D says, the rate would have to fall to a quarter: 2F x r/4 = Fr/2.
- source_rank: 5
- proposed_action: Replace with: "- **D** moves the coupon the wrong way. At a fixed coupon rate, a larger face value gives a larger coupon."
- applied: true
- fingerprint: c5f264a576a1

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
- checks_run: answered without seeing the key: C, matches; each coupon Fr and C = F, with F doubled, recomputed; every line of the explanation checked; answered again after the correction without seeing the key: C, matches
- sources_checked: Hartman, Stat 274 Theory of Interest, Lecture 5: Bonds (Brigham Young University), bond notation: r is per coupon period, each coupon is Fr, PDF p.4, sha256:de2549f317b673627e1aa6c895eabab46ef789bc91143118baf814b2706ffbfa — https://hartman.byu.edu/docs/274Files/Stat274_Lecture5.pdf; SOA, Notation and terminology used for Exam FM, redemption value equals face amount unless stated, PDF p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf
- note: The cited sources support the correct answer. One issue with the wording was found and corrected in this check.
