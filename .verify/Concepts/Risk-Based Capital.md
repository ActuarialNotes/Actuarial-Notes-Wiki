---
target: Concepts/Risk-Based Capital.md
created: 2026-12-23
---

## [F-001] Reinsurance split test
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:03Z/d840
- date: 2026-12-23
- severity: major
- status: open
- locus: The reinsurance split between R3 and R4
- claim: Half of the reinsurance charge moves when the reserve charge exceeds the other credit charges plus half the reinsurance charge.
- evidence: Odomirok printed p.259: the reserve RBC must exceed the sum of the credit risk RBC for non-invested assets and reinsurance recoverables. SOA GI 302 solution PDF p.39 says the same (reserve risk charge exceeds the total calculated credit risk charge).
- proposed_action: Use the whole credit charge. The example test becomes 50 > 11; its result does not change.
- applied: true
- fingerprint: 21f9f2113ea6

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:03Z/d840
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Test and example corrected, and the reason replaced with the one the source gives (Odomirok printed p.261).

## [F-002] Unsourced or outdated statements
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:03Z/d840
- date: 2026-12-23
- severity: minor
- status: open
- locus: R_cat and TAC bullets
- claim: Wildfire reported for information while evaluated; credit for capital and surplus notes is capped.
- evidence: Foley April 2026: the NAIC catastrophe risk subgroup exposed adding wildfire to Rcat, with convective storms shown informationally. No official source opened supports the cap on notes.
- proposed_action: Date the wildfire statement and cut the cap.
- applied: true
- fingerprint: 6052bc2ffa43

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:03Z/d840
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Wildfire sentence updated and dated, and the cap on notes removed.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T23:03Z/d840
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every example recomputed in a script and agrees. Charges R0 to R5, square root, Rcat for hurricane and earthquake, 1.03 operational risk factor and 50% ACL, action levels, 45 days, trend test and the statement on ranking read against the sources.
- sources_checked: Odomirok et al., Financial Reporting Through the Lens of a Property/Casualty Actuary (CAS, 2014), Ch.19, printed pp.229-284, sha256:eee4cf26c25cc24d4802029ecc44bbc9b419f2bfa9d1859e6e808884a0ec04e6 — https://www.casact.org/sites/default/files/database/studynotes_odomirok-etal_financial-reportingv4.pdf; NAIC, Risk-Based Capital (RBC) for Insurers Model Act #312 (Jan 2012), PDF pp.1-11, sha256:973063eff4e1d044765b1d06e88d025da452d900d587faadd85528ba4c45bf63 — https://content.naic.org/sites/default/files/model-law-312.pdf; SOA, GI 302 curated past exam solutions (Nov 2025), PDF pp.39, 49, 163, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf; Foley & Lardner, NAIC Spring 2026 Meeting Update: Property and Casualty Risk-Based Capital Working Group, catastrophe risk proposals, sha256:6d80db5ad50f9d659341ff7d6b3c49e6ce9dd74dbb2bffd63bfd4e60df1d3e47 — https://www.foley.com/insights/publications/2026/04/naic-spring-2026-meeting-update-the-property-and-casualty-risk-based-capital-e/; IAA, A Global Framework for Insurer Solvency Assessment (2004), ¶3.4-3.6, 7.1-7.7, sha256:8fa96eab138b3858cf7e9031e49478e241948df3ebc357e3a44bb4b449c83c3d — https://www.casact.org/sites/default/files/2021-05/6I_IAA_Solvency.pdf; Norton Rose Fulbright, Insurance regulation in Asia Pacific 2025, p.13, sha256:9e1c6a6166f49b5e188ca686b0c5f6a95c02d4cbe00b7c5d73ba75517a74584d — https://www.nishimura.com/sites/default/files/articles/file/911.pdf; Skadden, The Prudential Solvency Regime of China (Sept 2025), overview, sha256:02a50feedd4587f5ac316910fac68eb9faa79a0da1817a3ecf5f0592e66b06b7 — https://www.skadden.com/insights/publications/2025/09/chapter-7-the-prudential-solvency-regime-of-china
