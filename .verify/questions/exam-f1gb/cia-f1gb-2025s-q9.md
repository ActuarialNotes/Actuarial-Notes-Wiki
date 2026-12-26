---
target: questions/exam-f1gb/cia-f1gb-2025s-q9.md
created: 2026-12-24
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Paper and answers compared in code with the CIA's files and reproduced exactly by the converter.
- sources_checked: CIA, Exam F1GB, May 2025, paper, sha256:114b0f93c72761819df88bf90ed42d010a44280275f68c42c786a9943752a3ec — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=820887&fid=820888; CIA, Exam F1GB, May 2025, sample solutions, sha256:f7137039607f08130b3a64e97f8caafa2e3cdcc9f7bd1eb8116e8f1a860b7057 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=820887&fid=820888; Justice Canada, Employment Insurance Act, S.C. 1996, c. 23, ss. 6, 7, 14, 152.07, sha256:21335cfa7e2ffbbced2e84a092d59b59dd4b78bd80c0a8c831caaf81091f15e0 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/E-5.6.xml

## [F-001] EI's waiting week and the application to continue the reduction
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- severity: nit
- status: open
- locus: Part a, solution
- claim: An employee could apply for EI sickness benefits for the weeks in the gap. ABC must report the change within 30 days.
- evidence: EI has a waiting week of its own, which the Commission may waive after sick leave pay (section 40(6) of the Regulations). Section 70(b) also asks the employer to apply to continue the reduction. Neither changes the solution. Read: Employment Insurance Regulations, SOR/96-332, sections 40(6), 61, 63 and 70 — https://laws-lois.justice.gc.ca/eng/regulations/SOR-96-332/
- applied: false
- fingerprint: 7b4bac17c17c

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Part a, solved by Actuarial Notes, was worked separately first. The gap is 17 - 15 = 2 weeks for an accident and 17 - 16 = 1 week for other sickness. Section 63 still asks for 15 weeks, and ESDC's page says the same. 55% of 65,700/52 is 694.90. The other parts are unchanged since they were verified.
- sources_checked: Employment Insurance Regulations, SOR/96-332, sections 40(6), 61, 63 and 70, sha256:2f9bfdbf74365fedb11de6b871833b0f63cdba09bf99af04cd8d95d681917d26 — https://laws-lois.justice.gc.ca/eng/regulations/SOR-96-332/; Employment Insurance Act, S.C. 1996, c. 23, section 12(3)(c), sha256:21335cfa7e2ffbbced2e84a092d59b59dd4b78bd80c0a8c831caaf81091f15e0 — https://laws-lois.justice.gc.ca/eng/acts/E-5.6/; OSFI, 2026 Actuarial Report on the Employment Insurance Premium Rate, 2025 maximum insurable earnings, sha256:e0d6e486ee4374966d7ec9b62707bba254655c380450358db7d220da94cdfae7 — https://www.osfi-bsif.gc.ca/en/oca/actuarial-reports/2026-actuarial-report-employment-insurance-premium-rate
