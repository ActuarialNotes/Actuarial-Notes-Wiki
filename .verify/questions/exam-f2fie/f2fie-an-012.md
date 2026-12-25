---
target: questions/exam-f2fie/f2fie-an-012.md
created: 2026-12-25
---

## [F-001] The only source is another page on this site
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: minor
- status: open
- locus: source line
- claim: The source line names our page Agency Theory.
- evidence: The Nobel committee's background to the 2016 prize gives the two conditions, conflicting interests and behaviour that can't be observed. The SEC staff's 2005 report found pension consultants who were paid by the managers they recommend and seldom told their clients.
- source_rank: 1
- proposed_action: Replace the line with: SEC, Staff Report Concerning Examinations of Select Pension Consultants (https://www.sec.gov/news/studies/pensionexamstudy.pdf), on consultants paid by managers; Nobel Prize, popular background 2016 (https://www.nobelprize.org/uploads/2018/06/popular-economicsciences2016.pdf), on the two conditions.
- applied: false
- fingerprint: 748d48c5949d

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: The question was solved before the key was read, and the answer agrees. Every calculation was reworked in code. The sources listed were opened.
- sources_checked: SEC, Staff Report Concerning Examinations of Select Pension Consultants (May 2005), findings and recommendations, sha256:55df7dde10848687ccf2cbc13a070d9ef1ba822e0afd443be6ad0d52d82ce194 — https://www.sec.gov/news/studies/pensionexamstudy.pdf; Popular Infomation - The Prize in Economic Sciences 2016, conditions for a contract problem, sha256:4ee02febabf2253885e8c7ca6351dfa32fa5c71e1582bca8778d9ed11234e853 — https://www.nobelprize.org/uploads/2018/06/popular-economicsciences2016.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The SEC staff report and the Nobel Prize background are cited. The answer's statements on consultants paid by managers agree with the SEC report.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. Solved from the stem before reading the key, and every figure agrees.
- sources_checked: SEC, Staff Report Concerning Examinations of Select Pension Consultants (May 2005), findings and recommendations, sha256:55df7dde10848687ccf2cbc13a070d9ef1ba822e0afd443be6ad0d52d82ce194 — https://www.sec.gov/news/studies/pensionexamstudy.pdf; Popular Infomation - The Prize in Economic Sciences 2016, conditions for a contract problem, sha256:4ee02febabf2253885e8c7ca6351dfa32fa5c71e1582bca8778d9ed11234e853 — https://www.nobelprize.org/uploads/2018/06/popular-economicsciences2016.pdf
