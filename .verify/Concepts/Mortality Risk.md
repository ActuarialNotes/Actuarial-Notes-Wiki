---
target: Concepts/Mortality Risk.md
created: 2026-12-23
---

## [F-001] Catastrophe factors and first-year reduction missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: Required capital in Canada
- claim: Capital is required for four components, with shocks given for level, trend and volatility only.
- evidence: LICAT 2025, 6.2.5, sets extra deaths per thousand of 1.0 (Canada), 1.2 (U.S., U.K.), 1.5 (other Europe) and 2.0 (Japan, other). Section 6.2.2 reduces the level component by its first-year part to avoid double counting volatility.
- source_rank: 2
- proposed_action: Both rules are added after the table.
- applied: true
- fingerprint: 2a848d973b90

## [F-002] Correlation is of annual improvement
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: nit
- status: open
- locus: Managing mortality risk, last paragraph
- claim: The correlation is between mortality improvement at ages 35 and 75.
- evidence: Milliman 2016 measures annual mortality improvement.
- source_rank: 3
- proposed_action: "Annual" is added.
- applied: true
- fingerprint: 2504d3d40dce

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page: Both rules are added after the table.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page: "Annual" is added.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every LICAT formula and shock; both examples recomputed (893,532; 282,560; 2,171,284; 21.9%); no later LICAT found on OSFI's site
- sources_checked: OSFI LICAT 2025, ch. 6, sections 6.1-6.2.5 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk (sha256 af7d21da7ad0e7f016667d5c80c2a39a1f4eb93b8092bf0b614ab8d9f6fc8bb4); Milliman, Diversification of longevity and mortality risk (2016), PDF pp. 20-21 and correlation table — https://media.milliman.com/v1/media/edge/images/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2016/Diversification-longevity-mortality-risk.pdf (sha256 af493ebcb8b4546bfc32f769e94d558a8900066e813ae74185f950ad229106ba); SOA, Economic Capital for Life Insurance Companies (2016), p. 26 — https://www.soa.org/globalassets/assets/files/research/projects/research-2016-economic-capital-life-insurance-report.pdf (sha256 a017087358c5fdda6cb39344b052e28a4af2ad6ffeab9a8a4bcb8efda3e880a7)

## [F-003] 'Most of the liability' isn't sourced
- entry_type: finding
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- severity: nit
- status: open
- locus: Pension section, 'A plan's experience is weighted by pension amount'
- claim: they account for most of the liability
- evidence: Rank 1: the CIA's 2024 pensioner mortality study (sections 2.3.3 and 3.4.1) supports lower mortality at higher pension amounts and weighting by amount. It doesn't say that members with large pensions hold most of the liability, which depends on the plan.
- source_rank: 1
- proposed_action: Say "they account for more of the liability than their number suggests".
- applied: false
- fingerprint: dbf84ce69462

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: New pension section read against Appendix A and the CIA mortality study; example recomputed; rest unchanged since the last check
- sources_checked: OSFI LICAT 2025, ch. 6, sections 6.1-6.2.5 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk (sha256 af7d21da7ad0e7f016667d5c80c2a39a1f4eb93b8092bf0b614ab8d9f6fc8bb4); Milliman, Diversification of longevity and mortality risk (2016), PDF pp. 20-21 and correlation table — https://media.milliman.com/v1/media/edge/images/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2016/Diversification-longevity-mortality-risk.pdf (sha256 af493ebcb8b4546bfc32f769e94d558a8900066e813ae74185f950ad229106ba); SOA, Economic Capital for Life Insurance Companies (2016), p. 26 — https://www.soa.org/globalassets/assets/files/research/projects/research-2016-economic-capital-life-insurance-report.pdf (sha256 a017087358c5fdda6cb39344b052e28a4af2ad6ffeab9a8a4bcb8efda3e880a7); CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), Appendix A, longevity and mortality, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101; CIA, 2024 Canadian Pensioner Mortality Research Project (March 2026), sections 2.3.3 and 3.4.1 (higher pension amounts, lower mortality), sha256:3d220409930741316c65160d3304c45268281573c499b4bfa704e02e74950c60 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=812883&fid=812884

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:author-f3ret
- run_id: 2026-12-24T13:34Z/5476
- date: 2026-12-24
- resolves: F-003
- status: resolved
- note: Now 'they account for more of the liability than their number suggests'.

## [C-003] Validation pass — in_review
- entry_type: comment
- author: agent:author-f3ret
- run_id: 2026-12-24T13:34Z/5476
- date: 2026-12-24
- status_set: in_review
- checks_run: One clause changed by the author; another reader needs to confirm it. The rest is as last verified.
- sources_checked: OSFI LICAT 2025, ch. 6, sections 6.1-6.2.5 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk (sha256 af7d21da7ad0e7f016667d5c80c2a39a1f4eb93b8092bf0b614ab8d9f6fc8bb4); Milliman, Diversification of longevity and mortality risk (2016), PDF pp. 20-21 and correlation table — https://media.milliman.com/v1/media/edge/images/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2016/Diversification-longevity-mortality-risk.pdf (sha256 af493ebcb8b4546bfc32f769e94d558a8900066e813ae74185f950ad229106ba); SOA, Economic Capital for Life Insurance Companies (2016), p. 26 — https://www.soa.org/globalassets/assets/files/research/projects/research-2016-economic-capital-life-insurance-report.pdf (sha256 a017087358c5fdda6cb39344b052e28a4af2ad6ffeab9a8a4bcb8efda3e880a7); CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), Appendix A, longevity and mortality, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101; CIA, 2024 Canadian Pensioner Mortality Research Project (March 2026), sections 2.3.3 and 3.4.1 (higher pension amounts, lower mortality), sha256:3d220409930741316c65160d3304c45268281573c499b4bfa704e02e74950c60 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=812883&fid=812884

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The one changed clause. It follows from larger pensions counting for more of the liability than their number. The rest has not changed since it was verified.
- sources_checked: OSFI LICAT 2025, ch. 6, sections 6.1-6.2.5 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk (sha256 af7d21da7ad0e7f016667d5c80c2a39a1f4eb93b8092bf0b614ab8d9f6fc8bb4); Milliman, Diversification of longevity and mortality risk (2016), PDF pp. 20-21 and correlation table — https://media.milliman.com/v1/media/edge/images/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2016/Diversification-longevity-mortality-risk.pdf (sha256 af493ebcb8b4546bfc32f769e94d558a8900066e813ae74185f950ad229106ba); SOA, Economic Capital for Life Insurance Companies (2016), p. 26 — https://www.soa.org/globalassets/assets/files/research/projects/research-2016-economic-capital-life-insurance-report.pdf (sha256 a017087358c5fdda6cb39344b052e28a4af2ad6ffeab9a8a4bcb8efda3e880a7); CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), Appendix A, longevity and mortality, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101; CIA, 2024 Canadian Pensioner Mortality Research Project (March 2026), sections 2.3.3 and 3.4.1 (higher pension amounts, lower mortality), sha256:3d220409930741316c65160d3304c45268281573c499b4bfa704e02e74950c60 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=812883&fid=812884
