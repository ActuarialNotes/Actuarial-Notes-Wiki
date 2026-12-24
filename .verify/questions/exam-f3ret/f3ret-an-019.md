---
target: questions/exam-f3ret/f3ret-an-019.md
created: 2026-12-24
---

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- status_set: in_review
- checks_run: Statements 1 and 2 agree with the final guideline. Statement 3 rests on a sentence that is in the 2022 draft and not in the final text.
- sources_checked: CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), section 7.4, pp. 24-28, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101; CAPSA, ESG Considerations in Pension Plan Management, consultation draft of 9 June 2022, sha256:98fa75ccf508c6f1e899ce47c28c14f8fe54dcdde275abb54f854aa78e6bb6b3 — https://www.capsa-acor.org/Documents/View/1914

## [F-001] The guideline cited was a draft, and the final text drops the rule statement 3 rests on
- entry_type: finding
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- severity: major
- status: open
- locus: Part a, answer 3; Source line
- claim: The guideline says that administrators may use ESG information as the deciding factor between investment options with equivalent expected risk and return.
- evidence: The document cited (View/1914) is the consultation draft of June 2022. CAPSA's final text is Guideline No. 10, section 7.4 (9 September 2024). Read in full, pp. 24-28 say that ESG information used for financial insight is consistent with fiduciary duty and that ignoring material ESG information could be a breach. They say nothing about a tie between equivalent investments.
- source_rank: 1
- proposed_action: Cite Guideline No. 10, section 7.4, View/2101. Replace statement 3 with one the final text settles, such as the duty to consider cost (7.4.2) or models of climate risk built only on history (7.4.5). In part b, 'shouldn't be treated differently from' becomes 'should be considered together with' (7.4.5).
- applied: false
- fingerprint: 4d5418019d1d

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The question now rests on the final Guideline No. 10, section 7.4.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Solved from the stem before reading the answer; key agrees; arithmetic recomputed
- sources_checked: CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), section 7.4, pp. 24-28, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101
