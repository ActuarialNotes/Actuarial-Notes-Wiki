---
target: Concepts/Data Reconciliation.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Uses read in the SOA objectives, ASOP No. 56 section 3.6 and ASOP No. 23 section 3.3; both examples recomputed.
- sources_checked: SOA, FAP Module Objectives (2020), p.28, Section 6 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf (sha256 e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11); ASB, ASOP No. 56, Modeling, s.3.6.1(a), 3.6.2 — https://www.actuarialstandardsboard.org/wp-content/uploads/2020/01/asop056_195-1.pdf (sha256 fba1fcec717852b4ce7611104841f39659e94cbe46f4dfb7d621b2cbf8e41f33); ASB, ASOP No. 23, Data Quality, s.2.5, 3.3, 3.8 — https://www.actuarialstandardsboard.org/asops/data-quality/ (sha256 69618a59d8106dbbd907101fa0713b359f67733f629311684b0380d2c4893c36)

## [F-001] Statements the sources don't support
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Reconciling model results; warning
- claim: A change is split by altering one item at a time, and a gap comes from chance, a wrong assumption or an unsuited model.
- evidence: ASOP No. 56, section 3.6.1, asks for output to be reconciled to prior runs given the changes made, without prescribing a method. The SOA objectives say only that reconciliation helps verify the model was appropriate.
- source_rank: 3
- proposed_action: Use the sources' wording and show offsetting errors by arithmetic.
- applied: true
- fingerprint: b4c9fa8ecefb

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page. Use the sources' wording and show offsetting errors by arithmetic.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: Read again sentence by sentence. Each statement outside the examples is supported by a listed source or follows from one by arithmetic or logic. The examples are invented scenarios.
- sources_checked: SOA, FAP Module Objectives (2020), p.28, Section 6 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf (sha256 e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11); ASB, ASOP No. 56, Modeling, s.3.6.1(a), 3.6.2 — https://www.actuarialstandardsboard.org/wp-content/uploads/2020/01/asop056_195-1.pdf (sha256 fba1fcec717852b4ce7611104841f39659e94cbe46f4dfb7d621b2cbf8e41f33); ASB, ASOP No. 23, Data Quality, s.2.5, 3.3, 3.8 — https://www.actuarialstandardsboard.org/asops/data-quality/ (sha256 69618a59d8106dbbd907101fa0713b359f67733f629311684b0380d2c4893c36)
