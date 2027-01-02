---
target: Concepts/Expected Value of Process Variance.md
created: 2026-10-18
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:09Z/2f99
- date: 2026-10-18
- status_set: verified
- confidence: medium
- checks_run: definition EPV = E[Var(X|theta)] against LDA §9.3.1; role in K = EPV/VHM and direction of effect on Z against LDA eq. (9.8); total-variance split against LDA Example 9.3.4 (Var(X̄) = VHM + EPV/n, n = 1); empirical estimator against LDA eq. (9.11); example recomputed (v = 0.25, a = 0.0225, k = 11.1; Z = 0.5 at n = k)
- sources_checked: Frees et al., Loss Data Analytics (open text), Ch. 9 Experience Rating Using Credibility Theory, Ch. 9 §§9.2–9.6, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html; Tse, Nonlife Actuarial Models (Cambridge 2009), publisher preview, Contents pp. ix–x (PDF pp.11–12), sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf; CAS Exam MAS-II Content Outline 2026, p.2 Domain A; p.4 Tse Chs 6.1–6.3, 7.1–7.4, 8.1–8.2, 9.1–9.2, sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: Checked against LDA Ch. 9 §§9.3.1, 9.6.2 (Tse §7.2 counterpart); no findings. Confidence capped at medium (decision D7): the assigned reading, Tse Chs 6–9, is commercial and its free Cambridge preview carries only the front matter and Ch. 1 (its contents pages fix the section titles); the page was checked against Loss Data Analytics, an open text covering the same ground. Mahler & Dean (Foundations ch. 8) could not be found as a free CAS-hosted copy (casact.org's Foundations 4th-ed. page links no chapter PDF; the old soa.org C-21-01 link is 404).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: EPV (Tse 7.8, 7.15; Loss Data Analytics §9.3.1), total variance EPV + VHM (Tse 7.6, 7.10), k and Z, process variance of a compound Poisson loss (Tse p.19, Example 7.5). Recomputed 0.25, 0.0225, 0.2725, 0.335, 370,000, 740,000.
- sources_checked: Tse, Nonlife Actuarial Models, the author's own lecture slides for Chapter 7, §§7.2-7.3, eqs. 7.3-7.17, Example 7.5, pp.8-31, sha256:96925bcd1a6a8566e3e151f3d115b6f7dd3058d5e11a31c1607b34da53ed5b4c — http://www.mysmu.edu/faculty/yktse/NAM/NAM_S7.pdf; Tse, Nonlife Actuarial Models, the author's own lecture slides for Chapter 9, §9.2, eq. 9.16, p.10, sha256:40eebe6032ec3d5f4d4c77655f66bec52ee819ef3b80d3e382abe4db101985a4 — http://www.mysmu.edu/faculty/yktse/NAM/NAM_S9.pdf; Frees et al., Loss Data Analytics (open text), §9.2.2, §9.3.1, Examples 9.3.4-9.3.5, eq. 9.11, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html; CAS Exam MAS-II Content Outline (v06 2026_1_13), pp.2-4: Domain A tasks; Tse Chapters 6.1-6.3, 7.1-7.4, 8.1-8.2, 9.1-9.2, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: No open issues. Corrected this run: the aggregate loss heading now says Poisson claim counts, which its formula needs. Tse's own slides for the book follow its section and equation numbers, so the assigned sections were checked in the author's words. The book itself was not opened.
