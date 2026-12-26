---
target: Concepts/Insurance Regulation.md
created: 2026-12-25
---

## [F-001] Link the official copy of 15 U.S.C. § 1012
- entry_type: finding
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- severity: nit
- status: open
- locus: United States section
- claim: Links Cornell LII
- evidence: The Government Publishing Office publishes the section.
- source_rank: 1
- proposed_action: Change the link to https://www.govinfo.gov/content/pkg/USCODE-2023-title15/pdf/USCODE-2023-title15-chap20-sec1012.pdf
- applied: false
- fingerprint: 7e863648166c

## [F-002] Older claims with no source
- entry_type: finding
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- severity: minor
- status: open
- locus: The Canadian and general sections
- claim: The federal and provincial division; CCIR's information-sharing agreements; the industry complaint about cost; Ontario's file-and-approve and Alberta's rate board; the order to commence; the three rationales; that regulation is increasingly principles-based.
- evidence: The page cites no source for these claims, and none was opened for them in this pass.
- source_rank: 5
- proposed_action: Cite the Insurance Companies Act for the order and the appointed actuary, FSRA and the Alberta board for rates, and an Exam 6C reading for the division and rationales. Cut the cost complaint if no source is found.
- applied: false
- fingerprint: 2f376e3b1461

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- status_set: in_review
- checks_run: The U.S. section is right against the statute and the NAIC framework. The Canadian sections have no source.
- sources_checked: 15 U.S.C. § 1012 (McCarran-Ferguson Act), § 1012(a) and (b), sha256:f1dcc7c87159c8bc219eb79085e5e7ec043a30934d755c00fb9049dd2ff7e5a7 — https://www.govinfo.gov/content/pkg/USCODE-2023-title15/pdf/USCODE-2023-title15-chap20-sec1012.pdf; NAIC, U.S. insurance solvency regulatory framework, 2013, PDF pages 5 and 8, sha256:77020d3a75a8043a1c773a26bb3b750c65274d68e764757c018e9e0099621e77 — https://www.casact.org/sites/default/files/2021-03/6U_NAIC_Solvency_Regulatory_Framework.pdf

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

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: The federal and provincial split, OSFI as an associate member of the CCIR, Alberta's approval of rating programs, the three rationales, the causes of insolvency and principles-based supervision match their sources. The SOA note is a general one, and the page uses it only for general reasons. The laws-lois.justice.gc.ca pages linked were read in the Department of Justice XML, since the site refused the checker.
- sources_checked: 15 U.S.C. § 1012 (McCarran-Ferguson Act), § 1012(a) and (b), sha256:f1dcc7c87159c8bc219eb79085e5e7ec043a30934d755c00fb9049dd2ff7e5a7 — https://www.govinfo.gov/content/pkg/USCODE-2023-title15/pdf/USCODE-2023-title15-chap20-sec1012.pdf; NAIC, U.S. insurance solvency regulatory framework, 2013, PDF pages 5 and 8, sha256:77020d3a75a8043a1c773a26bb3b750c65274d68e764757c018e9e0099621e77 — https://www.casact.org/sites/default/files/2021-03/6U_NAIC_Solvency_Regulatory_Framework.pdf; KPMG for PACICC, 2015, part 2, PDF pages 12 to 14, sha256:dfeb3261a08d006f20db422d1123bd5983dee29907f1fbb5a4b657bf5005f8fd — https://www.pacicc.ca/wp-content/uploads/2017/11/Actuaries-Role-in-Safeguarding-the-Solvency.pdf; Insurance Companies Act (Canada), Department of Justice XML, ss. 52 and 369, sha256:cbada01408adbdfa3a30b676e395f64f87ac7d5c9bd68ab7209b1eded9e077f1 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-11.8.xml; SOA, The General Insurance Regulatory Environment, 2025, sections 1 to 3, 7 and 9, sha256:2820ae03f8988217aeb587e3eae3d819234ca440cc2699de51500256e2e6e6ab — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-gi-regulatory.pdf; Alberta Automobile Insurance Rate Board, Filing Guidelines effective January 1, 2027, section A, PDF page 1, sha256:885b931f1abace7b866b7decd9c3688ba89371f4caf442c5c5ef57e969a54fa9 — https://www.airbfordrivers.ca/wp-content/uploads/2026/12/Filing-Guidelines-Effective-January-1-2027-Final.pdf; OSFI, Supervisory Framework, principles-based supervision, sha256:56b7cd4b7888492610f441449c69ffcb924bf15ef955ba398b2cba1be0223331 — https://www.osfi-bsif.gc.ca/en/supervision/supervisory-practices/supervisory-framework; OSFI, Corporate Governance Guideline 2018, introduction, sha256:fc6587f8af183842e9fa3e13c2acbb5b5a14c935edb20448dcdaea7ab4d9e5ae — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/corporate-governance-guideline-2018
