---
target: Concepts/Liquidity Metric.md
created: 2026-12-25
---

## [F-001] The horizons come from a different IAIS paper
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- severity: nit
- status: open
- locus: Horizons and scenarios, first sentence
- claim: The IAIS suggests testing horizons such as one month and three months, and up to one year.
- evidence: This is in the IAIS's June 2020 paper on liquidity risk management (paragraph 35), not in the 2022 document linked above it.
- source_rank: 1
- proposed_action: Link the 2020 paper: https://iais.org/uploads/2022/01/200629-Application-Paper-on-Liquidity-Risk-Management.pdf
- applied: false
- fingerprint: 2f6ce04e8e9d

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Definitions and formulas were compared with the sources listed. Every worked example was recalculated in code and agrees.
- sources_checked: IAIS, Liquidity Metrics as an Ancillary Indicator (2022), section on surrender values and Table 4, pp.31-33, sha256:470e7b105d0614868adcdbd029807383f5b045479348b821b029d9ced3761b84 — https://www.iais.org/uploads/2022/11/Level-2-document-Liquidity-Metrics-as-an-ancillary-indicator.pdf; IAIS, Application Paper on Liquidity Risk Management (June 2020), sections 3.2 to 3.4, 4, 6 and 7, sha256:63cd8feb0380cad056562e70503ec1b1206d39c258ee7ca761b0044e82b487b9 — https://iais.org/uploads/2022/01/200629-Application-Paper-on-Liquidity-Risk-Management.pdf; Educational Note: Liquidity Risk Measurement, sections 4.2 to 4.6, sha256:0fbd9edefd05ab607638394181d0b40d890fb93966b8cba56e6d01678bc852f5 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=34599&fid=13386

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Paragraph 35 of the 2020 paper names one month, three months and up to one year. The copy is the IAIS's own.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: new link opened
- sources_checked: IAIS, Liquidity Metrics as an Ancillary Indicator (2022), section on surrender values and Table 4, pp.31-33, sha256:470e7b105d0614868adcdbd029807383f5b045479348b821b029d9ced3761b84 — https://www.iais.org/uploads/2022/11/Level-2-document-Liquidity-Metrics-as-an-ancillary-indicator.pdf; IAIS, Application Paper on Liquidity Risk Management (June 2020), sections 3.2 to 3.4, 4, 6 and 7, sha256:63cd8feb0380cad056562e70503ec1b1206d39c258ee7ca761b0044e82b487b9 — https://iais.org/uploads/2022/01/200629-Application-Paper-on-Liquidity-Risk-Management.pdf; Educational Note: Liquidity Risk Measurement, sections 4.2 to 4.6, sha256:0fbd9edefd05ab607638394181d0b40d890fb93966b8cba56e6d01678bc852f5 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=34599&fid=13386
