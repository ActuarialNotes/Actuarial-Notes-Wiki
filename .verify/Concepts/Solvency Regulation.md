---
target: Concepts/Solvency Regulation.md
created: 2026-12-25
---

## [F-001] Older claims with no source
- entry_type: finding
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- severity: minor
- status: open
- locus: The Canadian and general sections
- claim: The three pillars; the regime's features, including OSFI's mandate and that zero failure would make insurance unaffordable; the target-ratio ladder; the conflict with rate regulation. The arithmetic in the example is right.
- evidence: The page cites no source for these claims, and none was opened for them in this pass.
- source_rank: 5
- proposed_action: Cite the OSFI Act for the mandate, OSFI's MCT guideline and its capital-targets guideline for the ladder, and a reading for the conflict with rates.
- applied: false
- fingerprint: 00c00cf300f0

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- status_set: in_review
- checks_run: The U.S. section is right against the source it cites. The Canadian sections have no source.
- sources_checked: NAIC, U.S. insurance solvency regulatory framework, 2013, PDF pages 4, 8, 14, 16 and 18, sha256:77020d3a75a8043a1c773a26bb3b750c65274d68e764757c018e9e0099621e77 — https://www.casact.org/sites/default/files/2021-03/6U_NAIC_Solvency_Regulatory_Framework.pdf

## [F-001/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Applied. The new text was read against the source it links.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: OSFI's tools, the MCT components, the mandate, the targets and the conflict with rate regulation match their sources, and the example recomputes. The U.S. section is unchanged since the pass that checked it. The laws-lois.justice.gc.ca pages linked were read in the Department of Justice XML, since the site refused the checker.
- sources_checked: NAIC, U.S. insurance solvency regulatory framework, 2013, PDF pages 4, 8, 14, 16 and 18, sha256:77020d3a75a8043a1c773a26bb3b750c65274d68e764757c018e9e0099621e77 — https://www.casact.org/sites/default/files/2021-03/6U_NAIC_Solvency_Regulatory_Framework.pdf; OSFI Act, Department of Justice XML, s. 4, sha256:fd2427acb78a8d388bbca275ac89b96777dde8b4c82b638e7e11067503d61748 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/O-2.7.xml; Insurance Companies Act (Canada), Department of Justice XML, s. 515, sha256:cbada01408adbdfa3a30b676e395f64f87ac7d5c9bd68ab7209b1eded9e077f1 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-11.8.xml; OSFI, Minimum Capital Test 2026, overview and required capital, sha256:54961bf4bbd642853b759bbea2374d0ae56d34464a7c9563fb345391866649bb — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2026; OSFI, Regulatory Capital and Internal Capital Targets 2025, supervisory and internal targets, sha256:246b359959e9263c001b2e75b3cc085015bd189cdf5dcddb677a55e85c946bf4 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/regulatory-capital-internal-capital-targets-2025; OSFI, Own Risk and Solvency Assessment, definition, sha256:c4f175c23ddf1c7de821432b8b5693150a2f23964419726950864d4c1a74c2fe — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/own-risk-solvency-assessment; OSFI, Guide to Intervention for federally regulated property and casualty insurers, stages, sha256:ed8d2f848e1f56ec9ce286cf0d9f52c83c3feb1366df052e22e7c847e6e36df9 — https://www.osfi-bsif.gc.ca/en/supervision/supervisory-practices/guides-intervention/guide-intervention-federally-regulated-property-casualty-insurance-companies; SOA, The General Insurance Regulatory Environment, 2025, sections 7.4, 9 and 9.1, sha256:2820ae03f8988217aeb587e3eae3d819234ca440cc2699de51500256e2e6e6ab — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-gi-regulatory.pdf
