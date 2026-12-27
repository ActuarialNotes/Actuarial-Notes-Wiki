---
target: questions/exam-cp-341/cp341-ilalpm-2023f-q4.md
created: 2026-12-23
---

## [F-001] Every answer was filed under part e
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- severity: major
- status: open
- locus: Parts d and e, explanation
- claim: Part d showed only "ANSWER:" three times, and the answers and comments for parts (a) to (e) all stood under part e.
- evidence: CP 341 curated questions and solutions, PDF p.34-37 gives each part its own answer and comment.
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: 8e11e041df37

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Put each answer and comment under its own part.

## [F-002] Three parts wrongly left out
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- severity: major
- status: open
- locus: Line before part d
- claim: The page said parts (a), (b) and (c) are no longer on this exam.
- evidence: CP 341 curated questions and solutions, PDF p.31 prints all three, with no line through them, in both curated documents. The question is worth 8 points, not 4.
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: 4aa7a79d4d70

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Restored parts a (1.5 points), b (1.5) and c (1) and set the question to 8 points. Figures recomputed and agree.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: text comparison with the publisher's question and solution documents both ways; part points; answer placement; tables and pictures against the page; figures recomputed; objective and concept tags read against the question
- sources_checked: Exam CP 341 curated past exam questions and solutions, p.30-37, sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf
- note: Recomputed and agreed: every figure in the answers.
