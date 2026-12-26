---
target: Concepts/Receivership.md
created: 2026-12-23
---

## [F-001] The 30-day limit on coverage left out the court's power to extend it
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:45Z/2deb
- date: 2026-12-23
- severity: minor
- status: open
- locus: Liquidation, first paragraph
- claim: Property and casualty coverage continues for at most 30 days after a liquidation order.
- evidence: NAIC Model Act #555, s.502B: policies continue until the earliest of 30 days, expiry, replacement and other events, "unless further extended by the receiver with the approval of the receivership court".
- source_rank: 3
- proposed_action: Say that the court can approve longer than 30 days.
- applied: true
- fingerprint: 602bbf7b3992

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:45Z/2deb
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The page now says 30 days unless the court approves longer.

## [F-002] The order of payment did not say it was one of two versions
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:45Z/2deb
- date: 2026-12-23
- severity: minor
- status: open
- locus: Liquidation, table of classes
- claim: The table gives the model act's order of payment as if the act had one.
- evidence: NAIC Model Act #555, s.801, drafting note: "A state may choose Alternative 1 or Alternative 2". Alternative 1 puts the defense and cost containment expenses of property and casualty guaranty associations in Class 2, and Alternative 2 puts them in Class 3.
- source_rank: 3
- proposed_action: Say that the table is the first of two versions and what the second changes.
- applied: true
- fingerprint: 25b624a86f91

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:45Z/2deb
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: A sentence before the table now says so.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:45Z/2deb
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every rule read against the model act sections; class order 1-13 against s.801 Alternative 1; both examples recomputed (52/80 = 65%; 500,000 + 65% x 400,000 = 760,000); links
- sources_checked: NAIC Insurer Receivership Model Act (#555), Oct 2007 printing, ss.105, 201, 207-209, 301-302, 401-404, 501-502, 611, 801-802, sha256:692adcb4c2ccc22fca440cf8b018f49c0ac75a718717061679fbbd6fdc06c774 — https://content.naic.org/sites/default/files/model-law-555.pdf; NAIC Property and Casualty Insurance Guaranty Association Model Act (#540), Fall 2023, ss.5, 8, 11, sha256:dc6da2405ba511c4310b26d120684d045df8ce5aea850696b0bd2d42e4365a2f — https://content.naic.org/sites/default/files/model-law-540.pdf; NAIC Risk-Based Capital (RBC) for Insurers Model Act (#312), s.6B(2), sha256:973063eff4e1d044765b1d06e88d025da452d900d587faadd85528ba4c45bf63 — https://content.naic.org/sites/default/files/model-law-312.pdf; 11 U.S.C. §109(b)(2) (Cornell LII), sha256:f9c453132112f6c49523e26b4a7eed73620dbb2ca71312564ac89b8c635fc782 — https://www.law.cornell.edu/uscode/text/11/109; National Conference of Insurance Guaranty Funds, home page, sha256:7e68bce2476efebad280265f03b7b3a1b0fb48cd0f85275e171710907dfad05b — https://www.ncigf.org/
- note: These are NAIC model rules, and the page says a state's own law can differ. No state statute was checked.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:45Z/2deb
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every rule read against the model act sections; class order 1-13 against s.801 Alternative 1; both examples recomputed (52/80 = 65%; 500,000 + 65% x 400,000 = 760,000); links
- sources_checked: NAIC Insurer Receivership Model Act (#555), Oct 2007 printing, ss.105, 201, 207-209, 301-302, 401-404, 501-502, 611, 801-802, sha256:692adcb4c2ccc22fca440cf8b018f49c0ac75a718717061679fbbd6fdc06c774 — https://content.naic.org/sites/default/files/model-law-555.pdf; NAIC Property and Casualty Insurance Guaranty Association Model Act (#540), Fall 2023, ss.5, 8, 12, sha256:dc6da2405ba511c4310b26d120684d045df8ce5aea850696b0bd2d42e4365a2f — https://content.naic.org/sites/default/files/model-law-540.pdf; NAIC Risk-Based Capital (RBC) for Insurers Model Act (#312), s.6B(2), sha256:973063eff4e1d044765b1d06e88d025da452d900d587faadd85528ba4c45bf63 — https://content.naic.org/sites/default/files/model-law-312.pdf; 11 U.S.C. §109(b)(2) (Cornell LII), sha256:f9c453132112f6c49523e26b4a7eed73620dbb2ca71312564ac89b8c635fc782 — https://www.law.cornell.edu/uscode/text/11/109; National Conference of Insurance Guaranty Funds, home page, sha256:7e68bce2476efebad280265f03b7b3a1b0fb48cd0f85275e171710907dfad05b — https://www.ncigf.org/
- note: Corrects a section number in the citation of Model Act #540 (12, not 11). These are NAIC model rules, and the page says a state's own law can differ. No state statute was checked.
