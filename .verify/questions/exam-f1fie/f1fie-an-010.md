---
target: questions/exam-f1fie/f1fie-an-010.md
created: 2026-12-25
---

## [F-001] The claim about purchasing power parity has no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- severity: minor
- status: open
- locus: part c, first point
- claim: Exchange rates can stay well away from purchasing power parity for years.
- evidence: The claim is right. Cashin and McDermott (IMF Staff Papers, 2003) report that a gap from parity takes about three to five years to halve in earlier studies, and about five in theirs. The source line covers only the forward rate.
- source_rank: 1
- proposed_action: Add the paper to the source line: https://imf.org/external/pubs/ft/staffp/2003/03/pdf/cashin.pdf
- applied: false
- fingerprint: df9f0b09b7d9

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved from the question before reading the key. Every figure, including those in the working, was recalculated in code and agrees. The sources listed were opened.
- sources_checked: An Introduction to Financial Derivatives: Open Lecture Notes, Exercise 3.7, p.71, and Exercise 6.9, p.122, sha256:49d8cd318c822708f3ae8ffd88f506c808622ae531c86465b844915e0b1b2cca — https://arxiv.org/pdf/2611.01355; IMF Staff Papers - Volume 50, Number 3, 2003 - An Unbiased Appraisal of Purchasing Power Parity by Paul Cashin and C. John McDermott (December 2003), abstract, p.321, note 2, p.322, and section II, sha256:45fa5a349bf0171a211b6d93516f395da709e0465ba757af820bc24f484145c6 — https://imf.org/external/pubs/ft/staffp/2003/03/pdf/cashin.pdf

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The paper reports a consensus of about three to five years for a half-life. The copy is the IMF's own.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: new sentence and source opened
- sources_checked: An Introduction to Financial Derivatives: Open Lecture Notes, Exercise 3.7, p.71, and Exercise 6.9, p.122, sha256:49d8cd318c822708f3ae8ffd88f506c808622ae531c86465b844915e0b1b2cca — https://arxiv.org/pdf/2611.01355; IMF Staff Papers - Volume 50, Number 3, 2003 - An Unbiased Appraisal of Purchasing Power Parity by Paul Cashin and C. John McDermott (December 2003), abstract, p.321, note 2, p.322, and section II, sha256:45fa5a349bf0171a211b6d93516f395da709e0465ba757af820bc24f484145c6 — https://imf.org/external/pubs/ft/staffp/2003/03/pdf/cashin.pdf
