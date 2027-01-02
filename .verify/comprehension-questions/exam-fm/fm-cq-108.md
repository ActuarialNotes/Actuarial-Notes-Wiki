---
target: comprehension-questions/exam-fm/fm-cq-108.md
created: 2027-01-02
---

## [F-001] The balloon payment is described as the added amount, not the whole last payment
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- severity: minor
- status: open
- locus: explanation, second sentence
- claim: The explanation says of the smaller payment, "Added to the 8th payment it is a balloon payment".
- evidence: In the SOA sample solutions, Q 272 (PDF p.71), the regular payment is 5,000 and the balance left is 4,236.70, and "balloon equals 5000 + 4236.70 = 9236.70". The balloon payment is the whole enlarged last payment, and the added amount is only part of it.
- source_rank: 1
- proposed_action: Added to the 8th payment, it makes that payment a larger balloon payment. Made on its own at time 9, it is a drop payment.
- applied: true
- fingerprint: 6906b7755e6f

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
- checks_run: answered by a second checker without seeing the key: C, matches; treatment of the fractional payment; every wrong option checked
- sources_checked: SOA Exam FM Sample Solutions, Q 89, n = 215.78 means 215 full payments and a fractional payment at the end of month 216, PDF p.25, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions, Q 129, n = 35.8455 and drop payment at 36, PDF p.36, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions, Q 272, balloon payment, PDF p.71, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf
- note: The cited sources support the correct answer. One issue with the wording was found and corrected in this check.
