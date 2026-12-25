---
target: Concepts/Liability-Termination Provision.md
created: 2026-12-25
---

## [F-001] The page names no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- severity: minor
- status: open
- locus: whole page
- claim: The page says that waiting time and the cost of leaving matter most, and that institutional holders are more likely to leave together.
- evidence: The IAIS's 2022 document on liquidity metrics (section on surrender values, Table 4) weights surrenders by the time restraint and the economic penalty, with higher factors for institutional holders. It supports both statements.
- source_rank: 1
- proposed_action: Link the document: https://www.iais.org/uploads/2022/11/Level-2-document-Liquidity-Metrics-as-an-ancillary-indicator.pdf
- applied: false
- fingerprint: 3a0b0c7d5105

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Definitions and formulas were compared with the sources listed. Every worked example was recalculated in code and agrees.
- sources_checked: IAIS, Liquidity Metrics as an Ancillary Indicator (2022), section on surrender values and Table 4, pp.31-33, sha256:470e7b105d0614868adcdbd029807383f5b045479348b821b029d9ced3761b84 — https://www.iais.org/uploads/2022/11/Level-2-document-Liquidity-Metrics-as-an-ancillary-indicator.pdf; IAIS, Application Paper on Liquidity Risk Management (June 2020), sections 3.2 to 3.4, 4, 6 and 7, sha256:63cd8feb0380cad056562e70503ec1b1206d39c258ee7ca761b0044e82b487b9 — https://iais.org/uploads/2022/01/200629-Application-Paper-on-Liquidity-Risk-Management.pdf; Surrender Charge | Investor.gov, definition, sha256:49392ccf30771e29d7e3bd023f667319726d1677f52a8129112bdbafd4ce2952 — https://www.investor.gov/introduction-investing/investing-basics/glossary/surrender-charge

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Table 4 sets the factors by time restraint, economic penalty and type of holder, and each institutional factor above zero is twice the retail one. The copy is the IAIS's own.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: new passage and Table 4
- sources_checked: IAIS, Liquidity Metrics as an Ancillary Indicator (2022), section on surrender values and Table 4, pp.31-33, sha256:470e7b105d0614868adcdbd029807383f5b045479348b821b029d9ced3761b84 — https://www.iais.org/uploads/2022/11/Level-2-document-Liquidity-Metrics-as-an-ancillary-indicator.pdf; IAIS, Application Paper on Liquidity Risk Management (June 2020), sections 3.2 to 3.4, 4, 6 and 7, sha256:63cd8feb0380cad056562e70503ec1b1206d39c258ee7ca761b0044e82b487b9 — https://iais.org/uploads/2022/01/200629-Application-Paper-on-Liquidity-Risk-Management.pdf; Surrender Charge | Investor.gov, definition, sha256:49392ccf30771e29d7e3bd023f667319726d1677f52a8129112bdbafd4ce2952 — https://www.investor.gov/introduction-investing/investing-basics/glossary/surrender-charge
