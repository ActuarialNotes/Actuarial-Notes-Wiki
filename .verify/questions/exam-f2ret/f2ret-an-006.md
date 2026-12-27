---
target: questions/exam-f2ret/f2ret-an-006.md
created: 2026-12-25
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:37Z/3e95
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved without the key; the answer agrees. The rule was read in the source.
- sources_checked: FASB, Statement No. 158, paragraphs 4 and 7, sha256:4c9a0827c9de6b51c4079f5e35dfe9026dc42aa4f2712928567bd3ee5a62ccfe — https://storage.fasb.org/fas158.pdf; IAS 19, paragraphs 103, 122, 140 and 145, as adopted in Commission Regulation (EU) 2023/1803, sha256:277e50295f33dee5ca91bf71bb735764145f3d8c613f270ad02ac80d4c10d57c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803; FASB, Accounting Standards Update No. 2018-14, summary (main provisions) and paragraph 715-20-50-1(s) and (t), sha256:33229dae1d2cbbcd4ac60835cdfd083580ae32b35febe2b20dbf590f4c41f044 — https://storage.fasb.org/ASU_2018-14.pdf

## [F-001] Wording of the source line
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:37Z/3e95
- date: 2026-12-25
- severity: nit
- status: open
- locus: Source line
- claim: Statement No. 158, paragraphs 7.
- evidence: One paragraph is cited.
- source_rank: 4
- proposed_action: Change it to "paragraph 7".
- applied: false
- fingerprint: f2a4d947e921

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- run_id: 2026-12-25T21:40Z/chk3
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The line now reads "paragraph 7".

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-25T21:40Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The source line is the only change. Answer A, B and D holds under ASU 2018-14 too.
- sources_checked: FASB, Statement No. 158, paragraphs 4 and 7, sha256:4c9a0827c9de6b51c4079f5e35dfe9026dc42aa4f2712928567bd3ee5a62ccfe — https://storage.fasb.org/fas158.pdf; FASB, Accounting Standards Update No. 2018-14, summary (main provisions) and paragraph 715-20-50-1, sha256:33229dae1d2cbbcd4ac60835cdfd083580ae32b35febe2b20dbf590f4c41f044 — https://storage.fasb.org/ASU_2018-14.pdf; IAS 19, paragraphs 103, 122, 140 and 145, as adopted in Commission Regulation (EU) 2023/1803, sha256:006897affd8f6f6892c479e57cd1185433b7619484514e2e7223ea4c77bd445c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803
