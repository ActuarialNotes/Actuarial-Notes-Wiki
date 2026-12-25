---
target: questions/exam-acia-capstone/capstone-an-314.md
created: 2026-12-25
---

## [F-001] The joint hypothesis problem and data mining have no source
- entry_type: finding
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- severity: nit
- status: open
- locus: the Source line
- claim: The one source named is RBA Research Discussion Paper 2000-01.
- evidence: The RBA paper covers data-snooping and trading costs but not the joint hypothesis by name. Franzoni's slides have a page "Joint-Hypothesis Problem" and cover data mining and tests out of sample.
- proposed_action: Add to the Source line: Franzoni, Efficient Markets Hypothesis lecture slides (USI, 2026), https://people.lu.usi.ch/franzonf/EMH%202026.pdf.
- applied: false
- fingerprint: 0ba48fe1c9a8

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved before reading the key. Recomputed every figure, the wrong options included, in code. Read the published sources named.
- sources_checked: https://www.rba.gov.au/publications/rdp/2000/2000-01/predictions-of-the-efficient-market-hypothesis.html; Franzoni, Efficient Markets Hypothesis lecture slides (USI, 2026), https://people.lu.usi.ch/franzonf/EMH%202026.pdf
