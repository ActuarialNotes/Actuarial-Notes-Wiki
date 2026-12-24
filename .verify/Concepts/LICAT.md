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
