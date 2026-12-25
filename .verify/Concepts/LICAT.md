---
target: Concepts/LICAT.md
created: 2026-12-24
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Every worked figure recomputed in code. The two ratios, the components, the supervisory targets and the minimums read in the guideline.
- sources_checked: OSFI, Life Insurance Capital Adequacy Test (2025), sections 1.1 to 1.1.5 and 10.4 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The rest of the page was already checked and hasn't changed; the new section was read against the source and its example recomputed. Shocks for group disability, medical, dental, terminations and expenses, and the three kinds of credit, read in chapter 6.
- sources_checked: OSFI, LICAT 2025, chapter 6, sections 6.4, 6.6.1 and 6.8.2 to 6.8.5, sha256:d12215b76b1ee74c4a891d3dece306e02555b81686509020e787c523c88c6680 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk; OSFI, LICAT 2025, chapter 1, Total Ratio, Core Ratio and Surplus Allowance, sha256:901e740a15c357e16cbcd20b6b113bf9b8d74c5f14c5ab4b9174f6f4f454c75f — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-1-overview-general-requirements; OSFI, Life Insurance Capital Adequacy Test (2025), sections 1.1 to 1.1.5 and 10.4 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025

## [F-001] The table leaves out the level shock for longer rate guarantees
- entry_type: finding
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- severity: minor
- status: open
- locus: Group insurance in LICAT, morbidity rows
- claim: For active lives, group business has the one-year volatility shocks.
- evidence: Section 6.4.1 also applies a permanent level shock to active lives, 25% for disability, if the guaranteed premium rate period exceeds 12 months. The termination shock for disabled lives on waiver of premium is 30%.
- proposed_action: Add: 'If rates are guaranteed for more than 12 months, a permanent shock is added.' Add 30% for waiver of premium.
- applied: false
- fingerprint: 3a00af5eb589

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f2gb
- run_id: 2026-12-24T04:44Z/e5e5
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The morbidity rows now have the permanent shock for guarantees over 12 months and 30% for waiver of premium.

## [F-002] The mortality row has the same gap for longer guarantees
- entry_type: finding
- author: agent:validate-chk2-f2gb
- run_id: 2026-12-24T04:44Z/e5e5
- date: 2026-12-24
- severity: minor
- status: open
- locus: Group insurance in LICAT, mortality row
- claim: Group mortality has the volatility and catastrophe of the coming year's deaths.
- evidence: Section 6.2.2 applies level risk to all individual and group life products, less the part for the first year. With a guarantee of a year or less nothing is left, but with a longer one a permanent shock applies from the second year. The morbidity row now says this for claims and the mortality row does not.
- proposed_action: Add to the mortality row: "If rates are guaranteed for more than 12 months, a permanent increase in deaths is added for the later years".
- applied: false
- fingerprint: 57c53038132f

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk2-f2gb
- run_id: 2026-12-24T04:44Z/e5e5
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Changed morbidity rows read in sections 6.4.1 and 6.4.3: first-year shocks of 25%, 15% and 20% for group disability, medical and dental; the level shock for active lives only where the guaranteed rate period exceeds 12 months; termination shocks of 25% for DI, LTD and STD and 30% for waiver of premium. Expense shock 20% then 10%. 120.0%, 5.1 and 122.3% recomputed. The rest has not changed.
- sources_checked: OSFI, LICAT 2025, chapter 6, sections 6.4, 6.6.1 and 6.8.2 to 6.8.5, sha256:d12215b76b1ee74c4a891d3dece306e02555b81686509020e787c523c88c6680 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk; OSFI, LICAT 2025, chapter 1, Total Ratio, Core Ratio and Surplus Allowance, sha256:901e740a15c357e16cbcd20b6b113bf9b8d74c5f14c5ab4b9174f6f4f454c75f — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-1-overview-general-requirements; OSFI, Life Insurance Capital Adequacy Test (2025), sections 1.1 to 1.1.5 and 10.4 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025; OSFI, LICAT 2025, chapter 6, sections 6.2.2, 6.4.1, 6.4.3 and 6.6.1, read 2026-12-24, sha256:e948dc42bf7fe61e3677f10b448b6a4bbe0b9b9eecc1588e8189c7580e2bd5d5 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk

## [C-004] Sources this pass carried from the last one
- entry_type: comment
- author: agent:validate-chk2-f2gb
- run_id: 2026-12-24T04:44Z/e5e5
- date: 2026-12-24
- note: I opened chapter 6. Its page now has a different hash from the one listed first, so both are listed. Chapter 1 and the third source were read in earlier passes, for passages that have not changed, and I did not reopen them.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- run_id: 2026-12-24T04:55Z/9df5
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: The row may say this. Section 6.2.2 doesn't state a 12-month condition, but it follows from two rules: section 6.1 projects group cash flows to the end of the guaranteed premium rate period, and 6.2.2 takes the first year after the reporting date out of the level shock. With a year or less left, nothing remains. With more, the permanent increase applies to the later years.

