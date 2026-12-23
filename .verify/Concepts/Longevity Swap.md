---
target: Concepts/Longevity Swap.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:07Z/a89f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Definition, comparison table and index swap paragraph read against the cited pages; the swap example recomputed; links followed.
- sources_checked: Joint Forum (BIS), Longevity Risk Transfer Markets, December 2013, executive summary, p. 1; sections 2.2 and 2.3, pp. 6-7; section 3.3, p. 12; section 4.2, pp. 15-16, sha256:51aaae298139ab3441389c416d631dba49d44fc3ab794b52949615a41430d87d — https://www.bis.org/publications/longevity-risk-transfer-markets-market-structure-growth-drivers-and-impediments-and-potential-risks.pdf; Blake, Cairns, Dowd and Kessler, Still Living with Mortality, Pensions Institute PI-1804, section 5.3.3, p. 14, and Table 6, p. 25 (index and customized hedges), sha256:bea5e085bff5ab3c18babd785acd5254e16191ddfee76469e3a71fc0b348c849 — https://openaccess.city.ac.uk/id/eprint/23979/1/www.pensions-institute.org_wp-content_uploads_2019_workingpapers_wp1804.pdf; Baxter (Hymans Robertson), Longevity Indices: Is the time ripe?, Mortality and Longevity Seminar 2018, slide 6 (index swaps need no tracking of members), sha256:1052f8143d809a176ff385bfdeb384b1f15e29430fe80521b829d5237a5ebe06 — https://www.actuaries.org.uk/system/files/field/document/180619%20Longevity%20indices%20-%20is%20the%20time%20right%20%28final%2C%20pdf%20version%29.pdf
- note: The Joint Forum describes payments based on the difference between actual and expected benefits, which is the page's formula less the fee. The table agrees with its executive summary.

## [F-001] The index swap sentence goes further than the sources
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:07Z/a89f
- date: 2026-12-23
- severity: minor
- status: open
- locus: Indemnity and index swaps, first paragraph
- claim: An index swap is easier to trade and discloses less about the plan's members.
- evidence: The Joint Forum, p. 12, says standardised cohorts may improve liquidity, and the Pensions Institute paper, p. 25, lists greater potential for liquidity. No source opened says index swaps disclose less. The nearest is the Hymans Robertson slide 6, which says members don't need to be tracked and less analysis of the portfolio is needed.
- source_rank: 3
- proposed_action: Say that an index swap can be easier to trade, usually costs less, and doesn't need the plan's members to be tracked.
- applied: false
- fingerprint: 99c6ccf804d5

## [F-002] The basis risk example doesn't say the improvement was unexpected
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:07Z/a89f
- date: 2026-12-23
- severity: minor
- status: open
- locus: last example
- claim: Life expectancy rises by 0.5 years in the reference population, and the swap pays for that improvement.
- evidence: By the page's own definition the fixed payments already include expected mortality, so the swap pays only for improvement beyond what was expected at the start. An expected rise of 0.5 years would bring no net payment.
- source_rank: 5
- proposed_action: Say that both increases are more than was expected when the swap was signed.
- applied: false
- fingerprint: 6a5d38a01f88

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The sentence now says only that an index swap can be easier to trade because it uses published data. The Joint Forum, p. 12, says standardised cohorts may improve liquidity. The claim about disclosure is gone.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The example now says life expectancy rises above what was expected, in both the reference population and the plan.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The two edited passages read against the Joint Forum, p. 12, and the Pensions Institute paper, p. 25; the swap example recomputed; the rest is as last checked.
- sources_checked: Joint Forum (BIS), Longevity Risk Transfer Markets, December 2013, executive summary, p. 1; sections 2.2 and 2.3, pp. 6-7; section 3.3, p. 12; section 4.2, pp. 15-16, sha256:51aaae298139ab3441389c416d631dba49d44fc3ab794b52949615a41430d87d — https://www.bis.org/publications/longevity-risk-transfer-markets-market-structure-growth-drivers-and-impediments-and-potential-risks.pdf; Blake, Cairns, Dowd and Kessler, Still Living with Mortality, Pensions Institute PI-1804, section 5.3.3, p. 14, and Table 6, p. 25 (index and customized hedges), sha256:bea5e085bff5ab3c18babd785acd5254e16191ddfee76469e3a71fc0b348c849 — https://openaccess.city.ac.uk/id/eprint/23979/1/www.pensions-institute.org_wp-content_uploads_2019_workingpapers_wp1804.pdf; Baxter (Hymans Robertson), Longevity Indices: Is the time ripe?, Mortality and Longevity Seminar 2018, slide 6 (index swaps need no tracking of members), sha256:1052f8143d809a176ff385bfdeb384b1f15e29430fe80521b829d5237a5ebe06 — https://www.actuaries.org.uk/system/files/field/document/180619%20Longevity%20indices%20-%20is%20the%20time%20right%20%28final%2C%20pdf%20version%29.pdf
- note: Both open issues are answered by the edit.
