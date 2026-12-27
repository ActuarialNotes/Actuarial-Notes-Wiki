---
target: questions/exam-f1fie/f1fie-an-009.md
created: 2026-12-25
---

## [F-001] The source line names no document
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- severity: minor
- status: open
- locus: source line
- claim: Worked from the definition of relative purchasing power parity.
- evidence: Cashin and McDermott (IMF Staff Papers, 2003, note 2 and section II) state it: the exchange rate moves in proportion to the ratio of the two countries' price levels. The answer follows from that.
- source_rank: 1
- proposed_action: Cite the paper: https://imf.org/external/pubs/ft/staffp/2003/03/pdf/cashin.pdf
- applied: false
- fingerprint: 96be5b778bf6

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved from the question before reading the key. Every figure, including those in the working, was recalculated in code and agrees. The sources listed were opened.
- sources_checked: IMF Staff Papers - Volume 50, Number 3, 2003 - An Unbiased Appraisal of Purchasing Power Parity by Paul Cashin and C. John McDermott (December 2003), abstract, p.321, note 2, p.322, and section II, sha256:45fa5a349bf0171a211b6d93516f395da709e0465ba757af820bc24f484145c6 — https://imf.org/external/pubs/ft/staffp/2003/03/pdf/cashin.pdf

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Note 2 of the paper supports relative purchasing power parity. The copy is the IMF's own.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: new source opened
- sources_checked: IMF Staff Papers - Volume 50, Number 3, 2003 - An Unbiased Appraisal of Purchasing Power Parity by Paul Cashin and C. John McDermott (December 2003), abstract, p.321, note 2, p.322, and section II, sha256:45fa5a349bf0171a211b6d93516f395da709e0465ba757af820bc24f484145c6 — https://imf.org/external/pubs/ft/staffp/2003/03/pdf/cashin.pdf
