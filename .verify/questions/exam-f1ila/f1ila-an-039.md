---
target: questions/exam-f1ila/f1ila-an-039.md
created: 2026-12-24
---

## [F-001] 'The first sentence is right' accepts a record the figures can't show
- entry_type: finding
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T04:14Z/9864
- date: 2026-12-24
- severity: minor
- status: open
- locus: Part c, sample answer, first sentence
- claim: The first sentence is right and the second isn't supported.
- evidence: The chief executive's first sentence says the result rose from 190 'to a record'. The stem gives only this year's figures and last year's 190, so 215 shows a rise of 13% but not a record.
- source_rank: 1
- proposed_action: Say that the result did rise, by 13%, and that calling it a record needs more years than the figures give.
- applied: false
- fingerprint: cf6bdb325222

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T04:14Z/9864
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Independent check by an agent that did not write the item. Solved from the stem before the answer was read; every figure recomputed. 215, 90, 150, equity 1,500, ROE 10.27%, closing CSM 1,800 and 76.2% reproduced. Part c's base of equity plus CSM (3,320 to 3,300) follows from LICAT 2.1.1, which adds contractual service margins that are liabilities to Tier 1; the answer limits it with 'before other adjustments'.
- sources_checked: IFRS 17 Insurance Contracts as adopted by Commission Regulation (EU) 2021/2036, paragraphs 44, 80, 82, 101 and 104, sha256:c3fd00c0bff726d1886fffc0404815217cba23a84d155d681cfbf9fa631ec315 — https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32021R2036; OSFI, Life Insurance Capital Adequacy Test (2025), chapter 2, section 2.1.1 (contractual service margins added to Tier 1), sha256:df03bcf3ac581595dce86499ca26d62ebb68b9527aeeae915d1eedff72658c41 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-2-available-capital

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T04:18Z/c623
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: Fixed by the author: part c now says that one earlier year can't show a record.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T04:18Z/c623
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Re-check of the changed wording in part c. The figures are unchanged since today's earlier pass.
- sources_checked: IFRS 17 Insurance Contracts as adopted by Commission Regulation (EU) 2021/2036, paragraphs 44, 80, 82, 101 and 104, sha256:c3fd00c0bff726d1886fffc0404815217cba23a84d155d681cfbf9fa631ec315 — https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32021R2036; OSFI, Life Insurance Capital Adequacy Test (2025), chapter 2, section 2.1.1 (contractual service margins added to Tier 1), sha256:df03bcf3ac581595dce86499ca26d62ebb68b9527aeeae915d1eedff72658c41 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-2-available-capital
