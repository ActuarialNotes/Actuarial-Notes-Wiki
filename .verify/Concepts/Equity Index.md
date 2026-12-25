---
target: Concepts/Equity Index.md
created: 2026-12-25
---

## [F-001] The weight falls by less than half
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:04Z/a871
- date: 2026-12-25
- severity: minor
- status: open
- locus: Stock splits and the divisor, example, last bullet
- claim: A’s weight in the index has nearly halved.
- evidence: A’s weight is 110/189 = 58.2% before the split and 55/134 = 41.0% after it, a fall of 29%. Its share price halves; its weight doesn’t.
- proposed_action: "A’s weight in the index falls from 58% to 41%, although nothing about the company changed."
- applied: false
- fingerprint: 98d6fb78666d

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:04Z/a871
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Every formula and worked figure recomputed. Index and divisor formulas, float, and the biases of each weighting scheme hold.
- sources_checked: STOXX Calculation Guide, sections 7.1 and 7.2, sha256:a574cb3ecaca79ce9448385d52be0042ce66ae91f083aa404df4f91ce4098ff2 — https://www.stoxx.com/document/Indices/Common/Indexguide/stoxx_calculation_guide.pdf; SOA, INV 101 Curated Past Exam Solutions, questions 5 and 42, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf; Thomas, Clare and Motson, An Evaluation of Alternative Equity Indices, Part 2: Fundamental Weighting Schemes (2013), sha256:02dce5fd5ace05ca5df1b85eded419f3b54db385d3ae7395caa2ffca39a0bc8b — https://openaccess.city.ac.uk/id/eprint/16843/1/An%20evaluation%20of.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The page now gives a fall from 58% to 41%, which is right.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. The changes were compared with the sources and every example was recalculated.
- sources_checked: STOXX Calculation Guide, sections 7.1 and 7.2, sha256:a574cb3ecaca79ce9448385d52be0042ce66ae91f083aa404df4f91ce4098ff2 — https://www.stoxx.com/document/Indices/Common/Indexguide/stoxx_calculation_guide.pdf; SOA, INV 101 Curated Past Exam Solutions, questions 5 and 42, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf; Thomas, Clare and Motson, An Evaluation of Alternative Equity Indices, Part 2: Fundamental Weighting Schemes (2013), sha256:02dce5fd5ace05ca5df1b85eded419f3b54db385d3ae7395caa2ffca39a0bc8b — https://openaccess.city.ac.uk/id/eprint/16843/1/An%20evaluation%20of.pdf
