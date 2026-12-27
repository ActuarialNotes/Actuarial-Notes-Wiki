---
target: Concepts/Commutations.md
created: 2026-12-25
---

## [F-001] The reason given for the disclosure is not the source's
- entry_type: finding
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- severity: minor
- status: open
- locus: United States section, second paragraph
- claim: discloses the commutations because a commutation distorts the loss triangles in Schedule P
- evidence: Odomirok, PDF page 62, says the disclosure matters because a commutation may distort the income statement and balance sheet. The effect on Schedule P is a separate point, on PDF page 166.
- source_rank: 2
- proposed_action: Replace with "The cedant discloses the year's commutations in the reinsurance note of its [[Notes to Financial Statements#Statutory notes in the United States|statutory notes]], because a commutation can distort its income statement and balance sheet. It can also distort loss development in [[Schedule P]]." Link [[CAS Financial Reporting]] as the source.
- applied: false
- fingerprint: b41332ad2f28

## [F-002] Older claims with no source
- entry_type: finding
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- severity: minor
- status: open
- locus: The Canadian and general sections
- claim: The price formula; both sides' reasons to commute; "Accounting and capital effects" for a Canadian insurer, including the risk-transfer paragraph. The arithmetic in the example is right.
- evidence: The page cites no source for these claims, and none was opened for them in this pass.
- source_rank: 5
- proposed_action: Cite IFRS 17 for derecognition, OSFI's MCT guideline for the capital effect, and a reinsurance reading for the reasons.
- applied: false
- fingerprint: b8373201a048

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- status_set: in_review
- checks_run: The U.S. accounting is right against SSAP No. 62R; the reason for the disclosure is not the source's. The Canadian sections have no source.
- sources_checked: American Academy of Actuaries, P&C Practice Note 2025, Appendix IV, SSAP No. 62R paragraphs 94 to 97, PDF page 289, sha256:299cb328818f8669014180a0e1c8543121996b2f9c94f83ea0d8f131d3afe4c3 — https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf; Odomirok et al., Financial Reporting Through the Lens of a Property/Casualty Actuary, PDF pages 62 and 166, sha256:eee4cf26c25cc24d4802029ecc44bbc9b419f2bfa9d1859e6e808884a0ec04e6 — https://www.casact.org/sites/default/files/database/studynotes_odomirok-etal_financial-reportingv4.pdf

## [F-001/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Applied. The new text was read against the source it links.

## [F-002/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: Applied. The new text was read against the source it links.

## [F-003] The credit risk factor for a registered reinsurer is 2.5%, not 4%
- entry_type: finding
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- severity: major
- status: open
- locus: "Accounting and capital effects", last paragraph
- claim: The credit risk charge on the reinsurance asset ends, which is 4% for a registered reinsurer (section 6.1).
- evidence: OSFI's MCT 2024 guideline, section 6.1, lists "Asset for incurred claims recoverable from registered reinsurers" in the 2.50% row of its factor table. The 4% row is first mortgages on one- to four-unit residential dwellings.
- source_rank: 1
- proposed_action: Replace "4%" with "2.5%".
- applied: false
- fingerprint: a5db158613ed

## [F-004] The margin leaves out the 1.10
- entry_type: finding
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- severity: nit
- status: open
- locus: Same paragraph
- claim: The MCT's margin for incurred claims is a risk factor times the liability net of the reinsurance asset
- evidence: MCT 2024 section 4.2.1 multiplies the best estimate, net of the reinsurance asset and without the risk adjustment, by the risk factor and by 1.10.
- source_rank: 1
- proposed_action: Replace with "is a risk factor times 1.10 times the best estimate of the liability net of the reinsurance asset".
- applied: false
- fingerprint: 259837f644c5

## [F-005] The liability never left the balance sheet
- entry_type: finding
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- severity: nit
- status: open
- locus: Definition, last sentence
- claim: the underlying liability returns to it in full
- evidence: IFRS 17 paragraphs 75 and 78 keep the insurance contracts issued and the reinsurance held separate, so the gross liability stays throughout, as the page's own accounting section says.
- source_rank: 1
- proposed_action: Replace with "The recoverable asset leaves the cedant's balance sheet, and the cedant again bears the underlying liability in full."
- applied: false
- fingerprint: 0c80af988a8d

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- status_set: in_review
- checks_run: The reasons, pricing and negotiation range are in Klann. Derecognition is right against IFRS 17, and so is "a gain or loss for the period" for claims already incurred: those changes relate to past service and do not adjust the contractual service margin. The 4% factor is wrong.
- sources_checked: American Academy of Actuaries, P&C Practice Note 2025, Appendix IV, SSAP No. 62R paragraphs 94 to 97, PDF page 289, sha256:299cb328818f8669014180a0e1c8543121996b2f9c94f83ea0d8f131d3afe4c3 — https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf; Odomirok et al., Financial Reporting Through the Lens of a Property/Casualty Actuary, PDF pages 62 and 166, sha256:eee4cf26c25cc24d4802029ecc44bbc9b419f2bfa9d1859e6e808884a0ec04e6 — https://www.casact.org/sites/default/files/database/studynotes_odomirok-etal_financial-reportingv4.pdf; Klann on commutations, PDF pages 1 and 2, sha256:241b38316fff3c862305dd389852ac192e851252c966f5a73072e7c1f8122492 — https://www.casact.org/sites/default/files/2021-03/6U_Klann.pdf; Commission Regulation (EU) 2023/1803, IFRS 17 paragraphs 66(c), 74 to 78, 103(b)(iii), 104(c) and B97(b), sha256:277e50295f33dee5ca91bf71bb735764145f3d8c613f270ad02ac80d4c10d57c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803; OSFI, Minimum Capital Test 2024, sections 4.2.1 and 6.1, sha256:671be765493de4f40950623d4412e37b6cab390726a3eec701510ce3d89a747d — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2024

## [F-003/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-003
- status: resolved
- note: Applied as worded.

## [F-004/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-004
- status: resolved
- note: Applied as worded.

## [F-005/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-005
- status: resolved
- note: Applied as worded.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Reread whole after the fixes. The 2.5% factor and the 1.10 match MCT 2024 sections 6.1 and 4.2.1, and the example recomputes. Nothing else changed since the last pass, whose sources carry forward.
- sources_checked: American Academy of Actuaries, P&C Practice Note 2025, Appendix IV, SSAP No. 62R paragraphs 94 to 97, PDF page 289, sha256:299cb328818f8669014180a0e1c8543121996b2f9c94f83ea0d8f131d3afe4c3 — https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf; Odomirok et al., Financial Reporting Through the Lens of a Property/Casualty Actuary, PDF pages 62 and 166, sha256:eee4cf26c25cc24d4802029ecc44bbc9b419f2bfa9d1859e6e808884a0ec04e6 — https://www.casact.org/sites/default/files/database/studynotes_odomirok-etal_financial-reportingv4.pdf; Klann on commutations, PDF pages 1 and 2, sha256:241b38316fff3c862305dd389852ac192e851252c966f5a73072e7c1f8122492 — https://www.casact.org/sites/default/files/2021-03/6U_Klann.pdf; Commission Regulation (EU) 2023/1803, IFRS 17 paragraphs 66(c), 74 to 78, 103(b)(iii), 104(c) and B97(b), sha256:277e50295f33dee5ca91bf71bb735764145f3d8c613f270ad02ac80d4c10d57c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803; OSFI, Minimum Capital Test 2024, sections 4.2.1 and 6.1, sha256:671be765493de4f40950623d4412e37b6cab390726a3eec701510ce3d89a747d — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2024
