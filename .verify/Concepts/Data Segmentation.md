---
target: Concepts/Data Segmentation.md
created: 2026-10-10
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-10T21:00Z/dv02
- date: 2026-10-10
- status_set: verified
- confidence: high
- checks_run: criteria vs W&M; reserving segmentation and Longley-Cook quote vs Friedland; cluster bullet vs ISLR; both examples recomputed (Z = 0.912/0.608, 154.62/298.26, 190.53; 15 claims Z = 0.118, 480 claims Z = 0.666); links resolve
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), Ch.10 statistical and operational criteria PDF pp.167-168; full credibility 1,082 and square-root rule PDF p.230, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS 2010), ch.3 homogeneity and credibility, Longley-Cook cake, changing mix PDF pp.35-36, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021, CAS-hosted copy), §12.4.3 PDF p.537 (clusters always found), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Square-root rule and 1,082 claims, the conditions for combining segments, low-exposure levels and consistency across years, clusters always being found, and NCCI hazard groups as collections of classes formed by cluster analysis. Recomputed 150, 360, 202.50, 0.912, 0.608, 154.62, 298.26, 1.93, 0.118 and 0.666.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.9 pp.155-156 (PDF pp.167-168); Ch.10 pp.176-180 (PDF pp.188-192); Ch.12 pp.218-219 (PDF pp.230-231), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.3 pp.29-30 (PDF pp.35-36), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021, CAS-hosted copy), §12.4.3 (PDF p.537), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Robertson, NCCI's 2007 Hazard Group Mapping (Variance 3:2, 2009), p.194 (PDF p.1), sha256:458f17d0e4279114ba2c895fd4c7a5bf58de1ebf82fbd27d60ef08af120e3d4b — https://www.casact.org/sites/default/files/2021-07/NCCI-2007-Hazard-Robertson.pdf; CAS Exam 5 Fall 2017 — exam and examiner's report, Q17, report pp.78-79, sha256:a466d57e804db6515ea24dbb2a734644514019184eebfb2aec9c428db8efd110 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_f17-5.pdf
- note: The cost of separate analyses and investors' interest in swings in the estimates are in the Fall 2017 Q17 sample answers. Rating agencies and regulators in the same sentence are the page's own addition.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: The split classification paragraph against Werner & Modlin pp.155-156 (homogeneity, credibility, combining similar levels) and p.180 (consistency across individual years). Homogeneity against credibility, and the cost of separate analyses, against Friedland pp.29-30. No wording changed. Read the edit and the whole page. Claims the edit did not touch rest on the earlier check (2027-01-02T03:00Z/6066) and were not checked again.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.9 pp.155-156 (PDF pp.167-168); Ch.10 pp.176-180 (PDF pp.188-192); Ch.12 pp.218-219 (PDF pp.230-231), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.3 pp.29-30 (PDF pp.35-36), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021, CAS-hosted copy), §12.4.3 (PDF p.537), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Robertson, NCCI's 2007 Hazard Group Mapping (Variance 3:2, 2009), p.194 (PDF p.1), sha256:458f17d0e4279114ba2c895fd4c7a5bf58de1ebf82fbd27d60ef08af120e3d4b — https://www.casact.org/sites/default/files/2021-07/NCCI-2007-Hazard-Robertson.pdf; CAS Exam 5 Fall 2017 — exam and examiner's report, Q17, report pp.78-79, sha256:a466d57e804db6515ea24dbb2a734644514019184eebfb2aec9c428db8efd110 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_f17-5.pdf
- note: The cluster analysis split changed no words, and James et al. and Robertson were not reopened. Nor were Werner & Modlin pp.218-219 and the 2017 exam report. Checked after an edit that split paragraphs or moved a condition into a formula.
