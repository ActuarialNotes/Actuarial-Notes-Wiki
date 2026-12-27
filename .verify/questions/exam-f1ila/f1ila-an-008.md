---
target: questions/exam-f1ila/f1ila-an-008.md
created: 2026-12-24
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Answered from the question alone before reading the solution; the answer agrees. Figures recomputed in code. The tests and records asked for read against the Standards.
- sources_checked: CIA, Standards of Practice (April 1, 2026), subsection 1440, paragraphs .07 to .14, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005; IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, Appendix A, liability for incurred claims — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036

## [F-001] A weak concept tag
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- severity: minor
- status: open
- locus: concept tags
- claim: The question is tagged with Latent Liability.
- evidence: It is about deaths that have happened and haven't been reported. The syllabus lists these as late reported claims, separately from latent claims.
- source_rank: 1
- proposed_action: Tag IBNR in place of Latent Liability, once another question on latent claims is written. Without this tag Latent Liability has two questions.
- applied: false
- fingerprint: fc05de39912c

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/d91e
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The question is now linked to IBNR in place of Latent Liability.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/d91e
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Only the concept link changed since the last check. IBNR is what the question tests.
- sources_checked: CIA, Standards of Practice (April 1, 2026), subsection 1440, paragraphs .07 to .14, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005; IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, Appendix A, liability for incurred claims — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036
