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
