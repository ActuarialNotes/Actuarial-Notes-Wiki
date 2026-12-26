---
target: questions/exam-f1ila/cia-f1ila-2025s-q6.md
created: 2026-12-24
---

## [F-001] The table for option 2 uses the wrong premiums
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- severity: major
- status: open
- locus: part c, option 2
- claim: A ceded premium of 249.73, a direct premium of 416.22 and a net margin of 30
- evidence: Option 2 sets the reinsurance premium at 216 and passes 60% of the saving to the policyholder. The direct premium is 395.98, the ceded amounts net to 0, and the net margin is 9.76.
- source_rank: 1
- proposed_action: Say so in a note under the answer. The answer stays as the CIA printed it.
- applied: true
- fingerprint: 6814802b29ed

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: A note under the answer now says this. The answer is kept as the CIA printed it.

## [F-002] The recommendation compares the wrong margins
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- severity: major
- status: open
- locus: part d, sample answer
- claim: 30 M versus 18 M
- evidence: 18 is the ceded margin of option 1. The net margins are 12 for option 1 and 9.76 for option 2.
- source_rank: 1
- proposed_action: Say so in a note under the answer. The answer stays as the CIA printed it.
- applied: true
- fingerprint: ffefa4fc4699

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: A note under the answer now says this. The answer is kept as the CIA printed it.

## [F-003] A French abbreviation left in the translation
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- severity: minor
- status: open
- locus: part c, translated tables
- claim: The row for the risk adjustment was headed AR.
- evidence: AR is the French abbreviation. The rest of the page uses RA. Changed in both tables.
- source_rank: 1
- applied: true
- fingerprint: cf80d9f93664

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- resolves: F-003
- status: resolved
- note: Both tables now say RA.

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- status_set: in_review
- checks_run: Question, points, tables and answer compared with the CIA's files by regenerating the question; the English translation read against the French; objective and concept tags read against the CIA's syllabus. Every figure recomputed. The question asks for compensation of one standard deviation and also for a 70% probability; the answer uses the second, which is a fair reading. The notes on errors were written by this checker, so a second checker has to read them before the question can be verified.
- sources_checked: CIA, FCIA Exam 1 – Individual Life and Annuities, June 2025 paper and participants' solutions, Q6, sha256:1331621db94a21ad63e3cc2c111f2d714397df42f6b092946669757980b99ef7 — https://www.cia-ica.ca/publications/226013e/; IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, paragraphs 32, 37, 38 and 60 to 70A — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036; CIA, FCIA Exam 1 – Individual Life and Annuities syllabus, learning objectives, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk2-f1ila
- run_id: 2026-12-24T03:49Z/95bb
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: A second check, by a checker who wrote none of the notes or solutions. Parts b and c reworked before the notes were read, with the 70th percentile of the normal distribution: a direct premium of 416.22, and under option 2 a saving of 33.73, a direct premium of 395.98, a margin of 9.76, a net risk adjustment of 26.22 and ceded balances of 0. Net margins of 12 and 9.76 compared for part d.
- sources_checked: CIA, FCIA Exam 1 – Individual Life and Annuities, June 2025 paper and participants' solutions, Q6, sha256:1331621db94a21ad63e3cc2c111f2d714397df42f6b092946669757980b99ef7 — https://www.cia-ica.ca/publications/226013e/; IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, paragraphs 32, 37, 38 and 60 to 70A — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036; CIA, FCIA Exam 1 – Individual Life and Annuities syllabus, learning objectives, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064
- note: Every sentence and figure in the notes on parts c and d is right.
