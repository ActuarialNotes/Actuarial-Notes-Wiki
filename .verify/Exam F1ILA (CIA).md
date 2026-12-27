---
target: Exam F1ILA (CIA).md
created: 2026-12-24
---

## [F-001] A linked page has no life insurance content
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- severity: minor
- status: open
- locus: valuation, advanced topics, objective on latent claims
- claim: The line links Latent Liability.
- evidence: The definition fits, but every example on the page is from property and casualty insurance, such as asbestos and Superfund.
- source_rank: 1
- proposed_action: Add a short section to the page on latent claims in life and disability insurance.
- applied: false
- fingerprint: ea151ff41ca0

## [F-002] A linked page covers the wrong ratios
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- severity: minor
- status: open
- locus: IFRS 17 objective 9 and financial management objective 1
- claim: Both lines link Key Financial Measures.
- evidence: The page covers combined ratios, premium to surplus and U.S. regulatory tests for property and casualty insurers. Its short Canadian section is about property and casualty indicators too. A life insurer's measures, such as the LICAT ratios and the movement of the contractual service margin, aren't on it.
- source_rank: 1
- proposed_action: Add a section on life insurers' measures to the page. No other page fits the lines better.
- applied: false
- fingerprint: 31ea9dfa0600

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Every objective, subsection and weight compared word for word with the CIA's syllabus. Every link opened and read for the meaning the line needs.
- sources_checked: CIA, FCIA Exam 1 – Individual Life and Annuities syllabus, whole document, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/d91e
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The Latent Liability page now has a section on life and health insurance, checked against IFRS 17.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/d91e
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: The Key Financial Measures page now has a section on a life insurer's measures, checked against IFRS 17 and the embedded value paper.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/d91e
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The only change since the last check is a Key concepts line that names Guaranteed Minimum Death Benefit and Hedging under stochastic techniques. Both pages were opened. The two questions borrowed for them, on a guaranteed minimum death benefit and on hedging variable annuity guarantees, were read whole and fit the objective.
- sources_checked: CIA, FCIA Exam 1 – Individual Life and Annuities syllabus, whole document, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064
