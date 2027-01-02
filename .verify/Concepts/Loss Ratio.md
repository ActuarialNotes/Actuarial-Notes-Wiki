---
target: Concepts/Loss Ratio.md
created: 2026-09-13
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-13T04:49Z/9e59
- date: 2026-09-13
- status_set: verified
- confidence: high
- checks_run: Loss ratio = losses (or losses and LAE) / earned premium diffed against Werner Ch. 6 p.94 ('Loss ratio is the ratio of losses (or losses and LAE) to premium... The most common loss ratio metric is reported loss ratio, or reported losses divided by earned premium'), which also supplies the page's 'state the basis' caveat ('varies depending on the types of premium and loss used, and the method of aggregation... may or may not include loss adjustment expenses or be developed to ultimate'); Werner's own example 18,750,000/32,000,000 = 58.6% recomputed. The identity loss ratio = pure premium / average premium re-derived (losses/exposures divided by premium/exposures). PLR = 1 - variable expense % - profit % checked against Werner's Appendix A walkthrough at p.327: 'Row 15 is the variable permissible loss ratio, which is calculated as 100% minus the sum of Rows 13 and 14' (variable expense provision and underwriting profit provision). Both examples recomputed before reading the answers: 715,000/1,000,000 = 71.5% against PLR 70.0%, 0.715/0.700 - 1 = +2.14%; and 58.0%, 5,800,000 x 1.32 = 7,656,000 -> 76.56%, x 1.12 = 8,574,720 -> 85.75%, on-level premium 10,000,000 x 1.10/1.05 = 10,476,190 and 8,574,700/10,476,200 = 81.85%, all as printed. The AY 2024 average rate level index of 1.05 against a current 1.10 is internally consistent with a 10% 1/1/2024 increase and uniform annual writings. No findings.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 6 p.94 (PDF p.106), Appendix A description at p.327 (PDF p.339), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Loss ratio with and without LAE, its usual earned premium denominator and the bases it can take compared with Ch.6 p.94 and Ch.1 p.9; pure premium over average premium and loss ratio x (1 + LAE ratio) with Ch.1 pp.8-9; the indicated change against the permissible loss ratio with Ch.7 p.139 and Ch.8 pp.143-145; comparing accident years at the same age, and the causes of a break, with Friedland pp.65-68. Recomputed: 68.0%; 440/680 = 64.7%; 0.625 x 1.12 = 70.0%; 71.5%, 70.0%, +2.1%; 74.5% against 70.0%.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.1 p.9 (PDF p.21); Ch.6 p.94 (PDF p.106); Ch.7 p.139 (PDF p.151); Ch.8 pp.143-145 (PDF pp.155-157); Appendix A description at p.327 (PDF p.339), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), Ch.6 pp.65-68 (PDF pp.71-74), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/database/studynotes_friedland_estimating.pdf
- note: Whole page re-read after its rewrite; nothing wrong found. The accident-year section had no source on the record and is now checked against Friedland. Medium, down from high: the examples are the page's own.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Werner & Modlin p.9: LAE is divided by losses, so the loss and LAE ratio is the loss ratio times one plus the LAE ratio. Werner & Modlin pp.143-145: the indicated change adds a fixed expense ratio F to the numerator, so the page's box holds when all expenses are variable. Recomputed: 70.0% and +2.1%. Read the edit and the whole page. Claims the edit did not touch rest on the earlier check (2027-01-02T02:21Z/1a50) and were not checked again.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.1 p.9 (PDF p.21); Ch.6 p.94 (PDF p.106); Ch.7 p.139 (PDF p.151); Ch.8 pp.143-145 (PDF pp.155-157); Appendix A description at p.327 (PDF p.339), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), Ch.6 pp.65-68 (PDF pp.71-74), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/database/studynotes_friedland_estimating.pdf
- note: Werner & Modlin pp.139 and 327 and Friedland were not reopened. Checked after an edit that split paragraphs or moved a condition into a formula.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Both formulas broken over more lines. The loss and LAE ratio against Werner & Modlin Ch.1 p.9 (PDF p.21): the loss ratio times one plus the LAE ratio. The indicated change against Ch.8 p.143 (PDF p.155): with no fixed expense ratio, the loss and LAE ratio over the permissible loss ratio, minus one. Undoing the edit reproduces the content hash recorded at the earlier check of this run exactly, so no term, symbol or word changed beyond what is named here. Everything else stands on the earlier pass of this run (2027-01-02T03:47Z/4016) and, through it, on run 2027-01-02T02:21Z/1a50; it was not checked again.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.1 p.9 (PDF p.21); Ch.6 p.94 (PDF p.106); Ch.7 p.139 (PDF p.151); Ch.8 pp.143-145 (PDF pp.155-157); Appendix A description at p.327 (PDF p.339), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), Ch.6 pp.65-68 (PDF pp.71-74), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/database/studynotes_friedland_estimating.pdf
- note: Re-check after a layout edit. Of the sources listed, only Werner & Modlin was reopened, at the pages named.
