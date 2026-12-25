---
target: questions/exam-f2fie/f2fie-an-013.md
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
- claim: The source line names our page Stakeholder.
- evidence: Painter and Isaac (Conning) set out in section 6 how policyholders, regulators, debtholders and shareholders each see an insurer's capital. It doesn't cover participating policyholders.
- source_rank: 1
- proposed_action: Replace the line with Painter and Isaac, A Multi-Stakeholder Approach to Capital Adequacy (https://www.soa.org/globalassets/assets/files/pubs/apf0702_01.pdf), section 6, and add that the point on participating policyholders is the solution's own.
- applied: false
- fingerprint: ddce944f6c5f

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: The question was solved before the key was read, and the answer agrees. Every calculation was reworked in code. The sources listed were opened.
- sources_checked: Painter and Isaac, A Multi-Stakeholder Approach to Capital Adequacy, section 6, sha256:818a7df694672fafa14bb14abded7526b9172c33eb4442647b1da811928c1635 — https://www.soa.org/globalassets/assets/files/pubs/apf0702_01.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Painter and Isaac is cited, and its section 6 covers the four groups in the answer.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. Solved from the stem before reading the key, and every figure agrees.
- sources_checked: Painter and Isaac, A Multi-Stakeholder Approach to Capital Adequacy, section 6, sha256:818a7df694672fafa14bb14abded7526b9172c33eb4442647b1da811928c1635 — https://www.soa.org/globalassets/assets/files/pubs/apf0702_01.pdf
