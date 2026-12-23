---
target: Concepts/Telematics.md
created: 2026-12-23
---

## [F-001] Several telematics details are not in the study note
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:33Z/a0a1
- date: 2026-12-23
- severity: minor
- status: open
- locus: The two kinds of data; Devices; Issues
- claim: Distance is a driving condition, and phone use, weather, traffic and fuel use are part of the list.
- evidence: The SOA study note p.2 lists distance under driver behaviour and road conditions, not weather or traffic. Its device table on p.3 does not say an app records phone use.
- source_rank: 1
- proposed_action: Follow the lists and device table of the study note.
- applied: true
- fingerprint: d59cd16941ce

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:33Z/a0a1
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page from the source named in the finding.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:33Z/a0a1
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every statement compared with the source; example recomputed in code; links and page shape
- sources_checked: Cappelletti, Usage-Based Insurance and Telematics (SOA study note, May 2025), pp.1-12, sha256:db60198cae953a706ebc7ec772ead8ee4119cef8d1a524c45bed6ecc67c39613 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-ubi-telematics.pdf
