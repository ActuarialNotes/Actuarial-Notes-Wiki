---
target: questions/exam-atpa/atpa-an-052.md
created: 2026-12-23
---

## [F-001] The explanation calls option D correct, but the stem doesn't support it
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T00:44Z/fc9f
- date: 2026-12-23
- severity: nit
- status: open
- locus: explanation, option D
- claim: Option D is correct but written for a modeler.
- evidence: Option D says the at-fault indicator significantly reduces the model's deviance. The stem gives only the coefficient, 0.405, with no deviance, standard error or test, so nothing shows that this is true. The CAS monograph, section 6.2.1 (PDF pp.74-76), tests a drop in deviance with an F statistic that needs those figures. The key is unaffected: D is the wrong sentence for this reader either way.
- source_rank: 2
- proposed_action: Say that D is written for a modeler, without calling it correct, or give the deviance result in the stem.
- applied: false
- fingerprint: 5bbd00d113d7

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T00:44Z/fc9f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: solved from the stem before reading the key, answers agree; every option judged; exp(0.405) = 1.4993
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §2.1.2-2.1.3 PDF pp.14-16 (log link gives multiplicative factors); §9.1 PDF p.99 (a coefficient need not be a causal effect), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; ASB, ASOP No. 41 Actuarial Communications (Dec 2010), §3.1.2 clarity, PDF p.9, sha256:7b3cb1144736290c1a53075f869c8b6514af8c5c24008798e1449a6d9dce1999 — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop041_120.pdf
- note: One nit is open on the wording about option D.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T00:45Z/d812
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The explanation no longer calls option D correct. It now says D claims a drop in deviance that the results given don't show, which matches the stem: it gives only the coefficient.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T00:45Z/d812
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: reworded option D explanation read against the stem; key and the other options unchanged; exp(0.405) = 1.4993
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §2.1.2-2.1.3 PDF pp.14-16 (log link gives multiplicative factors); §9.1 PDF p.99 (a coefficient need not be a causal effect), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; ASB, ASOP No. 41 Actuarial Communications (Dec 2010), §3.1.2 clarity, PDF p.9, sha256:7b3cb1144736290c1a53075f869c8b6514af8c5c24008798e1449a6d9dce1999 — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop041_120.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §6.2.1 PDF pp.74-76 (testing a drop in deviance needs the deviances and the dispersion), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
- note: No open findings.
