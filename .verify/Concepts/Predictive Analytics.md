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

## [F-001] Two group insurance uses have no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:25Z/bef6
- date: 2027-01-02
- severity: minor
- status: open
- locus: Predictive analytics in group insurance, drug claims and trend bullets
- claim: Models flag unusual billing by a provider and find members likely to move to a high-cost drug; a model by month, drug class, province and age separates growth from a changing membership from growth in price and use.
- evidence: A Milliman article (Group insurance, 29 January 2018) supports the disability claims and renewals bullets, and the CIA's May 2019 report the reserves bullet. None of the page's sources, and neither of these, states the two uses above. They are plausible and contradicted by nothing read.
- source_rank: 3
- proposed_action: Cite a group health reading for both uses, or delete the two bullets and keep the trend example as an illustration.
- applied: false
- fingerprint: 714804e1373d

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:25Z/bef6
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: GLM equation, log link, frequency and severity against Tweedie, and training fit always improving while test fit does not, against Goldburd et al.; supervised and unsupervised learning against James et al.; workflow steps against the PCPA outline's project tasks; hold-out data and overfitting against ASOP 56; disability claims and renewals bullets against Milliman; the reserves bullet against the CIA report. Recomputed 0.06 × 7,500 = 450 and 1.08/1.029 − 1 = 5.0%.
- sources_checked: CAS Exam PCPA Content Outline (v.9, October 2026), PDF pp.1-6, sha256:74031a4c9fd2246d07fe8eb605bcd849fe544b38e6050bca0c3d01594744e5c6 — https://www.casact.org/sites/default/files/2024-05/Exam_PCPA_2025_F_Content_Outlines.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §2.1 (PDF pp.12-15); §2.7.3 pp.22-25 (PDF pp.32-35); §4.3 pp.38-40 (PDF pp.48-50); §5.1.1 pp.43-44 (PDF pp.53-54), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021, CAS-hosted copy), §2.1.4 (PDF p.37), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; ASB, ASOP No. 23 Data Quality (Doc. 185, Dec 2016), §3.3, sha256:784c57a1379b189b234452dc7fe18d391ae86e7f5fb8815d14d35400eb3e7bdf — http://www.actuarialstandardsboard.org/wp-content/uploads/2017/01/asop023_185.pdf; ASB, ASOP No. 56 Modeling (Doc. 195, Dec 2019), §§1.2-2.4, 2.12, sha256:f3e159300fde3ff3f9db4198eb6b0a660f182875b2cc47a2da92c2567b7bd799 — http://www.actuarialstandardsboard.org/wp-content/uploads/2020/01/asop056_195.pdf; CIA, Predictive Analytic Models for Canadian Group Disability Termination Experience (Document 219060, May 2019), pp.4-9, sha256:f8463b029a5b910b200f196746fd57a1834303d015966c2e0750b5c3d075089d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35541&fid=15489; Milliman, Group insurance article (29 January 2018), sha256:e3b41f3fd3521dfbacfc32e7dd27d18ffad9f6d73e181f28ad4176fc9faffc54 — https://www.milliman.com/en/insight/group-insurance-project-insight
- note: One minor issue is open, on two group insurance uses without a source. The remaining remarks on data, privacy and how models compare with tables are the page's own. The PCPA outline at the cited address is now version 9.
