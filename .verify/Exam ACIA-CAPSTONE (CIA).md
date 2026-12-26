---
target: Exam ACIA-CAPSTONE (CIA).md
created: 2026-12-25
---

## [F-001] The link for a swap's market value opens the bond page
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:01Z/9afb
- date: 2026-12-25
- severity: minor
- status: open
- locus: A2.7, item 2
- claim: [[Market Value|market value]] of an interest rate swap.
- evidence: The Market Value page defines the market value of a bond. The value of a swap is on the Interest Rate Swap page, which item 1 of the same section links.
- source_rank: 5
- proposed_action: Change the link to [[Interest Rate Swap#Market value of a swap|market value]]. Change the Market Value tag on capstone-an-112 too.
- applied: false
- fingerprint: f62a00175681

## [F-002] The homeowners link opens a page about U.S. policies
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:01Z/9afb
- date: 2026-12-25
- severity: minor
- status: open
- locus: A4.14, item 1
- claim: [[Homeowners Policy|homeowners]] on a Canadian syllabus.
- evidence: The page describes the U.S. ISO forms (HO-2 to HO-8). The Insurance Bureau of Canada describes four levels of home coverage: Comprehensive, Broad, Basic (Named Perils) and No Frills. Questions capstone-an-134 to 136 test the Canadian terms.
- source_rank: 1
- proposed_action: Add a section on the four Canadian levels to the Homeowners Policy page, from https://www.ibc.ca/insurance-basics/home/types-of-home-insurance-coverage, and link to that heading.
- applied: false
- fingerprint: ab3514abce02

## [C-001] Comment
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:01Z/9afb
- date: 2026-12-25
- note: Sections A2 and A4 only: compared word for word with the CIA syllabus of the recorded sha256, with no difference in the words. All 235 links resolve to a page or heading. The rest of the page was not checked in this pass.

## [F-003] The t and F tests have no links
- entry_type: finding
- author: agent:validate-chk3
- run_id: 2026-12-26T00:00Z/chk3
- date: 2026-12-25
- severity: nit
- status: open
- locus: A5, generalized linear models, item 4
- claim: t and F tests is plain text.
- evidence: The other tests on the line are linked, and the vault has pages for the t distribution and the F distribution.
- source_rank: 5
- proposed_action: Link t to [[Student's t-Distribution|t]] and F to [[F-Distribution|F]].
- applied: false
- fingerprint: ce808bef4018

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-26T00:00Z/chk3
- date: 2026-12-25
- status_set: in_review
- checks_run: The top of the page and sections A1 and A5, compared with the syllabus by code and by eye. The words are the same. Two headings are ours: Parts of the exam and Grading. Every link in A1 and A5 opens a page or heading that exists. Section A3 wasn't checked in this pass.
- sources_checked: CIA Education Syllabus, ACIA Capstone Exam and Modules (last updated November 10, 2026), sha256:e3e6880bcaff3cb33be3ce086fe055ced060d6f0770750d2132b5eb3bec95559 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=608114&fid=627235

## [C-003] A3.1 items 10 to 15 and A3.4 to A3.13
- entry_type: comment
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- note: Compared by code with the text of the PDF downloaded today (CIA, syllabus document for the ACIA Capstone Exam, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=608114&fid=627235, sha256 e3e6880bcaff3cb33be3ce086fe055ced060d6f0770750d2132b5eb3bec95559): the ten headings and every item match word for word. All 80 links on these lines land on a page that exists, and every heading they name exists. This covers these lines only.

## [C-004] A5, item 4: links for t and F tests
- entry_type: comment
- author: agent:validate-chk-cap-c1b
- run_id: 2026-12-25T22:27Z/4c22
- date: 2026-12-25
- note: The words match the CIA's syllabus (sha256:e3e6880b, objective A5 d). The links from t to Student's t-Distribution and from F to F-Distribution are right. Only this line was checked.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-25T23:00Z/chkc2b
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The swap's market value now links to the swap page. The words still match the CIA's.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-25T23:00Z/chkc2b
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The homeowners link now opens the section on home insurance in Canada, which was read against the IBC page.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-25T23:00Z/chkc2b
- date: 2026-12-25
- resolves: F-003
- status: resolved
- note: The t and F tests are now linked, and both links open the right pages.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-25T23:40Z/chkpage
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The whole page. The PDF was downloaded again today and hasn't changed. Compared by code, sections A1 to A5 match it word for word and the items are numbered in order. The top of the page matches too, apart from our own headings and the table of exam parts, set as a list and read by eye. The six hours, the two sections and the open-book rule are right. The CIA gives no section weights or exam dates here, and the page states none. All 809 links open a page and heading that exist, and each of the 477 targets was read for the right meaning. Every reading, chapter and section code in Source Material matches the CIA's four tables.
- sources_checked: CIA Education Syllabus, ACIA Capstone Exam and Modules (last updated November 10, 2026), sha256:e3e6880bcaff3cb33be3ce086fe055ced060d6f0770750d2132b5eb3bec95559 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=608114&fid=627235
