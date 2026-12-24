---
target: questions/exam-f2ila/f2ila-an-035.md
created: 2026-12-24
---

## [F-001] A securitization vehicle is an unregistered reinsurer, so transaction 3 gives Eligible Deposits, not a lower buffer
- entry_type: finding
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T04:14Z/9864
- date: 2026-12-24
- severity: major
- status: open
- locus: stem, last paragraph; Parts a and c
- claim: Transaction 3 would lower the Base Solvency Buffer by $36 million if OSFI's conditions for risk transfer are met; the ratio is 720/564.
- evidence: LICAT 2025 section 10.1.2: 'Special purpose vehicles formed for the purpose of securitizing insurance risks are considered to be unregistered reinsurers.' Section 10.4.1 gives a reduction in the Base Solvency Buffer for registered reinsurance and an Eligible Deposit for unregistered reinsurance. Section 6.8.1 limits the deposit to min((AC+SA)/SB2, 1.5) x (SB0 - SB1 - RL). If none of the 720 is already Eligible Deposits, that is 720/564 x 36 = 45.96, and (720 + 45.96)/600 = 127.7%, so the final ratio survives only if the collateral is at least that large; the mechanism taught, and the 7.5% cost per dollar of buffer saved in part c, do not.
- source_rank: 1
- proposed_action: State in the stem that the vehicle counts as an unregistered reinsurer and that its collateral supports $46 million of Eligible Deposits; compute (720 + 46)/600 = 127.7%; restate the cost in part c as 2.7/46 = 5.9% of the capital credit, and say that a registered reinsurer would lower the buffer instead. Cite 10.1.2 and 6.8.1.
- applied: false
- fingerprint: 2e1219e1682d

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T04:14Z/9864
- date: 2026-12-24
- status_set: in_review
- checks_run: Independent check by an agent that did not write the item. Solved from the stem before the answer was read; every figure recomputed. Part b holds: a loan adds equal assets and liabilities, LICAT 2.1.1 already adds the contractual service margin to Tier 1, and 10.4.1 gives no credit where payments follow an external indicator. Part a's premise and part c's cost measure conflict with 10.1.2 (see the finding).
- sources_checked: OSFI, Life Insurance Capital Adequacy Test (2025), chapter 2, section 2.1.1 (contractual service margins added to Tier 1), sha256:df03bcf3ac581595dce86499ca26d62ebb68b9527aeeae915d1eedff72658c41 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-2-available-capital; OSFI, Life Insurance Capital Adequacy Test (2025), chapter 10, sections 10.1.2 and 10.4.1, sha256:2143e2546c875a408aaa86302d7ee4f62ada71fb99ddf5a4f1c2ad2c7325e9a6 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-10-credit-reinsurance

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T04:18Z/c623
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: Fixed by the author: the stem now treats the vehicle as an unregistered reinsurer, part a computes Eligible Deposits of 45.96, and part c gives 2.7/46 = 5.9%.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T04:18Z/c623
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Re-check by an agent that did not write it. Solved again from the new stem: 720/564 x 36 = 45.96, under the 50 of security, and 765.96/600 = 127.7%; 30 more capital at 9% = 2.7. The limit agrees with 6.8.1, with SB_net standing for both SB1 and SB2, which are equal when this is the only unregistered reinsurance; 6.8.5 applies 6.8.1 to stop-loss cover from an unregistered reinsurer. Part b unchanged in substance.
- sources_checked: OSFI, Life Insurance Capital Adequacy Test (2025), chapter 2, section 2.1.1 (contractual service margins added to Tier 1), sha256:df03bcf3ac581595dce86499ca26d62ebb68b9527aeeae915d1eedff72658c41 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-2-available-capital; OSFI, Life Insurance Capital Adequacy Test (2025), chapter 6, sections 1.1.5, 6.8.1 and 6.8.5, sha256:e41dfd08dce971d8cb540756a5e2099672f2dd601d7cf7dd8a37c3fbcf3ad528 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk; OSFI, Life Insurance Capital Adequacy Test (2025), chapter 10, sections 10.1.2 and 10.4.1, sha256:2143e2546c875a408aaa86302d7ee4f62ada71fb99ddf5a4f1c2ad2c7325e9a6 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-10-credit-reinsurance
