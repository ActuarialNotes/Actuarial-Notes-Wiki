---
target: Concepts/ORSA.md
created: 2026-12-25
---

## [F-001] The list of five elements is not OSFI's
- entry_type: finding
- author: agent:validate-chk-6u-an
- run_id: 2026-12-25T22:26Z/19d9
- date: 2026-12-25
- severity: major
- status: open
- locus: The numbered list after the opening
- claim: The five elements OSFI expects include "the internal target derived from that link" and "Board and senior management oversight, including challenge".
- evidence: Guideline E-19, Part IV, lists: Comprehensive Identification and Assessment of Risks; Relating Risk to Capital; Oversight; Monitoring and Reporting; Internal Controls and Objective Review. Internal Targets are set under the second. The fifth is missing from the page. OSFI, Guideline E-19, Own Risk and Solvency Assessment (effective 2018), sha256:c4f175c23ddf1c7de821432b8b5693150a2f23964419726950864d4c1a74c2fe — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/own-risk-solvency-assessment
- source_rank: 2
- proposed_action: 1. Comprehensive identification and assessment of risks. 2. Relating risk to capital, which includes setting the internal target. 3. Oversight by senior management. 4. Monitoring and reporting, with a documented report at least annually. 5. Internal controls and objective review.
- applied: false
- fingerprint: 6f4c6f05f0fe

## [F-002] E-19 does not say the board owns the ORSA
- entry_type: finding
- author: agent:validate-chk-6u-an
- run_id: 2026-12-25T22:26Z/19d9
- date: 2026-12-25
- severity: minor
- status: open
- locus: Opening paragraph
- claim: OSFI's guideline requires every federally regulated insurer to conduct one at least annually, own it at the board level.
- evidence: E-19 says the ORSA is performed on a regular basis and documented in a report at least annually, gives the oversight to Senior Management, and refers to the Corporate Governance Guideline for the Board. OSFI, Guideline E-19, Own Risk and Solvency Assessment (effective 2018), sha256:c4f175c23ddf1c7de821432b8b5693150a2f23964419726950864d4c1a74c2fe — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/own-risk-solvency-assessment
- source_rank: 2
- proposed_action: OSFI's guideline E-19 expects every federally regulated insurer to conduct one regularly, document it in a report at least annually under senior management's oversight, and use it to set its internal target capital ratio.
- applied: false
- fingerprint: 88c9e0795799

## [F-003] Two statements have no support
- entry_type: finding
- author: agent:validate-chk-6u-an
- run_id: 2026-12-25T22:26Z/19d9
- date: 2026-12-25
- severity: minor
- status: open
- locus: First worked example, last bullet; trap card, last sentence
- claim: A target of 190-200% "is what the analysis supports"; "OSFI's reviews focus as much on use as on content".
- evidence: The example works out no capital amount, so nothing in it gives 190-200%. E-19, Part V, says its quantitative and qualitative aspects are equally important, and lists what a review discusses, but not use against content. OSFI, Guideline E-19, Own Risk and Solvency Assessment (effective 2018), sha256:c4f175c23ddf1c7de821432b8b5693150a2f23964419726950864d4c1a74c2fe — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/own-risk-solvency-assessment
- source_rank: 2
- proposed_action: Example: "An internal target equal to the 150% supervisory target would not do. OSFI expects it to exceed the supervisory target, and to come from scenarios covering these four risks." Trap: end with "OSFI expects the ORSA to support management, governance and other decisions."
- applied: false
- fingerprint: e9c3720cb96c

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-orsa
- run_id: 2026-12-25T22:30Z/30bd
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The list now gives the five key elements of E-19, Part IV, in the guideline's order, and each description matches its section.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-orsa
- run_id: 2026-12-25T22:30Z/30bd
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The opening no longer mentions the board. It says an ORSA is conducted regularly and documented in a report at least annually, as E-19 does.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-orsa
- run_id: 2026-12-25T22:30Z/30bd
- date: 2026-12-25
- resolves: F-003
- status: resolved
- note: The 190-200% target and the sentence on OSFI's reviews are gone. Both replacements agree with E-19, Parts IV and V.

## [F-004] The diversification credit doesn't cover these risks
- entry_type: finding
- author: agent:validate-chk-6u-orsa
- run_id: 2026-12-25T22:30Z/30bd
- date: 2026-12-25
- severity: minor
- status: open
- locus: First worked example, fourth bullet
- claim: The diversification credit assumes that a cyber event, a catastrophe and a rate freeze diversify.
- evidence: The credit is taken only between the credit and market risk requirements together and the insurance risk requirement. Requirements for claims and unexpired coverage are added inside insurance risk with no explicit credit, and a rate freeze has no requirement of its own. The class factors carry only an implicit credit, for a well-diversified portfolio. OSFI, Minimum Capital Test Guideline (2026), sections 4.1, 6.1 and 8.1, sha256:54961bf4bbd642853b759bbea2374d0ae56d34464a7c9563fb345391866649bb — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2026
- source_rank: 2
- proposed_action: Replace the sentence with: The MCT's diversification credit is only between insurance risk and the combined credit and market risk, so it says nothing about how these three interact. The ORSA should test them together.
- applied: false
- fingerprint: aa09d6c0d4dc

