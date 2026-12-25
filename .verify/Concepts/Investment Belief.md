---
target: Concepts/Investment Belief.md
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
- evidence: The beliefs quoted from CalPERS, the University of Victoria and Washington State agree with their documents.
- source_rank: 1
- proposed_action: Link each one: https://www.calpers.ca.gov/documents/total-fund-investment-policy/download, https://www.uvic.ca/pensions/assets/docs/cp-mp-beliefs-apr-03-2020.pdf and https://www.sib.wa.gov/docs/info/inv_beliefs.pdf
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
- sources_checked: CalPERS, Total Fund Investment Policy, Appendix 3, sha256:bd84fb82b54291f471ce5d355e1e797b28c53dd43fb2c77cb45f8dddc51b3e14 — https://www.calpers.ca.gov/documents/total-fund-investment-policy/download; University of Victoria, investment beliefs for the Combination and Money Purchase Pension Plans (April 2020), beliefs, sha256:40339419dabea9a9b51f55587203d7029f046609f2d3a2a37e4207e00ddf4de1 — https://www.uvic.ca/pensions/assets/docs/cp-mp-beliefs-apr-03-2020.pdf; Washington State Investment Board, Investment Beliefs, p.5, sha256:f3d8b79ae905d62ee1f9ff968a3e7cf94ec9ae4f95820ee5169e27012d0260ef — https://www.sib.wa.gov/docs/info/inv_beliefs.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The CalPERS, University of Victoria and Washington State Investment Board documents are cited.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. The changes were compared with the sources and every example was recalculated.
- sources_checked: CalPERS, Total Fund Investment Policy, Appendix 3, sha256:bd84fb82b54291f471ce5d355e1e797b28c53dd43fb2c77cb45f8dddc51b3e14 — https://www.calpers.ca.gov/documents/total-fund-investment-policy/download; University of Victoria, investment beliefs for the Combination and Money Purchase Pension Plans (April 2020), beliefs, sha256:40339419dabea9a9b51f55587203d7029f046609f2d3a2a37e4207e00ddf4de1 — https://www.uvic.ca/pensions/assets/docs/cp-mp-beliefs-apr-03-2020.pdf; Washington State Investment Board, Investment Beliefs, p.5, sha256:f3d8b79ae905d62ee1f9ff968a3e7cf94ec9ae4f95820ee5169e27012d0260ef — https://www.sib.wa.gov/docs/info/inv_beliefs.pdf
