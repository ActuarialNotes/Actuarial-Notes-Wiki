---
target: questions/exam-f3ila/f3ila-an-038.md
created: 2026-12-24
---

## [F-001] A source was missing
- entry_type: finding
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- severity: minor
- status: open
- locus: Source line
- claim: The quantile formula had no source.
- evidence: McNeil (1997), PDF p.16, derives the same quantile formula for the generalized Pareto distribution.
- source_rank: 3
- proposed_action: Name the source.
- applied: true
- fingerprint: 8528d9b06c25

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The source is now named. The question and answer did not change.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Answered before reading the key, then compared; every number recomputed in code; the explanation and each wrong option read against the source; checked against its syllabus line.
- sources_checked: McNeil, Estimating the Tails of Loss Severity Distributions Using Extreme Value Theory, ASTIN Bulletin 27 (1997), quantile formula, PDF p.16, sha256:8ca94ad74c39c419443d988ce11b36b8a016ecae19e229bc11b7d13f4d00e3ed — https://www.casact.org/library/astin/vol27no1/117.pdf; CIA, Use of Models (January 2017), sections 2.1, 2.5, 4.1-4.3, sha256:45c5af8ea1cbe24ccff430365d8aa14be1b6d5be22be10744566267af0b5abb9 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35195&fid=14694
