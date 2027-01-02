---
target: Concepts/Bühlmann Credibility.md
created: 2026-10-18
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:09Z/2f99
- date: 2026-10-18
- status_set: verified
- confidence: medium
- checks_run: estimate Z X̄ + (1−Z) mu, Z = n/(n+k), k = EPV/VHM against LDA eqs. (9.7)–(9.8); EPV/VHM definitions against LDA §9.3.1; best-linear (least squares) property and the 'greatest accuracy' alias against LDA §9.3 closing paragraphs; limiting behaviour (Z → 1 as n → ∞; larger VHM raises Z, larger EPV lowers it) against LDA §9.3.1; example recomputed (k = 4, Z = 3/7, estimate 310/7 = 44.29)
- sources_checked: Frees et al., Loss Data Analytics (open text), Ch. 9 Experience Rating Using Credibility Theory, Ch. 9 §§9.2–9.6, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html; Tse, Nonlife Actuarial Models (Cambridge 2009), publisher preview, Contents pp. ix–x (PDF pp.11–12), sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf; CAS Exam MAS-II Content Outline 2026, p.2 Domain A; p.4 Tse Chs 6.1–6.3, 7.1–7.4, 8.1–8.2, 9.1–9.2, sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: Checked against LDA Ch. 9 §9.3 (Tse §§7.1–7.3 counterpart); no findings. Confidence capped at medium (decision D7): the assigned reading, Tse Chs 6–9, is commercial and its free Cambridge preview carries only the front matter and Ch. 1 (its contents pages fix the section titles); the page was checked against Loss Data Analytics, an open text covering the same ground. Mahler & Dean (Foundations ch. 8) could not be found as a free CAS-hosted copy (casact.org's Foundations 4th-ed. page links no chapter PDF; the old soa.org C-21-01 link is 404).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:25Z/bef6
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Premium, Z = n/(n + k), k = EPV/VHM, the effect of each on Z, and Z approaching but never reaching 1, against Loss Data Analytics §9.3.1 and Werner & Modlin pp.220-221; the best linear approximation and the name greatest accuracy credibility against §9.3; exact credibility against §9.5.3. Recomputed k = 4, Z = 3/7, 44.29; and μ = v = 0.18, a = 0.0096, k = 18.75, Z = 0.0964, 0.211.
- sources_checked: Frees et al., Loss Data Analytics (open text), Ch. 9 Experience Rating Using Credibility Theory, §§9.3–9.3.1, 9.5.3, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.12 pp.220-223 (PDF pp.232-235), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Tse, Nonlife Actuarial Models (Cambridge 2009), publisher preview, Contents pp. ix–x (PDF pp.11–12), sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf; CAS Exam MAS-II Content Outline (Spring 2026, v06), p.2 Domain A, p.4 Tse, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: No findings. The examples are the page's own. Werner & Modlin call the same quantities N, K, EVPV and the prior mean. Tse is assigned but commercial: only its contents pages were read.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: The label Credibility Premium added to the formula, against Loss Data Analytics §9.3.1 and the least squares formula in Werner & Modlin pp.220-221 (PDF pp.232-233). Loss Data Analytics calls it the credibility-weighted estimate.
- sources_checked: Frees et al., Loss Data Analytics (open text), Ch. 9 Experience Rating Using Credibility Theory, §§9.3–9.3.1, 9.5.3, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.12 pp.220-223 (PDF pp.232-235), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Tse, Nonlife Actuarial Models (Cambridge 2009), publisher preview, Contents pp. ix–x (PDF pp.11–12), sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf; CAS Exam MAS-II Content Outline (Spring 2026, v06), p.2 Domain A, p.4 Tse, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: Claims that did not change rest on the check of run 2027-01-02T03:25Z/bef6. Tse and the MAS-II outline were not reopened.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Every box, including the new k = v/a = EPV/VHM (Tse eq. 7.11), Z = n/(n + k) (7.35), and the premium ZX̄ + (1 - Z)μ (7.34, called the Bühlmann premium on p.33). What n counts for frequency, severity and aggregate loss (p.33). Greatest accuracy name (p.28), best linear estimate (pp.31-32), Z approaching but never reaching 1 (Loss Data Analytics §9.3.1). Recomputed 44.29, and 0.18, 0.0096, 18.75, 0.0964, 0.211.
- sources_checked: Tse, Nonlife Actuarial Models, the author's own lecture slides for Chapter 7, §§7.1-7.3, eqs. 7.3-7.35, pp.3-35, sha256:96925bcd1a6a8566e3e151f3d115b6f7dd3058d5e11a31c1607b34da53ed5b4c — http://www.mysmu.edu/faculty/yktse/NAM/NAM_S7.pdf; Tse, Nonlife Actuarial Models, the author's own lecture slides for Chapter 8, §8.3, pp.31-45, 48-49, sha256:8407bac9845c8175ce2e2dc0f807c31791a98c7649eaf61e31cddad04cfc38c0 — http://www.mysmu.edu/faculty/yktse/NAM/NAM_S8.pdf; Frees et al., Loss Data Analytics (open text), §§9.3, 9.3.1, 9.5.3, eqs. 9.7-9.8, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html; Werner & Modlin, Basic Ratemaking, 5th ed. (CAS, 2016), Ch.12 pp.220-221 (PDF pp.232-233), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; CAS Exam MAS-II Content Outline (v06 2026_1_13), pp.2-4: Domain A tasks; Tse Chapters 6.1-6.3, 7.1-7.4, 8.1-8.2, 9.1-9.2, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: No issues. Tse's own slides for the book follow its section and equation numbers, so the assigned sections were checked in the author's words. The book itself was not opened.
