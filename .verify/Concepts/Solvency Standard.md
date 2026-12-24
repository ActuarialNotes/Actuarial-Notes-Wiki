---
target: Concepts/Solvency Standard.md
created: 2026-12-23
---

## [F-001] MCR breach overstated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:03Z/d840
- date: 2026-12-23
- severity: major
- status: open
- locus: Ladder of intervention table, Solvency II row
- claim: An insurer below the MCR loses its authorisation.
- evidence: Directive 2009/138/EC Art 139(2) gives the insurer one month to submit a finance scheme that restores the MCR within three months. Art 144 withdraws the authorisation if the scheme is manifestly inadequate or not carried out.
- proposed_action: State the condition.
- applied: true
- fingerprint: 51ffdc89b92e

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:03Z/d840
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The row now says that it loses its authorisation unless it restores its own funds within three months.

## [F-002] Control levels not dated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:03Z/d840
- date: 2026-12-23
- severity: minor
- status: open
- locus: Ladder of intervention table
- claim: Hong Kong and China rows carried no date, and New Zealand's later two-level standard was not mentioned.
- evidence: Norton Rose is as at January 2025 and Skadden September 2025. PwC p.3: the interim standard of October 2022 has an adjusted minimum capital requirement at 80% of the adjusted prescribed one, with no legal meaning until the Act is changed.
- proposed_action: Date the rows and add the later standard.
- applied: true
- fingerprint: bf22877f045c

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:03Z/d840
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Dates and the later New Zealand standard added below the table.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T23:03Z/d840
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every example recomputed in a script and agrees. Margin and ratio, 99.5% calibration, starting balance sheet options, deduction against charge, supervisory adjustment, ladder and binary standard read against RBNZ.
- sources_checked: Reserve Bank of New Zealand, Review of Insurance Solvency Standards: Structure and IFRS 17 (Nov 2020), pp.6, 18-21, 27-30, 35-36, 51, 54, sha256:94acf3ee44c616100050740303237d1500528053a99729ca93ae16e8a10145c2 — https://www.casact.org/sites/default/files/2021-05/6I_New_Zealand.pdf; Directive 2009/138/EC (Solvency II), Arts 138, 139, 144, sha256:d02a8ea2edffabb850f38f4b33900ef02c2c97b03103f069136ad8d1ee615e7f — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32009L0138; Norton Rose Fulbright, Insurance regulation in Asia Pacific 2025, p.13, sha256:9e1c6a6166f49b5e188ca686b0c5f6a95c02d4cbe00b7c5d73ba75517a74584d — https://www.nishimura.com/sites/default/files/articles/file/911.pdf; Skadden, The Prudential Solvency Regime of China (Sept 2025), control levels, sha256:02a50feedd4587f5ac316910fac68eb9faa79a0da1817a3ecf5f0592e66b06b7 — https://www.skadden.com/insights/publications/2025/09/chapter-7-the-prudential-solvency-regime-of-china; PwC New Zealand, RBNZ Interim Solvency Standard (Dec 2022), p.3, sha256:9e6543b0892a849c29d58f9c8e75eb8f6b8215be10432067901d94f81b70a451 — https://www.pwc.co.nz/assets/2022-assets/insights-and-publications/pwc-nz-rbnz-interim-solvency-standard.pdf
- note: The RBNZ site refused the request, so New Zealand's 2022 standard is cited from PwC's summary.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T01:00Z/chkm
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Link check only. With links reduced to the words they show, the page is the same as the version verified on 2026-12-23. Actual capital opens Capital Available, and required capital opens Capital Required.
- sources_checked: Reserve Bank of New Zealand, Review of Insurance Solvency Standards: Structure and IFRS 17 (Nov 2020), pp.6, 18-21, 27-30, 35-36, 51, 54, sha256:94acf3ee44c616100050740303237d1500528053a99729ca93ae16e8a10145c2 — https://www.casact.org/sites/default/files/2021-05/6I_New_Zealand.pdf; Directive 2009/138/EC (Solvency II), Arts 138, 139, 144, sha256:d02a8ea2edffabb850f38f4b33900ef02c2c97b03103f069136ad8d1ee615e7f — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32009L0138; Norton Rose Fulbright, Insurance regulation in Asia Pacific 2025, p.13, sha256:9e1c6a6166f49b5e188ca686b0c5f6a95c02d4cbe00b7c5d73ba75517a74584d — https://www.nishimura.com/sites/default/files/articles/file/911.pdf; Skadden, The Prudential Solvency Regime of China (Sept 2025), control levels, sha256:02a50feedd4587f5ac316910fac68eb9faa79a0da1817a3ecf5f0592e66b06b7 — https://www.skadden.com/insights/publications/2025/09/chapter-7-the-prudential-solvency-regime-of-china; PwC New Zealand, RBNZ Interim Solvency Standard (Dec 2022), p.3, sha256:9e6543b0892a849c29d58f9c8e75eb8f6b8215be10432067901d94f81b70a451 — https://www.pwc.co.nz/assets/2022-assets/insights-and-publications/pwc-nz-rbnz-interim-solvency-standard.pdf
- note: Capital Required describes Canada's MCT requirement, which is one case of the general term used here. The MCT ratio divides by the minimum, two-thirds of that amount. The sources were not opened again.