## [F-005] E-19 doesn't say the extra capital must be held
- entry_type: finding
- author: agent:validate-chk-6u-orsa
- run_id: 2026-12-25T22:30Z/30bd
- date: 2026-12-25
- severity: minor
- status: open
- locus: Paragraph after the five elements
- claim: Where the MCT does not capture the insurer's risks, the insurer must hold capital beyond what the formula requires.
- evidence: E-19, Part IV, asks the insurer to decide, for each risk, whether an explicit amount of capital should be held, and allows qualitative considerations for risks that are hard to quantify. OSFI, Guideline E-19, Own Risk and Solvency Assessment (effective 2018), Parts I to V and Appendix, sha256:c4f175c23ddf1c7de821432b8b5693150a2f23964419726950864d4c1a74c2fe — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/own-risk-solvency-assessment
- source_rank: 2
- proposed_action: Say: Where it does not, the insurer decides whether to hold capital for the risk, and the ORSA is where that judgement is made and documented.
- applied: false
- fingerprint: abf49c01718c

## [F-006] The words in quotation marks aren't PACICC's
- entry_type: finding
- author: agent:validate-chk-6u-orsa
- run_id: 2026-12-25T22:30Z/30bd
- date: 2026-12-25
- severity: minor
- status: open
- locus: First worked example, third bullet
- claim: "rapid growth into an unfamiliar line" is a pattern in PACICC's failure research.
- evidence: PACICC lists two separate causes: rapid growth (entry into new markets) and inappropriate diversification (new lines of business). The quoted words are not in the report, and a planned new line is the second cause. PACICC, Why Insurers Fail: Mapping the road to ruin (2022), pp. 6 and 9, sha256:04f869322b7cdbf796390f54655b7fd571d949ec528655ac4fa10933290e6f9f — https://www.pacicc.ca/wp-content/uploads/Why-Insurers-Fail-Mapping-the-road-to-ruin-2022.pdf
- source_rank: 2
- proposed_action: Say: Inappropriate diversification into new lines of business is one of the causes of failure in PACICC's research, and it warrants explicit capital above the formula.
- applied: false
- fingerprint: a128c745b2d2

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-orsa
- run_id: 2026-12-25T22:30Z/30bd
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Read whole against E-19 and Model #505, sentence by sentence. Every threshold, filing rule and exemption in the U.S. section matches the act, and both insurers in the second example were tested against section 6. The rest of the first example was read against the MCT guideline.
- sources_checked: OSFI, Guideline E-19, Own Risk and Solvency Assessment (effective 2018), Parts I to V and Appendix, sha256:c4f175c23ddf1c7de821432b8b5693150a2f23964419726950864d4c1a74c2fe — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/own-risk-solvency-assessment; NAIC Model #505, Risk Management and Own Risk and Solvency Assessment Model Act (2012), Sections 2 to 8, sha256:d5df715f08b8061178f58fbf5d6aefd4b5993d845584455f0fa7eef492108798 — https://content.naic.org/sites/default/files/model-law-505.pdf; OSFI, Minimum Capital Test Guideline (2026), sections 4.1, 6.1 and 8.1, sha256:54961bf4bbd642853b759bbea2374d0ae56d34464a7c9563fb345391866649bb — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2026; PACICC, Why Insurers Fail: Mapping the road to ruin (2022), pp. 6 and 9, sha256:04f869322b7cdbf796390f54655b7fd571d949ec528655ac4fa10933290e6f9f — https://www.pacicc.ca/wp-content/uploads/Why-Insurers-Fail-Mapping-the-road-to-ruin-2022.pdf
- note: Three minor findings are open, all in the Canadian part of the page.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-2014fb
- run_id: 2026-12-25T22:36Z/51d1
- date: 2026-12-25
- resolves: F-004
- status: resolved
- note: The bullet now says the diversification credit is only between insurance risk and the combined credit and market risk, as the MCT guideline does.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-2014fb
- run_id: 2026-12-25T22:36Z/51d1
- date: 2026-12-25
- resolves: F-005
- status: resolved
- note: The page now says the insurer decides, risk by risk, whether to hold capital, as E-19 does.

## [F-006/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-2014fb
- run_id: 2026-12-25T22:36Z/51d1
- date: 2026-12-25
- resolves: F-006
- status: resolved
- note: The quotation is gone. The bullet names inappropriate diversification into new lines, a cause PACICC's report lists on p.6.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-2014fb
- run_id: 2026-12-25T22:36Z/51d1
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Compared by script with the last checked version: only the three sentences with findings changed. Each read against E-19 Part IV, the MCT guideline sections 4.1 and 8.1, and the PACICC report p.6. The rest of the page was not read again.
- sources_checked: OSFI, Guideline E-19, Own Risk and Solvency Assessment (effective 2018), Parts I to V and Appendix, sha256:c4f175c23ddf1c7de821432b8b5693150a2f23964419726950864d4c1a74c2fe — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/own-risk-solvency-assessment; NAIC Model #505, Risk Management and Own Risk and Solvency Assessment Model Act (2012), Sections 2 to 8, sha256:d5df715f08b8061178f58fbf5d6aefd4b5993d845584455f0fa7eef492108798 — https://content.naic.org/sites/default/files/model-law-505.pdf; OSFI, Minimum Capital Test Guideline (2026), sections 4.1, 6.1 and 8.1, sha256:54961bf4bbd642853b759bbea2374d0ae56d34464a7c9563fb345391866649bb — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2026; PACICC, Why Insurers Fail: Mapping the road to ruin (2022), pp. 6 and 9, sha256:04f869322b7cdbf796390f54655b7fd571d949ec528655ac4fa10933290e6f9f — https://www.pacicc.ca/wp-content/uploads/Why-Insurers-Fail-Mapping-the-road-to-ruin-2022.pdf
