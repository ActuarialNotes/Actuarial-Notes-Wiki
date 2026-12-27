---
target: Concepts/Capital and Surplus.md
created: 2026-12-23
---

## [F-001] Ceding commission and surplus
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:03Z/d840
- date: 2026-12-23
- severity: major
- status: open
- locus: Reinsurance and capital outside the U.S., statutory paragraph
- claim: A ceding commission that repays acquisition costs raises surplus at once, with no limit stated.
- evidence: NAIC manual SSAP 62R ¶76 (PDF p.450): commission above the anticipated acquisition cost of the business ceded is set up as a liability and amortised pro rata over the period of the agreement.
- proposed_action: Add the limit.
- applied: true
- fingerprint: 94ba88fc05d0

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:03Z/d840
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Limit added.

## [F-002] Extraordinary dividend rule unsourced
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:03Z/d840
- date: 2026-12-23
- severity: minor
- status: open
- locus: Dividends and other regimes
- claim: Dividends above a statutory threshold need the regulator's prior approval.
- evidence: Not found in a source that could be opened. Odomirok printed p.58: dividends only out of unassigned surplus, subject to specific state requirements. SSAP 72 ¶22: disclose the profits payable as ordinary dividends and whether each was ordinary or extraordinary.
- proposed_action: Say what the sources say.
- applied: true
- fingerprint: 05f79c4f1f29

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:03Z/d840
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Sentence replaced with the sourced rules.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T23:03Z/d840
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every example recomputed in a script and agrees. Surplus roll-forward, components, direct charges and credits, action levels, credit only for a real transfer of risk, and net cost of reinsurance held deferred (¶65) or expensed for past events (¶65A) read against the sources.
- sources_checked: Odomirok et al., Financial Reporting Through the Lens of a Property/Casualty Actuary (CAS, 2014), printed pp.54-58, 229-284, 302-305, sha256:eee4cf26c25cc24d4802029ecc44bbc9b419f2bfa9d1859e6e808884a0ec04e6 — https://www.casact.org/sites/default/files/database/studynotes_odomirok-etal_financial-reportingv4.pdf; NAIC, Accounting Practices and Procedures Manual, March 2025, Part 1 (Indiana DOI copy), SSAP 62R ¶76, SSAP 65 ¶10, SSAP 71 ¶2, SSAP 72 ¶2-22 (PDF pp.450, 493, 525, 529-534), sha256:a29e7223b53854eff1beb79c3fd6a969c54529d2dacc74510ea122a5c7b4ad13 — https://www.in.gov/idoi/files/INDAP25-Pt-1.pdf; IFRS 17 as adopted by Regulation (EU) 2021/2036, ¶65, 65A, sha256:c3fd00c0bff726d1886fffc0404815217cba23a84d155d681cfbf9fa631ec315 — https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32021R2036; IAA, A Global Framework for Insurer Solvency Assessment (2004), ¶5.60 (PDF p.43), sha256:8fa96eab138b3858cf7e9031e49478e241948df3ebc357e3a44bb4b449c83c3d — https://www.casact.org/sites/default/files/2021-05/6I_IAA_Solvency.pdf; Skadden, The Prudential Solvency Regime of China (Sept 2025), reinsurance credit, sha256:02a50feedd4587f5ac316910fac68eb9faa79a0da1817a3ecf5f0592e66b06b7 — https://www.skadden.com/insights/publications/2025/09/chapter-7-the-prudential-solvency-regime-of-china; NAIC, Risk-Based Capital (RBC) for Insurers Model Act #312 (Jan 2012), action levels, sha256:973063eff4e1d044765b1d06e88d025da452d900d587faadd85528ba4c45bf63 — https://content.naic.org/sites/default/files/model-law-312.pdf
