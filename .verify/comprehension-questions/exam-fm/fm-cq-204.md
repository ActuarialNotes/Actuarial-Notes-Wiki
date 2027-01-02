---
target: comprehension-questions/exam-fm/fm-cq-204.md
created: 2027-01-02
---

## [F-001] Option C also tells a premium from a discount
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- severity: major
- status: open
- locus: option C and its explanation
- claim: "C) The coupon divided by the price paid", explained as "divides by the price, the very amount the comparison is meant to place."
- evidence: The coupon over the price gives the same verdict as the coupon over the redemption value. From P = C + (Fr - Ci)a and ia = 1 - v^n, Fr - iP = (Fr - Ci)v^n, so Fr/P is above i exactly when Fr/C is above i. For this bond over 10 periods: at i = 5%, P = 1,107.91, and 60/P = 5.416% is above 5% (premium); at i = 5.85%, P = 1,039.44, and 60/P = 5.772% is below 5.85% (discount). The modified coupon rate, option A, is the standard comparison (SOA Sample Solution 135, PDF p.37), but a reader who chooses C has a test that works.
- source_rank: 5
- proposed_action: Replace option C with "The coupon divided by the average of its face amount and redemption value", and its explanation with "averages two amounts. Premium or discount is judged against the redemption value alone."
- applied: true
- fingerprint: 69fa62f18aee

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
- checks_run: answered without seeing the key: A, matches; 60/1,050 = 5.71% compared with the yield; option C tested algebraically; every line of the explanation checked; answered again after the correction without seeing the key: A, matches
- sources_checked: Hartman, Stat 274 Theory of Interest, Lecture 5: Bonds (Brigham Young University), premium and discount formula, g against j, PDF p.8, sha256:de2549f317b673627e1aa6c895eabab46ef789bc91143118baf814b2706ffbfa — https://hartman.byu.edu/docs/274Files/Stat274_Lecture5.pdf; SOA Exam FM Sample Solutions, Q135, PDF p.37: the modified coupon rate is compared with the yield rate, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf
- note: The cited sources support the correct answer. One issue with the wording was found and corrected in this check.
