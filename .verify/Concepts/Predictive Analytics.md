---
target: Concepts/Predictive Analytics.md
created: 2026-10-10
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-10T21:00Z/dv02
- date: 2026-10-10
- status_set: verified
- confidence: medium
- checks_run: workflow vs the PCPA outline's tasks; ASOP 23 and 56 as PCPA readings; GLM form, Tweedie, frequency x severity vs Goldburd; out-of-sample judgment vs Goldburd §4.3; example 0.06 x 7,500 = 450; links resolve
- sources_checked: CAS Exam PCPA Content Outline 2025 (v.8), PDF pp.1-5, sha256:e22ce369f08e1feec88b1ed8a9273c67fd585b1c62193ea3105fe1fe8077189f — https://www.casact.org/sites/default/files/2024-05/Exam_PCPA_2025_F_Content_Outlines.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §2 GLM form, Tweedie and frequency/severity PDF pp.5-6, 32-35, 53-54; §4.3 PDF pp.48-52, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021, CAS-hosted copy), §2.1.4 supervised vs unsupervised PDF p.37, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; ASB, ASOP No. 23 Data Quality (Doc. 185, Dec 2016), §3.3 Review of Data, sha256:784c57a1379b189b234452dc7fe18d391ae86e7f5fb8815d14d35400eb3e7bdf — http://www.actuarialstandardsboard.org/wp-content/uploads/2017/01/asop023_185.pdf; ASB, ASOP No. 56 Modeling (Doc. 195, Dec 2019), §2.4 Hold-out Data, §2.12 Overfitting, §3.1, §3.6, sha256:f3e159300fde3ff3f9db4198eb6b0a660f182875b2cc47a2da92c2567b7bd799 — http://www.actuarialstandardsboard.org/wp-content/uploads/2020/01/asop056_195.pdf
- note: Medium: the page is a short general overview written for PCPA; DISC-DA links it for 10.2/10.3 'data modeling', and it says nothing about regulation or ethics itself (those are on the pages 10.2/10.3 also link).

## [C-002] Comment
- entry_type: comment
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- note: The new group insurance section was checked and is right. The factors in the CIA model read in its report; 5.0% agrees. Read against: CIA, predictive analytic models for group disability terminations, May 2019 (219060e); SOA GH 301 curated solutions, cost per member re-weighted to a fixed membership. The page was already stale before that section was added, so the rest still needs its own check.
