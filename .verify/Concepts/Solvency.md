---
target: Concepts/Solvency.md
created: 2026-10-09
---

## [F-001] MCT denominator named 'Base Solvency Buffer', a LICAT term
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- severity: major
- status: open
- locus: MCT ratio formula and the worked example's inputs
- claim: MCT Ratio = Capital Available / Base Solvency Buffer; the example gives a 'Base Solvency Buffer' of $92 million.
- evidence: OSFI's MCT guideline (2024), §1.1.1: 'The resulting MCT capital requirements are then divided by 1.5 to derive the minimum capital requirements. The MCT ratio is expressed as the capital available over the minimum capital required.' §1.1.5 repeats it. The phrase 'base solvency buffer' occurs nowhere in the guideline; it is LICAT's term (the life insurers' test). OSFI Minimum Capital Test guideline (2024), §1.1.1 and §1.1.5, sha256:34c28477cae162661beec2d0b80b23314746df6b488fe6b959fe0606177fc60e — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2024
- source_rank: 1
- proposed_action: Name the denominator as the guideline does — minimum capital required — and check the example's figures on that basis.
- applied: false
- fingerprint: 78023915bad1

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-18T00:36Z/1567
- date: 2026-10-18
- resolves: F-001
- status: resolved
- note: Corrected this run: formula now MCT Ratio = Capital Available / Minimum Capital Required, the example's input is 'minimum capital required under the MCT $92 million', and the answer's 'from the buffer' reads 'from minimum capital required'. Arithmetic unchanged and rechecked: 820-690 = 130; 130/92 = 141.3%. Basis: MCT 2024 §1.1.1 and A-4 p.3 (minimum capital required is the MCT's capital requirement; Base Solvency Buffer is LICAT's).

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T00:36Z/1567
- date: 2026-10-18
- status_set: in_review
- checks_run: MCT ratio formula and the example's MCT arithmetic checked against MCT 2024 §1.1.1, §1.2.1 and A-4 pp.3-4; example recomputed (130, 141.3%).
- note: Only the page's MCT content is checked. Not checked, and needing their own sources: the 'three levels' taxonomy, PACICC's failure causes (KPMG PACICC reading), OSFI's mandate and guaranty funds (OSFI Act / PACICC), the assessment-tools list, and the example's OSFI-response paragraph (OSFI's intervention guide, cited by A-4 footnote 5).

## [F-002] The 2022 report tabulates ten failures, not six
- entry_type: finding
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T02:00Z/chkpac
- date: 2026-12-25
- severity: minor
- status: open
- locus: Why insurers fail
- claim: Bad investments are a primary cause of only one of the six failures it tabulates.
- evidence: Table 1 (p. 4) has six failures, but Table 12 (p. 37) adds the report's four new ones, for ten. Bad investments are a primary cause of one of the ten. PACICC, Why Insurers Fail: Mapping the Road to Ruin (2022), sha256:04f869322b7cdbf796390f54655b7fd571d949ec528655ac4fa10933290e6f9f — https://www.pacicc.ca/wp-content/uploads/Why-Insurers-Fail-Mapping-the-road-to-ruin-2022.pdf
- source_rank: 1
- proposed_action: Change 'six failures it tabulates' to 'ten failures in its last table'.
- applied: false
- fingerprint: 0c06aa746f69

## [F-003] The ratio would fall through the minimum, not near it
- entry_type: finding
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T02:00Z/chkpac
- date: 2026-12-25
- severity: minor
- status: open
- locus: Example, fifth bullet, and the trap card
- claim: At that pace it would near the 100% minimum within two years.
- evidence: The ratio is 141.3% after a fall of 26.7 points. Two more falls of 27 points give about 114% and then 87%, which is below 100%.
- source_rank: 1
- proposed_action: Write: 'At that pace it would fall below the 100% minimum within two years.' In the trap card, change 'puts the insurer near' to 'would take the insurer below'.
- applied: false
- fingerprint: 037c83e351c4

## [F-004] OSFI may take these steps, but its guide doesn't say it will
- entry_type: finding
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T02:00Z/chkpac
- date: 2026-12-25
- severity: minor
- status: open
- locus: Example, last bullet
- claim: OSFI will require a capital restoration plan, restrict dividends and increase reporting frequency.
- evidence: The guide lists more frequent reporting from Stage 1. A plan of remedial measures approved by OSFI, and restrictions on dividends 'as appropriate', come at later stages. OSFI chooses the stage from the insurer's whole risk profile, not from the ratio alone. OSFI, Guide to Intervention for Federally Regulated Property and Casualty Insurance Companies (March 2018), sha256:ed8d2f848e1f56ec9ce286cf0d9f52c83c3feb1366df052e22e7c847e6e36df9 — https://www.osfi-bsif.gc.ca/en/supervision/supervisory-practices/guides-intervention/guide-intervention-federally-regulated-property-casualty-insurance-companies
- source_rank: 1
- proposed_action: Write: 'OSFI can require more frequent reporting, a plan to correct the problem and limits on dividends.' Cite the guide.
- applied: false
- fingerprint: c03279ef0ffe

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T02:00Z/chkpac
- date: 2026-12-25
- status_set: in_review
- checks_run: Read whole. The KPMG paper supports the leading causes, and the 2022 report the other causes. The MCT guideline supports the ratio, the 100% minimum and the 150% supervisory target. The example's figures were calculated again. Not checked against a source: the three levels of solvency, and OSFI's mandate on risk-taking.
- sources_checked: PACICC, Why Insurers Fail: Mapping the Road to Ruin (2022), sha256:04f869322b7cdbf796390f54655b7fd571d949ec528655ac4fa10933290e6f9f — https://www.pacicc.ca/wp-content/uploads/Why-Insurers-Fail-Mapping-the-road-to-ruin-2022.pdf; KPMG for PACICC, Research Paper on the Actuaries' Role in Safeguarding the Solvency of P&C Insurers (2015), sha256:dfeb3261a08d006f20db422d1123bd5983dee29907f1fbb5a4b657bf5005f8fd — https://www.pacicc.ca/wp-content/uploads/2017/11/Actuaries-Role-in-Safeguarding-the-Solvency.pdf; OSFI, Minimum Capital Test guideline (2024), sha256:671be765493de4f40950623d4412e37b6cab390726a3eec701510ce3d89a747d — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2024; OSFI, Guide to Intervention for Federally Regulated Property and Casualty Insurance Companies (March 2018), sha256:ed8d2f848e1f56ec9ce286cf0d9f52c83c3feb1366df052e22e7c847e6e36df9 — https://www.osfi-bsif.gc.ca/en/supervision/supervisory-practices/guides-intervention/guide-intervention-federally-regulated-property-casualty-insurance-companies

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T04:00Z/chkpac2
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The sentence now says ten failures in the report's last table.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T04:00Z/chkpac2
- date: 2026-12-25
- resolves: F-003
- status: resolved
- note: The example and the trap card now say the ratio would fall below the 100% minimum. Two more falls of 27 points give 87%.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T04:00Z/chkpac2
- date: 2026-12-25
- resolves: F-004
- status: resolved
- note: The bullet now says OSFI can require these steps, and cites its guide to intervention.

## [F-005] A solvency regulator can do more than observe
- entry_type: finding
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T04:00Z/chkpac2
- date: 2026-12-25
- severity: minor
- status: open
- locus: Why insurers fail, last sentence
- claim: A solvency regulator that cannot set rates can only observe the consequence.
- evidence: OSFI doesn't set rates, but its guide to intervention lets it require more reporting, a remedial plan and limits on dividends, as this page's own example says. The page cites nothing for the sentence. OSFI, Guide to Intervention for Federally Regulated Property and Casualty Insurance Companies (March 2018), sha256:ed8d2f848e1f56ec9ce286cf0d9f52c83c3feb1366df052e22e7c847e6e36df9 — https://www.osfi-bsif.gc.ca/en/supervision/supervisory-practices/guides-intervention/guide-intervention-federally-regulated-property-casualty-insurance-companies
- source_rank: 1
- proposed_action: Write: 'Solvency also depends on pricing. Rates held below cost weaken an insurer, and a solvency regulator that doesn't set rates can act only on the insurer's capital, reporting and plans.' Or cut the sentence after 'Solvency also depends on pricing'.
- applied: false
- fingerprint: f9dc45c6d68b

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T04:00Z/chkpac2
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Read whole. The formula, minimum and supervisory target match the MCT guideline, and the example was calculated again. The causes match the 2022 report and the KPMG paper, and the steps match OSFI's guide. OSFI's own pages say it has due regard for the need to take reasonable risks and that institutions can fail. Not checked against a source: the three levels of solvency. One minor finding is open.
- sources_checked: PACICC, Why Insurers Fail: Mapping the Road to Ruin (2022), sha256:04f869322b7cdbf796390f54655b7fd571d949ec528655ac4fa10933290e6f9f — https://www.pacicc.ca/wp-content/uploads/Why-Insurers-Fail-Mapping-the-road-to-ruin-2022.pdf; KPMG for PACICC, Research Paper on the Actuaries' Role in Safeguarding the Solvency of P&C Insurers (2015), sha256:dfeb3261a08d006f20db422d1123bd5983dee29907f1fbb5a4b657bf5005f8fd — https://www.pacicc.ca/wp-content/uploads/2017/11/Actuaries-Role-in-Safeguarding-the-Solvency.pdf; OSFI, Minimum Capital Test guideline (2024), sha256:671be765493de4f40950623d4412e37b6cab390726a3eec701510ce3d89a747d — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2024; OSFI, Guide to Intervention for Federally Regulated Property and Casualty Insurance Companies (March 2018), sha256:ed8d2f848e1f56ec9ce286cf0d9f52c83c3feb1366df052e22e7c847e6e36df9 — https://www.osfi-bsif.gc.ca/en/supervision/supervisory-practices/guides-intervention/guide-intervention-federally-regulated-property-casualty-insurance-companies; OSFI, The OSFI story, sha256:e2f190f74f2208ae41980d49a303e20ca2a9ecb27c1902072f66f33eccbd863e — https://www.osfi-bsif.gc.ca/en/about-osfi/osfi-story; OSFI, Supervisory Framework, sha256:56b7cd4b7888492610f441449c69ffcb924bf15ef955ba398b2cba1be0223331 — https://www.osfi-bsif.gc.ca/en/supervision/supervisory-practices/supervisory-framework

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T05:00Z/chksolv
- date: 2026-12-25
- resolves: F-005
- status: resolved
- note: The sentence now says that a solvency regulator that doesn't set rates has to act in other ways, and names three that OSFI's guide lists. This is wider than the wording proposed, which left out OSFI's limits on business volumes and activities.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T05:00Z/chksolv
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Only the last sentences of Why insurers fail changed since the last check, which read the page whole. The three steps they name match OSFI's guide to intervention, stages 1 and 2. Not checked against a source: the three levels of solvency, and that rates held below cost weaken an insurer, which is reasoning.
- sources_checked: PACICC, Why Insurers Fail: Mapping the Road to Ruin (2022), sha256:04f869322b7cdbf796390f54655b7fd571d949ec528655ac4fa10933290e6f9f — https://www.pacicc.ca/wp-content/uploads/Why-Insurers-Fail-Mapping-the-road-to-ruin-2022.pdf; KPMG for PACICC, Research Paper on the Actuaries' Role in Safeguarding the Solvency of P&C Insurers (2015), sha256:dfeb3261a08d006f20db422d1123bd5983dee29907f1fbb5a4b657bf5005f8fd — https://www.pacicc.ca/wp-content/uploads/2017/11/Actuaries-Role-in-Safeguarding-the-Solvency.pdf; OSFI, Minimum Capital Test guideline (2024), sha256:671be765493de4f40950623d4412e37b6cab390726a3eec701510ce3d89a747d — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2024; OSFI, Guide to Intervention for Federally Regulated Property and Casualty Insurance Companies (March 2018), sha256:ed8d2f848e1f56ec9ce286cf0d9f52c83c3feb1366df052e22e7c847e6e36df9 — https://www.osfi-bsif.gc.ca/en/supervision/supervisory-practices/guides-intervention/guide-intervention-federally-regulated-property-casualty-insurance-companies; OSFI, The OSFI story, sha256:e2f190f74f2208ae41980d49a303e20ca2a9ecb27c1902072f66f33eccbd863e — https://www.osfi-bsif.gc.ca/en/about-osfi/osfi-story; OSFI, Supervisory Framework, sha256:56b7cd4b7888492610f441449c69ffcb924bf15ef955ba398b2cba1be0223331 — https://www.osfi-bsif.gc.ca/en/supervision/supervisory-practices/supervisory-framework
