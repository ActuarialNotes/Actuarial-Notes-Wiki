---
target: Concepts/Management Science.md
created: 2026-12-23
---

## [F-001] The five stages had no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: minor
- status: open
- locus: Opening list
- claim: The work moves through data, model, algorithm, insight and decision.
- evidence: No SOA document or text that was opened gives these stages. Bradley, Hax and Magnanti, Applied Mathematical Programming, section 5.2, gives five: formulating the model, gathering the data, obtaining an optimal solution, applying sensitivity analysis, and testing and implementing the solution. The list now follows it.
- source_rank: 3
- proposed_action: Replace the list.
- applied: true
- fingerprint: 524ad881ae52

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed in the file from the source named in the evidence.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every statement and formula checked against the sources; every example worked again in code; shape check run
- sources_checked: Bradley, Hax and Magnanti, Applied Mathematical Programming (MIT), chapter 1, sha256:b3021d306933bb61b4b7fc3872063f64c717e81b3a0867bd1eced8749a12ef12 — https://web.mit.edu/15.053/www/AMP-Chapter-01.pdf; Bradley, Hax and Magnanti, Applied Mathematical Programming (MIT), section 5.2, sha256:420468a771faaae10556907c0c65682f194e631dc2e6171efd43a27372a06a67 — https://web.mit.edu/15.053/www/AMP-Chapter-05.pdf; SOA, CP 311 Curated Past Exam Solutions, pp. 106-109 (models and active management) of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf
