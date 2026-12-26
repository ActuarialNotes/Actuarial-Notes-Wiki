---
target: Concepts/Appointed Actuary.md
created: 2026-12-25
---

## [F-001] Wrong sections of the Insurance Companies Act
- entry_type: finding
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- severity: major
- status: open
- locus: Appointment and protections; last line of the example
- claim: Removable only by the directors (s. 357); access to records and civil immunity for good-faith statements (s. 361); Section 361 protects the report
- evidence: Section 357 is the notice of appointment and s. 361 is ceasing to hold office. Revocation by the directors is s. 360, access to records is s. 366, and the good-faith protection is s. 370(2), which covers statements under ss. 363 and 369.
- source_rank: 1
- proposed_action: Replace "(s. 357)" with "(s. 360)". Replace the records sentence with "The AA has a right of access to the records needed for the work (s. 366), and is not liable in a civil action for a report of adverse matters made in good faith (s. 370)." In the example, change "Section 361" to "Section 370".
- applied: false
- fingerprint: b72c53b34b98

## [F-002] The directors get the report at once, not only if nothing is done
- entry_type: finding
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- severity: major
- status: open
- locus: Example, fourth bullet
- claim: the actuary reports to the CEO and CFO, then to the directors if it is not addressed, then to OSFI
- evidence: Section 369(2) requires a copy to the directors forthwith. Only the step to the Superintendent depends on suitable action not being taken (s. 369(3)).
- source_rank: 1
- proposed_action: Replace with "so the actuary reports it in writing to the CEO and CFO, sends the directors a copy at once, and sends a copy to OSFI if suitable action is not taken."
- applied: false
- fingerprint: 698856cf9515

## [F-003] The statement of reasons is a duty
- entry_type: finding
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- severity: nit
- status: open
- locus: Appointment and protections, second sentence
- claim: the actuary has an opportunity to state the reasons
- evidence: Section 363 says an actuary who resigns or whose appointment is revoked "shall submit" a written statement to the directors and the Superintendent.
- source_rank: 1
- proposed_action: Replace with "and an actuary who resigns or is removed must give the directors and OSFI a written statement of the reasons (s. 363)."
- applied: false
- fingerprint: d20a6989b33b

## [F-004] Older claims with no source
- entry_type: finding
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- severity: minor
- status: open
- locus: The Canadian and general sections
- claim: The relevant-experience and professional development requirements; that the AA is usually an employee; the auditor and actuary communicating; "Disagreement with management"; what the opinion must be in the example.
- evidence: The page cites no source for these claims, and none was opened for them in this pass.
- source_rank: 5
- proposed_action: Cite the Act (ss. 2, 357 to 370) for the appointment and duties, and the CIA Standards of Practice for the opinion. Cite or cut the rest.
- applied: false
- fingerprint: 897f431d99f2

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- status_set: in_review
- checks_run: The U.S. section is right against the source it cites. The Canadian part was read against the Act: s. 365 and the FCIA requirement hold, and the wrong citations are in the findings.
- sources_checked: American Academy of Actuaries, P&C Practice Note 2025, PDF pages 15 and 149 to 150, sha256:299cb328818f8669014180a0e1c8543121996b2f9c94f83ea0d8f131d3afe4c3 — https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf; Insurance Companies Act (Canada), Department of Justice XML, ss. 2, 357 to 370, sha256:cbada01408adbdfa3a30b676e395f64f87ac7d5c9bd68ab7209b1eded9e077f1 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-11.8.xml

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

## [F-003/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-003
- status: resolved
- note: Applied. The new text was read against the source it links.

## [F-004/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-004
- status: resolved
- note: Applied. The new text was read against the source it links.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Appointment, qualifications, duties, protections and the example match the Act, Guideline E-15 and the Standards. The U.S. section is unchanged since the pass that checked it. The laws-lois.justice.gc.ca pages linked were read in the Department of Justice XML, since the site refused the checker.
- sources_checked: American Academy of Actuaries, P&C Practice Note 2025, PDF pages 15 and 149 to 150, sha256:299cb328818f8669014180a0e1c8543121996b2f9c94f83ea0d8f131d3afe4c3 — https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf; Insurance Companies Act (Canada), Department of Justice XML, ss. 2, 357 to 370, sha256:cbada01408adbdfa3a30b676e395f64f87ac7d5c9bd68ab7209b1eded9e077f1 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-11.8.xml; Insurance Companies Act (Canada), Department of Justice XML, ss. 2, 357, 360 and 363 to 370, sha256:cbada01408adbdfa3a30b676e395f64f87ac7d5c9bd68ab7209b1eded9e077f1 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-11.8.xml; OSFI, Guideline E-15, qualifications, professional development, and reporting, sha256:76fdab602dbe2d894fd6082ac55052a87b7f64aaed805d5992f9956311165323 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/appointed-actuary-legal-requirements-qualifications-peer-review-guideline-2023; CIA, Standards of Practice, 1520, 2230.25 to 2230.30, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005
