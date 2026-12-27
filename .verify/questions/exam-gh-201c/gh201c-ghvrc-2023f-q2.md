---
target: questions/exam-gh-201c/gh201c-ghvrc-2023f-q2.md
created: 2026-12-23
---

## [F-001] Three rows had run together
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part d, table of information
- claim: The two drug costs and the treatment schedule were in one cell.
- evidence: The SOA's table gives each its own row.
- source_rank: 1
- proposed_action: Split the rows.
- applied: true
- fingerprint: cff6588d768d

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Split the rows.

## [F-002] A sentence about a spreadsheet was left in the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part f, question
- claim: The question says the spreadsheet has more data for it.
- evidence: The SOA's workbook has no data for this part.
- source_rank: 1
- proposed_action: Took the sentence out.
- applied: true
- fingerprint: 6cc9525c9ac6

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Took the sentence out.

## [F-003] The SOA has struck out part of this question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts c and f(ii)
- claim: The page shows parts c and f(ii) with no sign that the SOA has dropped them.
- evidence: The SOA's curated set prints them crossed out. The set keeps only what fits the current course, so these parts are no longer examinable.
- source_rank: 1
- proposed_action: Add a marked line saying the SOA has struck these parts out.
- applied: false
- fingerprint: d660d1665b95

## [F-004] The proposed drug price rules have since been settled
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b, answer
- claim: The answer lists the changes to the Patented Medicines Regulations as proposals and names a basket of seven countries.
- evidence: The amended regulations came into force on July 1, 2022 with a basket of eleven countries, the PMPRB11 (PMPRB, 2022-23 Departmental Results Report, p. 7).
- source_rank: 3
- proposed_action: Add a marked note that the basket is now eleven countries.
- applied: false
- fingerprint: 7bcdef775aa5

## [F-005] The last line of the table is misnamed
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part e, answer
- claim: The $3,706.35 is labelled One-time cash payment required.
- evidence: It is the annual rebate, as the table below it shows.
- source_rank: 1
- proposed_action: Mention this in a note.
- applied: false
- fingerprint: 5049573e645a

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/728b
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; all 60 months of both drug costs, the $41,251 and $63,463 payments and the rebate of $3,706 recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Fall 2023, Q2, pp. 161-163, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Fall 2023, Q2, pp. 297-303, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH VRC Fall 23 #2, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; PMPRB, 2022-23 Departmental Results Report, p. 7, sha256:698ec00fb16e8c36064fd6cb09519e0a15dc0742cc0a670425390e79371d0115 — https://www.canada.ca/content/dam/pmprb-cepmb/documents/transparency/departmental-results-report/2023/PMPRB_2022-23%20DRR_EN_Final.pdf
- note: The question and answer match the SOA's. 3 points in the SOA's own text are noted as open.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Removed parts c and f(ii), which the SOA has crossed out, and corrected the points. Part f keeps its one point.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: The note now says which change took effect. SOR/2022-162 repealed the net-price reporting and the new factors, so only the eleven-country basket came into force. An earlier wording of the note said all of them had.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: the parts kept compared with the SOA's curated question pages, the points added up, and the concept tags checked against the parts that remain
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Fall 2023, Q2, pp. 161-163, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Fall 2023, Q2, pp. 297-303, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH VRC Fall 23 #2, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; PMPRB, 2022-23 Departmental Results Report, p. 7, sha256:698ec00fb16e8c36064fd6cb09519e0a15dc0742cc0a670425390e79371d0115 — https://www.canada.ca/content/dam/pmprb-cepmb/documents/transparency/departmental-results-report/2023/PMPRB_2022-23%20DRR_EN_Final.pdf; Canada Gazette, Part II, vol. 156, no. 14, SOR/2022-162 (Regulatory Impact Analysis Statement), sha256:adca40f445f9351d4729afbc686d6324e07d7d3e55b4a1a741549459cbaef421 as fetched 2026-12-23 — https://gazette.gc.ca/rp-pr/p2/2022/2022-07-06/html/sor-dors162-eng.html
- note: The page now holds only the parts the SOA still sets. The note on part b is corrected. 1 minor point in the SOA's text stays open.
