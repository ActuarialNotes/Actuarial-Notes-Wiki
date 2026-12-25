---
target: Concepts/Financial Leverage.md
created: 2026-12-25
---

## [F-001] The page names no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: minor
- status: open
- locus: whole page
- claim: The page states its definitions and rules without naming a document.
- evidence: CalPERS's measure, OSFI's advice on limits and the point about risk parity all agree with the documents.
- source_rank: 1
- proposed_action: Link them to https://www.calpers.ca.gov/documents/total-fund-investment-policy/download, https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/derivatives-sound-practices-federally-regulated-private-pension-plans and https://pages.stern.nyu.edu/~lpederse/papers/LeverageAversionRP.pdf
- applied: false
- fingerprint: 127a09c03606

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Definitions, formulas and named examples were compared with the sources listed. Every worked example was recalculated in code and agrees.
- sources_checked: CalPERS, Total Fund Investment Policy, section VI, sha256:bd84fb82b54291f471ce5d355e1e797b28c53dd43fb2c77cb45f8dddc51b3e14 — https://www.calpers.ca.gov/documents/total-fund-investment-policy/download; Derivatives Sound Practices for Federally Regulated Private Pension Plans - Office of the Superintendent of Financial Institutions, market risk and leverage, sha256:7149bc46499e292591e3019c296801d909bda4109e80e1930348a5e63469fb7f — https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/derivatives-sound-practices-federally-regulated-private-pension-plans; Asness, Frazzini and Pedersen, Leverage Aversion and Risk Parity, introduction, sha256:72c3ee8bcc392db5a324af7b49a0be1446161f6f796d5c67cae7061d13277c2e — https://pages.stern.nyu.edu/~lpederse/papers/LeverageAversionRP.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: CalPERS, OSFI and Asness, Frazzini and Pedersen are cited.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. The changes were compared with the sources and every example was recalculated.
- sources_checked: CalPERS, Total Fund Investment Policy, section VI, sha256:bd84fb82b54291f471ce5d355e1e797b28c53dd43fb2c77cb45f8dddc51b3e14 — https://www.calpers.ca.gov/documents/total-fund-investment-policy/download; Derivatives Sound Practices for Federally Regulated Private Pension Plans - Office of the Superintendent of Financial Institutions, market risk and leverage, sha256:7149bc46499e292591e3019c296801d909bda4109e80e1930348a5e63469fb7f — https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/derivatives-sound-practices-federally-regulated-private-pension-plans; Asness, Frazzini and Pedersen, Leverage Aversion and Risk Parity, introduction, sha256:72c3ee8bcc392db5a324af7b49a0be1446161f6f796d5c67cae7061d13277c2e — https://pages.stern.nyu.edu/~lpederse/papers/LeverageAversionRP.pdf
