---
target: Concepts/CPA Canada Handbook.md
created: 2026-12-25
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:37Z/3e95
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Each rule was read in the source, and every worked example was recalculated. See the open findings.
- sources_checked: IFRS Foundation, Canada jurisdiction profile, sha256:577a8bdb87e3822a5e020ade818ea53c487dee158f852dc1a545e83a901e8f8a — https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/canada-ifrs-profile.pdf; CPA Canada, Financial Reporting Alert: 2022 Amendments to Pension Plans, Section 4600 (February 2023), sha256:ac56dd228685824c21142cbe0a6030b7d1dd2922129ff91f28e472e3f6fa9180 — https://www.doanegrantthornton.ca/globalassets/1.-member-firms/canada/insights/pdfs/04050-rg_financial-reporting-alert---pension-plan_en_final.pdf; Ontario Regulation 909 under the Pension Benefits Act, section 76(5), sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/regulation/900909; Canadian Institute of Actuaries, Standards of Practice (April 2026), subsection 1520, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005

## [F-001] The definition leaves out entities that hold assets for others
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:37Z/3e95
- date: 2026-12-25
- severity: minor
- status: open
- locus: Which part applies, publicly accountable enterprise
- claim: A publicly accountable enterprise is an entity that has debt or shares traded in a public market or is about to.
- evidence: The IFRS Foundation's profile of Canada gives a second branch: entities that "hold assets in a fiduciary capacity for a broad group of outsiders as one of their primary businesses". An unlisted insurer or credit union can be covered by it.
- source_rank: 1
- proposed_action: Add the second branch to the definition.
- applied: false
- fingerprint: 09631b787d7d

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- run_id: 2026-12-25T21:40Z/chk3
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The definition now has both tests and leaves out not-for-profit organizations, as the profile does.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-25T21:40Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The changed definition, against the profile's own words. The buy-in example was recalculated. The rest hasn't changed since the last pass.
- sources_checked: IFRS Foundation, Canada jurisdiction profile, sha256:577a8bdb87e3822a5e020ade818ea53c487dee158f852dc1a545e83a901e8f8a — https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/canada-ifrs-profile.pdf
