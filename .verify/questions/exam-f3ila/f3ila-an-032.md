---
target: questions/exam-f3ila/f3ila-an-032.md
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
- claim: The only source for the scale was a guide to U.S. property and casualty insurers.
- evidence: AM Best's Life/Health Benchmarking session (2024), p.6, prints the same scale for life and health insurers. The answer stands.
- source_rank: 3
- proposed_action: Name the source.
- applied: true
- fingerprint: f63b60cb945c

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
- sources_checked: AM Best, Understanding BCAR for US Property/Casualty Insurers (June 2026), Exhibit B.8, sha256:afebcec925e92aa7fde31a7afe71637a5d517d663c4c5337d000346cf718133e — https://www3.ambest.com/ambv/ratingmethodology/OpenPDF.aspx?rc=197686; AM Best, Life/Health Benchmarking (2024), p.6, the same scale for life and health insurers, sha256:d2acbf889dd6fac4c9651f745c3a6d72e3d86c96a1c813880314b65812bf80e9 — https://na-admin.eventscloud.com/file_uploads/bba6761bd1bb9b6c3f1baceb020aca31_2024-LifeHealthBenchmarking.pdf
