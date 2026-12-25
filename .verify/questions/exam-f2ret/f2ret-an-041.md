---
target: questions/exam-f2ret/f2ret-an-041.md
created: 2026-12-25
---

## [F-001] Part c's points for each side have no source
- entry_type: finding
- author: agent:validate-chk3
- run_id: 2026-12-25T21:40Z/chk3
- date: 2026-12-25
- severity: nit
- status: open
- locus: Source line
- claim: The source line doesn't say that the two points in part c are reasoning.
- evidence: Paragraph 6(1)(f) supports the tax treatment only. The points for employees and the company are sound and the answer accepts others, but question 042 labels its reasoning and this one doesn't.
- source_rank: 5
- proposed_action: Add: "The points for each side in part c are reasoning."
- applied: false
- fingerprint: 4c92ae0b4763

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-25T21:40Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved without the key: 5,000 (66.7%) and 10,000 (40%); 5,000; all agree. The tax rule was read in paragraph 6(1)(f). The advice for each side is reasoning, judged fair as a model answer because it follows from the facts and one sound point for each side is enough.
- sources_checked: Justice Canada, Income Tax Act, paragraph 6(1)(f), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://laws-lois.justice.gc.ca/eng/acts/I-3.3/

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f2ret-b
- run_id: 2026-12-25T20:47Z/e839
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The source line now says that the points for each side in part c are reasoning.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2ret-b
- run_id: 2026-12-25T20:47Z/e839
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a second agent of the source line, with paragraph 6(1)(f) read again. The rest is unchanged since the last pass.
- sources_checked: Justice Canada, Income Tax Act, paragraph 6(1)(f), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://laws-lois.justice.gc.ca/eng/acts/I-3.3/
