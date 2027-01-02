---
target: Concepts/Frequency.md
created: 2026-09-13
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-13T04:49Z/9e59
- date: 2026-09-13
- status_set: verified
- confidence: high
- checks_run: Frequency = number of claims / number of exposures diffed against Werner Ch. 1 p.7 ('Frequency is a measure of the rate at which claims occur') and Ch. 6 p.93, including Werner's own worked figure 7,500/150,000 = 0.05; pure premium = frequency x severity against Werner Ch. 6 p.94 ('this is equivalent to the product of frequency and severity', with 18,750,000/150,000 = 125 = 0.05 x 2,500 - recomputed); the exposure-base and claim-definition caveats against Werner p.93 ('the numerator of this ratio can be expressed in various ways (e.g., reported, paid, or closed claims)... a decision should be made whether to include claims that closed without payment') and Ch. 1 p.7; the consistency rule that numerator and denominator choices must match across frequency and severity against Werner p.94. Both examples recomputed before reading the answers: 1,750/25,000 = 0.070 and 0.070 x 18,000 = 1,260; 3,000/50,000 = 0.0600, 3,744/52,000 = 0.0720, 12,000,000/3,000 = 4,000, 17,160,000/3,744 = 4,583.33, +20.0% and +14.58%, and the multiplicative check 1.200 x 1.14583 = 1.375 exactly reproduces 240 -> 330. No findings.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 1 p.7 (PDF p.19), Ch. 6 pp.93-94 (PDF pp.105-106), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf

## [F-001] Early reported counts are not always too low
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: lead section, sentence on reported counts at an early age
- claim: A frequency computed on reported counts at an early age is too low, because claims are still being reported.
- evidence: Friedland Ch. 11 p.196 (PDF p.202) gives a counterexample. In Auto Collision Insurer the reported counts exclude claims closed with no payment, and the reported count factors at 6-to-12 months are below 1.00 for every accident half-year, because more claims close without payment than are newly reported. There the early count, and so the frequency, is too high. The page's sentence holds only when later reports outnumber the claims that drop out.
- source_rank: 2
- proposed_action: Say the early frequency is usually too low, or add the condition that later reports outnumber claims closed without payment.
- applied: false
- fingerprint: db00823482fd

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: high
- checks_run: All wiki-links and heading links resolve. Full pass after the rewrite; every example recomputed in Python before its stated answer was compared. Frequency = claims / earned exposures against Werner p.7 and p.93; definition as claims per unit of exposure against Friedland p.194; choice of claim count against Werner pp.93-94; pure premium as the product, and pure premium moving with both components, against Werner pp.8 and 94; separate trending of frequency and severity against Werner p.110. Poisson section: E[N/n] = λ and Var(N/n) = λ/n against Siegrist ch. 13 §4. Recomputed: 100 vehicle-years and 0.12; 0.070 and 1,260; 0.0600 to 0.0720 (+20.0%), 4,000 to 4,583 (+14.6%), 240 to 330 (+37.5%); variance 0.000012, standard deviation 0.00346. Figure (12 claims, 100 vehicle-years) matches the first example.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 1 pp.7-8 (PDF pp.19-20), Ch. 6 pp.93-94 and 110 (PDF pp.105-106, 122), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, 2010), Ch. 11 pp.194-196 (PDF pp.200-202), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Siegrist, Random, ch. 13 §4 The Poisson Distribution, 'Estimating the Rate': E(N_t/t) = r, var(N_t/t) = r/t, unbiased, sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html
- note: One minor finding is open. Werner names inflation and medical cost as drivers of loss trend but does not say outright that frequency is less sensitive to them; that sentence rests on general usage.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: The split paragraph on which claims are counted against Werner & Modlin pp.93-94. Definition against Werner & Modlin p.7 and Friedland p.194, pure premium against Werner & Modlin p.8. No wording changed. The same Werner & Modlin file was read at its current address. Read the edit and the whole page. Claims the edit did not touch rest on the earlier check (2026-12-29T11:49Z/b065) and were not checked again.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 1 pp.7-8 (PDF pp.19-20), Ch. 6 pp.93-94 and 110 (PDF pp.105-106, 122), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, 2010), Ch. 11 pp.194-196 (PDF pp.200-202), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Siegrist, Random, ch. 13 §4 The Poisson Distribution, 'Estimating the Rate': E(N_t/t) = r, var(N_t/t) = r/t, unbiased, sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html
- note: F-001 stays open. Werner & Modlin p.110, Friedland p.196 and Siegrist were not reopened. Checked after an edit that split paragraphs or moved a condition into a formula.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the variance box now says it is for n units of exposure (a mean of n Poisson counts, so variance λ/n). Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS), PDF p.19, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Siegrist, Random, poisson/Poisson, mean and variance of a Poisson count, sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html
- note: The claims that did not change stand on the earlier passes in this log.
