---
target: Concepts/Intraclass Correlation.md
created: 2026-10-18
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:03Z/765d
- date: 2026-10-18
- status_set: verified
- confidence: medium
- checks_run: concept checked claim by claim against open texts; every worked example recomputed before reading its answer; wiki-links resolved
- sources_checked: SAS/STAT 13.1 User's Guide, Chapter 63: The MIXED Procedure (SAS Institute), Notation for the Mixed Model p.5236; Mixed Models Theory pp.5315-5322 (CS vs random intercept, ML/REML log-likelihoods, mixed model equations, BLUP/EBLUP, boundary mixture of chi-squares); Table 63.17 p.5303-5304, sha256:bbde853def15e236149d167e1b35f191c5b2d002efd59792b75f5d22449a72a1 — https://support.sas.com/documentation/onlinedoc/stat/131/mixed.pdf; Killip, Mahfoud & Pearce, What Is an Intracluster Correlation Coefficient?, Ann. Fam. Med. 2(3), 2004 (open access), equations 1-2, effective sample size and design effect, sha256:515a0e983ed61c862dbd6609f458c9116598d84ce7a17a4f807e5357cbaa4f53 — https://pmc.ncbi.nlm.nih.gov/articles/PMC1466680/
- note: ICC = sb2/(sb2+s2) and its role as the CS off-diagonal correlation match SAS pp.5315 and 5369 (ICC = 3.0306/(3.0306+1.8746)); design effect 1+(m-1)rho, effective sample size and understated SEs match Killip et al. eqs. 1-2. Example recomputed: rho = 0.20, DE = 4.8, n_eff = 104.2, sqrt(4.8) = 2.19; matches. Confidence capped at medium (decision D7): the assigned reading, West, Welch & Galecki 3rd ed., is commercial and was not read; the page was checked against open texts covering the same ground and West's own author-hosted shrinkage note. Notation: the page writes the random effects b (Laird-Ware/lme4); SAS writes gamma and G for D; West's Chapter 2 notation could not be checked.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: ICC against SAS Ch.63 p.5315, Rodriguez c8 sec.2.2 (PDF p.4) and Durham notes sec.7.1; effective sample size and design effect against Killip et al. eqs.1-2 (equal clusters of size m). Recomputed 0.20, 0.5, 4.8, 104, 2.2. Final ICC box reread with its condition.
- sources_checked: SAS/STAT 13.1 User's Guide, Chapter 63: The MIXED Procedure (SAS Institute), Notation for the Mixed Model p.5236; Mixed Models Theory pp.5315-5322 (CS vs random intercept, ML/REML log-likelihoods, mixed model equations, BLUP/EBLUP, boundary mixture of chi-squares); Table 63.17 p.5303-5304, sha256:bbde853def15e236149d167e1b35f191c5b2d002efd59792b75f5d22449a72a1 — https://support.sas.com/documentation/onlinedoc/stat/131/mixed.pdf; Killip, Mahfoud & Pearce, What Is an Intracluster Correlation Coefficient?, Ann. Fam. Med. 2(3), 2004 (open access), equations 1-2, effective sample size and design effect, sha256:515a0e983ed61c862dbd6609f458c9116598d84ce7a17a4f807e5357cbaa4f53 — https://pmc.ncbi.nlm.nih.gov/articles/PMC1466680/; Rodriguez, GLM lecture notes (Princeton), Models for Longitudinal and Clustered Data, sec.2.2, PDF p.4: intraclass correlation as the correlation of two observations of a group, sha256:59a9530438fb4812feeabbb9abdc8eb89551e1f8d457cd8e18faf77601e40ce3 — https://grodri.github.io/glms/notes/c8.pdf; Maeng, Advanced Statistical Modelling III lecture notes (Durham University), Ch.7 Linear mixed models, sec.7.1: ICC; sec.7.2 eq.7.3, sha256:cfc638df42a80dcf6be60aedf2db8de32aede6a8cdfc585d525d4ba386a8fc0d — https://maths.dur.ac.uk/users/hyeyoung.maeng/ASM3/LinearMixedModels.html
- note: Found and corrected in this run: the ICC box did not say that it is for a random intercept model. West, Welch & Galecki (the assigned reading) is not free and was not read; open references carry the page. Sources kept from earlier passes cover text unchanged since then; those reopened in this pass are named in the checks.
