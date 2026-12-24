---
target: questions/exam-ila-101/ila101-ilalpm-2024f-q6.md
created: 2026-12-23
---

## [F-001] Data the question relies on was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b
- claim: Part (b) uses mortality rates from the case study, which were not on the page.
- evidence: Added from the SOA exam workbook, tab Question 6 (b), and checked against the Whole Life Product tab of the case study workbook.
- source_rank: 1
- proposed_action: Copied from the source.
- applied: true
- fingerprint: 96925aa202e3

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA document.

## [F-002] A formula line leaves out a term
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b, answer
- claim: The formula omits "1 −" and writes 93.314.17.
- evidence: The working uses the full formula and 93,314.17. SOA solutions PDF p.293-299.
- source_rank: 1
- proposed_action: Keep the SOA's words and add a marked note with the right figure.
- applied: false
- fingerprint: 991f5836d8fd

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every line, table, part, point value and answer compared with the SOA questions and solutions PDFs; the blended survivors and the resulting value recomputed in code; concept tags and objective checked against the 2026-2027 syllabus.
- sources_checked: ILA101 Questions, Fall 2024 LPM Question 6, p.163-166, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf; ILA101 Solutions, Fall 2024 LPM Question 6, p.293-299, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf; https://www.soa.org/globalassets/assets/files/edu/2024/fall/exams/2024-fall-ilalpm-exam.xlsx, tab Question 6 (b), sha256:9577260bd15578b6b49934eb9df1908c624e6e310bd55411d950f28f74fce2e1 — https://www.soa.org/globalassets/assets/files/edu/2024/fall/exams/2024-fall-ilalpm-exam.xlsx; https://www.soa.org/globalassets/assets/files/edu/2024/fall/case-study/ilalpm.xlsx, tab Whole Life Product, sha256:d061f1e269d52663cac1e98c9e079b155cd195fe79462e98b2f8a9afa5738dfd — https://www.soa.org/globalassets/assets/files/edu/2024/fall/case-study/ilalpm.xlsx
