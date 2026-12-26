---
target: questions/exam-f1fie/f1fie-an-019.md
created: 2026-12-25
---

## [F-001] The New York Fed report has the wrong title
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- severity: minor
- status: open
- locus: source line
- claim: Trends in Credit Basis Spreads.
- evidence: The title page of Staff Report 784 (July 2016) reads Trends in Credit Market Arbitrage. The link opens that report.
- source_rank: 1
- proposed_action: Change the title to Trends in Credit Market Arbitrage.
- applied: false
- fingerprint: a06681835559

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved from the question before reading the key. Every figure, including those in the working, was recalculated in code and agrees. The sources listed were opened.
- sources_checked: CFA Digest (August 2007), summary of Ben Dor et al., DTS (Duration Times Spread), pp.20-22, sha256:f7fe71279c5024d2f00d65df2312234c9058463570abd88e3778adf4b77bfb68 — https://rpc.cfainstitute.org/-/media/documents/article/cfa-digest/2007/dig-v37-n3-4779-pdf.pdf; Boyarchenko et al., Trends in Credit Market Arbitrage, New York Fed Staff Report 784 (2016), abstract and trade mechanics, sha256:80b2f32560adaa49225b0814f9299f9a8527216dca23a924a562459b3704614b — https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr784.pdf

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The title page of Staff Report 784 reads Trends in Credit Market Arbitrage, as the question now does.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: title checked on the report
- sources_checked: CFA Digest (August 2007), summary of Ben Dor et al., DTS (Duration Times Spread), pp.20-22, sha256:f7fe71279c5024d2f00d65df2312234c9058463570abd88e3778adf4b77bfb68 — https://rpc.cfainstitute.org/-/media/documents/article/cfa-digest/2007/dig-v37-n3-4779-pdf.pdf; Boyarchenko et al., Trends in Credit Market Arbitrage, New York Fed Staff Report 784 (2016), abstract and trade mechanics, sha256:80b2f32560adaa49225b0814f9299f9a8527216dca23a924a562459b3704614b — https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr784.pdf