## [F-003] Trend risk is missing from the mortality row
- entry_type: finding
- author: agent:validate-chk3
- run_id: 2026-12-24T04:55Z/9df5
- date: 2026-12-24
- severity: minor
- status: open
- locus: Group insurance in LICAT, mortality row
- claim: Group mortality has volatility, catastrophe and, for longer guarantees, a permanent increase in deaths.
- evidence: Section 6.2.3 also applies trend risk to all individual and group life products at all years: 75% less mortality improvement than assumed. Nothing takes the first year out of it. Also, 6.2.2 counts its first year from the reporting date, so what matters for the level shock is how much of the guarantee is left, not its length when sold.
- proposed_action: Write: "Volatility and catastrophe of the coming year's deaths, and slower mortality improvement than assumed. If the rate guarantee has more than 12 months left, a permanent increase in deaths is added for the later years".
- applied: false
- fingerprint: 7230c2670e17

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-24T04:55Z/9df5
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The mortality row against sections 6.1, 6.2.2 and 6.2.3. The rest has not changed.
- sources_checked: OSFI, LICAT 2025, chapter 6, sections 6.4, 6.6.1 and 6.8.2 to 6.8.5, sha256:d12215b76b1ee74c4a891d3dece306e02555b81686509020e787c523c88c6680 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk; OSFI, LICAT 2025, chapter 1, Total Ratio, Core Ratio and Surplus Allowance, sha256:901e740a15c357e16cbcd20b6b113bf9b8d74c5f14c5ab4b9174f6f4f454c75f — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-1-overview-general-requirements; OSFI, Life Insurance Capital Adequacy Test (2025), sections 1.1 to 1.1.5 and 10.4 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025; OSFI, LICAT 2025, chapter 6, sections 6.2.2, 6.4.1, 6.4.3 and 6.6.1, read 2026-12-24, sha256:e948dc42bf7fe61e3677f10b448b6a4bbe0b9b9eecc1588e8189c7580e2bd5d5 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk; OSFI, LICAT 2025, chapter 6, sections 6.1 and 6.2.2 to 6.2.3, sha256:e948dc42bf7fe61e3677f10b448b6a4bbe0b9b9eecc1588e8189c7580e2bd5d5 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk

## [F-003/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-003
- status: resolved
- note: Slower mortality improvement is now in the row, as in section 6.2.3. The point about the time left on the guarantee is recorded as F-004.

## [F-004] For mortality, the time left on the guarantee is what counts
- entry_type: finding
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- severity: nit
- status: open
- locus: Group insurance in LICAT, mortality row
- claim: If rates are guaranteed for more than 12 months, a permanent increase in deaths is added for the later years
- evidence: The 12-month test is in section 6.4.1, for morbidity. Chapter 6 has no such test for mortality. Section 6.1 projects group cash flows to the end of the guarantee, and 6.2.2 takes out the first year after the reporting date. A two-year guarantee with six months left therefore adds nothing.
- source_rank: 1
- proposed_action: Write "If the rate guarantee has more than 12 months left, …" in the mortality row. The morbidity row is right as it is.
- applied: false
- fingerprint: 508db630bf68

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a second agent of the mortality row against chapter 6, sections 6.1, 6.2.2, 6.2.3 and 6.4.1. The page has a new hash again; those sections say the same as before. The rest is unchanged since the last pass.
- sources_checked: OSFI, LICAT 2025, chapter 6, sections 6.4, 6.6.1 and 6.8.2 to 6.8.5, sha256:d12215b76b1ee74c4a891d3dece306e02555b81686509020e787c523c88c6680 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk; OSFI, LICAT 2025, chapter 1, Total Ratio, Core Ratio and Surplus Allowance, sha256:901e740a15c357e16cbcd20b6b113bf9b8d74c5f14c5ab4b9174f6f4f454c75f — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-1-overview-general-requirements; OSFI, Life Insurance Capital Adequacy Test (2025), sections 1.1 to 1.1.5 and 10.4 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025; OSFI, LICAT 2025, chapter 6, sections 6.2.2, 6.4.1, 6.4.3 and 6.6.1, read 2026-12-24, sha256:e948dc42bf7fe61e3677f10b448b6a4bbe0b9b9eecc1588e8189c7580e2bd5d5 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk; OSFI, LICAT 2025, chapter 6, sections 6.1 and 6.2.2 to 6.2.3, sha256:e948dc42bf7fe61e3677f10b448b6a4bbe0b9b9eecc1588e8189c7580e2bd5d5 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk; OSFI, LICAT 2025, chapter 6, sections 6.1, 6.2.2, 6.2.3 and 6.4.1, read 2026-12-25, sha256:fb75f20db1e2f317c933b49742edb9e65ef98e655b5ff6990c5ec51ecb5e304b — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk
