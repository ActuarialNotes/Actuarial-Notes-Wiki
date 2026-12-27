---
target: Concepts/Purchase Price Adjustment.md
created: 2026-12-25
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:37Z/3e95
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Each rule was read in the source, and every worked example was recalculated. See the open findings.
- sources_checked: IFRS 3, paragraphs 26, 32 and 45 to 49, as adopted in Commission Regulation (EU) 2023/1803, sha256:277e50295f33dee5ca91bf71bb735764145f3d8c613f270ad02ac80d4c10d57c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803; Borden Ladner Gervais, The impact of pension deficits, sections Purchase options and Conclusion, sha256:ed92555178d3dbe38bc9aceb508e3359b1fd47ec1d4eb17dd0fa93a26d380b5f — https://www.mondaq.com/canada/employee-benefits-compensation/217562/the-impact-of-pension-deficits; Torys, Pension issues in mergers and acquisitions (2011), sha256:bd8c5d733502b21bcb3b2a526aa6f70ff98511269e3cf3377447d2bc27db6b63 — https://www.mondaq.com/canada/employee-benefits-compensation/139924/pension-issues-in-mergers-and-acquisitions; Justice Canada, Income Tax Act, subsection 147.2(1), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://laws-lois.justice.gc.ca/eng/acts/I-3.3/; FASB, Statement No. 158, amended paragraph 74 of Statement 87, sha256:4c9a0827c9de6b51c4079f5e35dfe9026dc42aa4f2712928567bd3ee5a62ccfe — https://storage.fasb.org/fas158.pdf

## [F-001] The tax rate belongs to the employer that contributes
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:37Z/3e95
- date: 2026-12-25
- severity: minor
- status: open
- locus: Definition of the tax rate, first formula
- claim: The rate is the buyer's tax rate, because contributions to a registered plan are deductible.
- evidence: Subsection 147.2(1) of the Income Tax Act gives the deduction to the employer that contributes. In a share sale that is normally the acquired company, which stays the employer, and its rate can differ from the buyer's. The formula itself is stated as an agreement between the parties, and neither law firm article gives it.
- source_rank: 1
- proposed_action: Define the rate as that of the company that will make the contributions: the acquired company in a share sale, the buyer in an asset sale.
- applied: false
- fingerprint: 0d1febd93a94

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- run_id: 2026-12-25T21:40Z/chk3
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The rate is now that of the employer that will contribute, normally the acquired company in a share sale and the buyer in an asset sale.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-25T21:40Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: The changed definition of the tax rate, against subsection 147.2(1), which gives the deduction to the employer that contributes. Both examples recalculated. The rest hasn't changed since the last pass. The price formula is stated as an agreement between the parties.
- sources_checked: Justice Canada, Income Tax Act, subsection 147.2(1), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://laws-lois.justice.gc.ca/eng/acts/I-3.3/; IFRS 3, paragraph 26, as adopted in Commission Regulation (EU) 2023/1803, sha256:006897affd8f6f6892c479e57cd1185433b7619484514e2e7223ea4c77bd445c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803
