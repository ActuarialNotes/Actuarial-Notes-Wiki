---
target: comprehension-questions/exam-fm/fm-cq-249.md
created: 2027-01-02
---

## [F-001] Option A's explanation says the plain average needs equal amounts
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- severity: minor
- status: open
- locus: option A's explanation
- claim: The file says option A "holds only when the same amount is invested in each bond."
- evidence: Portfolio duration is the average of the durations weighted by value (Hartman, BYU Stat 274, Lecture 6, p.23). Equal amounts give 6.33, but other mixes do too. Recomputed: weights of 42.22%, 17.78% and 40% in the bonds with durations 3, 6 and 10 give 0.4222 x 3 + 0.1778 x 6 + 0.4 x 10 = 6.33. Equal amounts are enough for the plain average and are not required. The answer, D, is unaffected.
- source_rank: 3
- proposed_action: - **A** is the result when the same amount is invested in each bond. Other amounts can give another duration, because the weights are the shares of value.
- applied: true
- fingerprint: 737d0be19cb3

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
- checks_run: answered D without seeing the key, matches; compared the range of a weighted average; the plain average 6.33; read every option's explanation; answered again after the correction without seeing the key: D, matches
- sources_checked: Hartman, Brigham Young University, Stat 274 Theory of Interest, Lecture 6, duration of a portfolio, p.23, sha256:86520846eb3d579b9ea44776d458b03137e0df8f1ef478d99eb6b87b16218bbf — https://hartman.byu.edu/docs/274Files/Stat274_Lecture6.pdf; SOA Exam FM Sample Solutions (rev. Dec 2026), Q 354, PDF p.94 (durations weighted by price), sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf
- note: The cited sources support the correct answer. One issue with the wording was found and corrected in this check.
