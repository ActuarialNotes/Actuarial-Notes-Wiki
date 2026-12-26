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

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Fixed in the current text: outside sources are named, or the wording is corrected. Sources opened.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Read whole after the correction, new sources opened. 1.0% excess recomputed.
- sources_checked: Reserve Bank of Australia, Research Discussion Paper 2000-01, section 3, sha256:23157d39441ec5a25ac820231d1aa2773fc9b3ddce316a77d335390f2967c366 — https://www.rba.gov.au/publications/rdp/2000/2000-01/predictions-of-the-efficient-market-hypothesis.html; Franzoni, Efficient Markets Hypothesis slides (USI, 2026), sha256:8dee259eedc8af298c8ca75261033d10be5b02a36604f3b11b5c4b8f0cd6c628 — https://people.lu.usi.ch/franzonf/EMH%202026.pdf
