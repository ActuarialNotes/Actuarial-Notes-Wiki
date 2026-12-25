---
target: Concepts/Credit Spread.md
created: 2026-12-25
---

## [F-001] The name intersection method isn't in the linked paper
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- severity: nit
- status: open
- locus: Spreads for an issuer that does not trade, first point
- claim: The intersection method, also called curve mapping.
- evidence: Brummelhuis and Luo describe the method as credit curve mapping and never call it the intersection method.
- source_rank: 3
- proposed_action: Lead with curve mapping, or cite a document that uses the other name.
- applied: false
- fingerprint: d0ff7c266f55

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Definitions and formulas were compared with the sources listed. Every worked example was recalculated in code and agrees.
- sources_checked: CFA Digest (August 2007), summary of Ben Dor et al., DTS (Duration Times Spread), pp.20-22, sha256:f7fe71279c5024d2f00d65df2312234c9058463570abd88e3778adf4b77bfb68 — https://rpc.cfainstitute.org/-/media/documents/article/cfa-digest/2007/dig-v37-n3-4779-pdf.pdf; Boyarchenko et al., Trends in Credit Market Arbitrage, New York Fed Staff Report 784 (2016), trade mechanics of the CDS-bond basis, sha256:80b2f32560adaa49225b0814f9299f9a8527216dca23a924a562459b3704614b — https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr784.pdf; Brummelhuis and Luo, CDS Rate Construction Methods by Machine Learning Techniques, p.3, sha256:d4c01a49b2de852ed034c54a460a420a67444b1c73ba0b73d2a0561c28dc3b70 — https://arxiv.org/pdf/1705.06899

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The unsupported name is gone and the bullet leads with curve mapping.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: changed bullet
- sources_checked: CFA Digest (August 2007), summary of Ben Dor et al., DTS (Duration Times Spread), pp.20-22, sha256:f7fe71279c5024d2f00d65df2312234c9058463570abd88e3778adf4b77bfb68 — https://rpc.cfainstitute.org/-/media/documents/article/cfa-digest/2007/dig-v37-n3-4779-pdf.pdf; Boyarchenko et al., Trends in Credit Market Arbitrage, New York Fed Staff Report 784 (2016), trade mechanics of the CDS-bond basis, sha256:80b2f32560adaa49225b0814f9299f9a8527216dca23a924a562459b3704614b — https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr784.pdf; Brummelhuis and Luo, CDS Rate Construction Methods by Machine Learning Techniques, p.3, sha256:d4c01a49b2de852ed034c54a460a420a67444b1c73ba0b73d2a0561c28dc3b70 — https://arxiv.org/pdf/1705.06899
