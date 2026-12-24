---
target: Concepts/Legal Risk.md
created: 2026-12-23
---

## [F-001] Employer said to keep all risk on denied claims
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- severity: major
- status: open
- locus: Who bears it, after the table
- claim: An employer that pays an outside administrator to handle claims still keeps the final risk on a denied claim.
- evidence: U.S. Department of Labor, Understanding Your Fiduciary Responsibilities Under a Group Health Plan, p. 3: an agreement can have the provider assume liability for selected functions, and the employer is then responsible for choosing and monitoring it, not for its decisions. The SOA report (2018, p. 17) says some administrators accept claim fiduciary responsibility, and that the employer is exposed on appeals it decides. The page now says both.
- source_rank: 1
- applied: true
- fingerprint: abb335d2a73e

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page in this pass.

## [F-002] Co-fiduciary liability stated without its conditions
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- severity: minor
- status: open
- locus: Trap
- claim: A fiduciary can be personally liable for another fiduciary's breach.
- evidence: 29 U.S.C. 1105(a) limits this to taking part knowingly, enabling the breach by the fiduciary's own failure, or knowing of it and making no reasonable effort to remedy it.
- source_rank: 1
- applied: true
- fingerprint: 9a72f2197d48

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page in this pass.

## [F-003] Conduct row and definition not supported by the sources
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- severity: minor
- status: open
- locus: Definition; table, Conduct row; Reducing it
- claim: Unfair handling can bring damages beyond the benefit owed; legal risk is wider than compliance risk; clear wording reduces disputes.
- evidence: None of the page's sources says these. The NAIC Financial Analysis Handbook defines legal risk as non-conformance with laws, rules, regulations and prescribed practices, and adds litigation costs and market conduct fines, settlements and reprocessed claims. The page now follows it.
- source_rank: 2
- applied: true
- fingerprint: 3b0964c02027

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected on the page in this pass.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: Basel OPE10.1, NAIC legal risk text, OSFI E-13, ERISA 1105 and 1144, DOL fiduciary booklet, SOA report pp. 10-17; links; objective lines of GH-101, CFE-101, CP-321 and F3ILA
- sources_checked: Basel Framework OPE10 (BIS), 10.1 and footnote 1 — https://www.bis.org/committees/bcbs/basel-framework/81437/chapter.pdf (sha256 a79b63ae82d0dcce804f738a01ed0ac85457965880c9f6c59d60a9ebf537ef94); The Role of the Actuary in Self-Insurance (SOA, May 2018), pp. 10-17 — https://www.soa.org/globalassets/assets/files/communities/health/archived/2018/self-insurance-strategic-report.zip (sha256 33fca5b77038daec558bc916a045551c8552a71f2bf657624b7a14131b29881f); Guideline E-13 Regulatory Compliance Management (OSFI), sections on RCM risk, CCO, internal audit — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/regulatory-compliance-management-rcm (sha256 244e4f3b54dc0d18282763a59f34a9497f5c0db1d4e2eea37ff792e2c4dfbfd3); NAIC Financial Analysis Handbook, III.B.2 Legal Risk Assessment (clean text), definition and market conduct section — https://content.naic.org/sites/default/files/inline-files/III%20B%202%20Legal%20Risk%20RA_Clean.docx (sha256 261a83239acec6e9437d51a023c3045ef60b0951118c0a8d3cf0b11a8b22d5ae); U.S. Department of Labor, Understanding Your Fiduciary Responsibilities Under a Group Health Plan, pp. 3-6 — https://www.dol.gov/sites/dolgov/files/ebsa/about-ebsa/our-activities/resource-center/publications/understanding-your-fiduciary-responsibilities-under-a-group-health-plan.pdf (sha256 2fe19d80930609c239f6d52d82844c2b4c2d84208104b328fe1e9a7df3ee71b5); 29 U.S.C. 1105(a), co-fiduciary liability — https://www.law.cornell.edu/uscode/text/29/1105 (sha256 95c72ed2407fa1a3ff759939a42c217fd61686e9153545fcef65a83a2e11cb61); 29 U.S.C. 1144(b)(2)(B), deemer clause — https://www.law.cornell.edu/uscode/text/29/1144 (sha256 df2e6960a69f037174ac8adba0703c433069dae7cab479c3c5ac94f79c913b05); 29 CFR 2510.3-102(a)(1), participant contributions are plan assets — https://www.law.cornell.edu/cfr/text/29/2510.3-102 (sha256 9a6744bc5a8f209188ecfd6abab32752e7764726550bc9421dbc9995c34d079f); 29 CFR 2560.503-1(h), full and fair review — https://www.law.cornell.edu/cfr/text/29/2560.503-1 (sha256 ccec451ed4718d105b1ff22bbac1c3ec212c686ce42e4e06ea3524b22c5526d7)

