---
target: Concepts/Decentralized Finance.md
created: 2026-12-23
---

## [F-001] Unsourced list of an insurer's roles
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: minor
- status: open
- locus: Relevance to insurers, first sentence
- claim: An insurer can meet DeFi as an investor, as a provider of cover, or as a user of the technology.
- evidence: No source opened sets out these three roles. The Society of Actuaries Research Institute report of September 2022 says decentralized pools sell the cover and that traditional insurers hesitate to supply it, so the sentence now says that.
- source_rank: 3
- applied: true
- fingerprint: 5ac2ca678702

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page.

## [F-002] Correlated losses applied to the wrong covers
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: minor
- status: open
- locus: Relevance to insurers, last paragraph
- claim: "These covers" followed the flight delay example.
- evidence: The same report describes shared failure for covers on DeFi protocols, not for flight delay. The sentence now names cover for on-chain risks.
- source_rank: 3
- applied: true
- fingerprint: ba0cc811b5fc

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence read against a source; worked figures recomputed; links and headings
- sources_checked: FSB, The Financial Stability Risks of Decentralised Finance (Feb 2023), pp. 1-3 and sections 1-3 — https://www.fsb.org/uploads/P160223.pdf (sha256 1c4ab05c1f47b09acc6b90c36598590400c954bc69c4c27e9815edce3c227639); SOA Research Institute, Decentralized Finance for Actuaries (Mar 2022), pp. 6-20, 25 — https://www.soa.org/globalassets/assets/files/resources/research-report/2022/decentralized-finance.pdf (sha256 af29af47eb4b3ffe221a884d31d8010e9cb631abec3f03b854286b2713b63b87); SOA Research Institute, Decentralized Insurance Alternatives (September 2022), section 2 and section 3 (demand, correlated protocol risk, parametric cover) — https://www.soa.org/globalassets/assets/files/resources/research-report/2022/decentralized-ins-alt.pdf (sha256 c7c112262ab16a99bf528f506682304b878bb70eb813af3b1e3a58a6fca78ab2)
