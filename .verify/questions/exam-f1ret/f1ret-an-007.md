---
target: questions/exam-f1ret/f1ret-an-007.md
created: 2026-12-24
---

## [F-001] The test for losing major authority is left out
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-24
- severity: minor
- status: open
- locus: part c and Source line
- claim: The major authority is the regulator for the jurisdiction with the most active members
- evidence: Section 3 gives that rule for choosing the first major authority. Section 5 has its own test for a change: the major authority loses the role when it has had fewer active members than another jurisdiction for three fiscal year ends in a row, when it has less than 75% of another jurisdiction's number, or when it has none. The change takes effect on the date section 5 sets. The outcome the answer describes, Ontario taking over once British Columbia has no active members, is right.
- source_rank: 1
- proposed_action: State section 5's test in part c, and add sections 5 and 16 to the Source line (section 16 has the pro rata rule used in part a).
- applied: false
- fingerprint: 7690887ee613

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Solved from the stem before the answer was read. The allocation recomputed level by level; part c read against the Agreement, see the finding.
- sources_checked: 2020 Agreement Respecting Multi-Jurisdictional Pension Plans (Ontario Gazette, vol. 153, issue 24), ss. 3, 5, 8, 10, 11, 13 and 16, sha256:4396347be889ed09c5f392581ac7243f8c7bec565961159d6d5239b1b92c8daf — https://www.ontario.ca/document/ontario-gazette-volume-153-issue-24-june-13-2020/government-notices-aeu-other

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- run_id: 2026-12-25T00:30Z/chk3
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Part c gives section 5's three tests as the Agreement states them, and sections 5 and 16 are in the Source line.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-25T00:30Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Part c and the Source line only. Section 5(1): third consecutive fiscal year with fewer, less than 75%, or none. Funding transition read in the transitional rules: the old funding legislation applies until a new valuation report is due. Pro rata rule read in section 16. The answer leaves out the date on which the status is lost, which the question does not ask for. Part a and the ratios in part b recomputed.
- sources_checked: 2020 Agreement Respecting Multi-Jurisdictional Pension Plans (Ontario Gazette, vol. 153, issue 24), ss. 3, 5, 8, 10, 11, 13 and 16, sha256:4396347be889ed09c5f392581ac7243f8c7bec565961159d6d5239b1b92c8daf — https://www.ontario.ca/document/ontario-gazette-volume-153-issue-24-june-13-2020/government-notices-aeu-other