## [F-004] Source table and enrolment data went beyond the sources
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- severity: minor
- status: open
- locus: Sources table; Who bears it, after the table
- claim: A court reads the policy as covering a denied claim; a required form, rate or benefit is missing; an employer that supplies wrong enrolment data keeps that risk.
- evidence: SOA, The Role of the Actuary in Self-Insurance, p. 15: the litigation risk is a participant suing for failure to pay legitimate claims, and an insured employer that provides enrolment data remains exposed to some plan risks. The rows and sentence now say this.
- source_rank: 2
- applied: true
- fingerprint: 0f46e845def7

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Corrected on the page in this pass.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: Second read, sentence by sentence: every statement traced to a source below, to arithmetic from one, or to an example; unsupported sentences cut or reworded. Earlier checks: Basel OPE10.1, NAIC legal risk text, OSFI E-13, ERISA 1105 and 1144, DOL fiduciary booklet, SOA report pp. 10-17; links; objective lines of GH-101, CFE-101, CP-321 and F3ILA
- sources_checked: Basel Framework OPE10 (BIS), 10.1 and footnote 1 — https://www.bis.org/committees/bcbs/basel-framework/81437/chapter.pdf (sha256 a79b63ae82d0dcce804f738a01ed0ac85457965880c9f6c59d60a9ebf537ef94); The Role of the Actuary in Self-Insurance (SOA, May 2018), pp. 10-17 — https://www.soa.org/globalassets/assets/files/communities/health/archived/2018/self-insurance-strategic-report.zip (sha256 33fca5b77038daec558bc916a045551c8552a71f2bf657624b7a14131b29881f); Guideline E-13 Regulatory Compliance Management (OSFI), sections on RCM risk, CCO, internal audit — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/regulatory-compliance-management-rcm (sha256 244e4f3b54dc0d18282763a59f34a9497f5c0db1d4e2eea37ff792e2c4dfbfd3); NAIC Financial Analysis Handbook, III.B.2 Legal Risk Assessment (clean text), definition and market conduct section — https://content.naic.org/sites/default/files/inline-files/III%20B%202%20Legal%20Risk%20RA_Clean.docx (sha256 261a83239acec6e9437d51a023c3045ef60b0951118c0a8d3cf0b11a8b22d5ae); U.S. Department of Labor, Understanding Your Fiduciary Responsibilities Under a Group Health Plan, pp. 3-6 — https://www.dol.gov/sites/dolgov/files/ebsa/about-ebsa/our-activities/resource-center/publications/understanding-your-fiduciary-responsibilities-under-a-group-health-plan.pdf (sha256 2fe19d80930609c239f6d52d82844c2b4c2d84208104b328fe1e9a7df3ee71b5); 29 U.S.C. 1105(a), co-fiduciary liability — https://www.law.cornell.edu/uscode/text/29/1105 (sha256 95c72ed2407fa1a3ff759939a42c217fd61686e9153545fcef65a83a2e11cb61); 29 U.S.C. 1144(b)(2)(B), deemer clause — https://www.law.cornell.edu/uscode/text/29/1144 (sha256 df2e6960a69f037174ac8adba0703c433069dae7cab479c3c5ac94f79c913b05); 29 CFR 2510.3-102(a)(1), participant contributions are plan assets — https://www.law.cornell.edu/cfr/text/29/2510.3-102 (sha256 9a6744bc5a8f209188ecfd6abab32752e7764726550bc9421dbc9995c34d079f); 29 CFR 2560.503-1(h), full and fair review — https://www.law.cornell.edu/cfr/text/29/2560.503-1 (sha256 ccec451ed4718d105b1ff22bbac1c3ec212c686ce42e4e06ea3524b22c5526d7)
