---
target: questions/exam-atpa/atpa-an-009.md
created: 2026-12-23
---

## [F-001] Option D is faulted for something it doesn't say
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T00:44Z/fc9f
- date: 2026-12-23
- severity: nit
- status: open
- locus: explanation, option D
- claim: The treatment goes unrecorded when it must be stated and applied the same way to new business.
- evidence: Option D says to fill each 0 with the mean age and no indicator. It says nothing about whether the treatment is disclosed. ASOP No. 23, sections 3.3(b) and 4.1(e), treats disclosing the steps taken as a separate duty. The reason that remains, that the model can't tell filled values from real ones, is enough to reject D, and the CAS monograph, section 4.2, recommends an error flag for the same reason.
- source_rank: 2
- proposed_action: Take out the clause about the treatment going unrecorded.
- applied: true
- fingerprint: b0d500288f8e

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T00:44Z/fc9f
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Took out the clause. The rest of the explanation is unchanged.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T00:44Z/fc9f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: solved from the stem before reading the key, answers agree; every option judged; each option against the standard; the edited explanation re-read
- sources_checked: ASB, ASOP No. 23 Data Quality (Doc. 185, Dec 2016), §2.5 a review is not as detailed as an audit; §3.3(a)-(b); §3.8(c) no audit required; §4.1(d)-(e) disclosures, PDF pp.7-12, sha256:784c57a1379b189b234452dc7fe18d391ae86e7f5fb8815d14d35400eb3e7bdf — https://www.actuarialstandardsboard.org/wp-content/uploads/2017/01/asop023_185.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §4.2 PDF pp.47-48 (deleting records with an error can lose a systematic group; replace and add an error flag), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
