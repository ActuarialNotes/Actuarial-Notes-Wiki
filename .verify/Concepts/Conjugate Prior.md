---
target: Concepts/Conjugate Prior.md
created: 2026-10-18
---

## [F-001] Table headed 'on the syllabus' does not match the assigned section's pairs
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-18T16:09Z/2f99
- date: 2026-10-18
- severity: minor
- status: open
- locus: table heading
- claim: 'The conjugate pairs on the syllabus': Poisson–gamma, Bernoulli/binomial–beta, normal–normal, exponential–inverse gamma.
- evidence: The MAS-II outline (p.4) assigns Tse Ch. 8.1–8.2; Tse's contents (publisher preview, p. x) list §8.2 Conjugate distributions as 8.2.1 gamma–Poisson, 8.2.2 beta–geometric, 8.2.3 gamma–exponential. Beta–geometric is not in the table, and the table's normal–normal and beta–binomial pairs are not §8.2 subsections, so the heading's scope claim is not what the syllabus section lists.
- source_rank: 1
- proposed_action: Retitle the table 'Common conjugate pairs'.
- applied: true
- fingerprint: d802bf0ce777

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-18T16:09Z/2f99
- date: 2026-10-18
- resolves: F-001
- status: resolved
- note: Heading restated to 'Common conjugate pairs:'; the scope claim is removed.

## [F-002] Beta–geometric pair (Tse §8.2.2) not covered
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-18T16:09Z/2f99
- date: 2026-10-18
- severity: minor
- status: open
- locus: conjugate-pairs table
- claim: The page's table omits the beta–geometric conjugate pair.
- evidence: Tse contents (publisher preview, p. x): §8.2.2 'The beta–geometric conjugate distribution', inside the assigned Ch. 8.1–8.2 (MAS-II outline p.4). The page lists the other two §8.2 pairs (gamma–Poisson; gamma–exponential as exponential–inverse gamma) but not this one.
- source_rank: 1
- proposed_action: Writer to add a beta–geometric row (posterior and credibility form) from a citable source; a different checker verifies it. Not auto-fixed: new content.
- applied: false
- fingerprint: 1d4c602aa532

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:09Z/2f99
- date: 2026-10-18
- status_set: verified
- confidence: medium
- checks_run: gamma-Poisson posterior (alpha + sum x, theta/(1+n theta)) against LDA §4.4.4; beta posterior and Z = n/(n+a+b) against LDA §9.5.2 and Example 9.5.1 (K = alpha + beta); normal–normal posterior against LDA App. §16.3.2; linear-exponential-family natural conjugacy against LDA App. §16.3.2; exponential/gamma pair against LDA §9.5.3 and Tse §8.2.3 title; pseudo-observation reading recomputed; example recomputed (posterior Gamma(3, 0.07692), mean 0.2308; Bühlmann k = 10, Z = 3/13, 0.2308)
- sources_checked: Frees et al., Loss Data Analytics (open text), Ch. 4, §4.4.4 Conjugate Distributions, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html; Frees et al., Loss Data Analytics (open text), Appendix B, §16.3 Conjugate Distributions, sha256:66a757e0d3dfdac6e4196cd9458ad437bb4ea690dca28797e4c1fe403c5f9e92 — https://openacttexts.github.io/Loss-Data-Analytics/CAppB.html; Frees et al., Loss Data Analytics (open text), Ch. 9 Experience Rating Using Credibility Theory, Ch. 9 §§9.2–9.6, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html; Tse, Nonlife Actuarial Models (Cambridge 2009), publisher preview, Contents pp. ix–x (PDF pp.11–12), sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf; CAS Exam MAS-II Content Outline 2026, p.2 Domain A; p.4 Tse Chs 6.1–6.3, 7.1–7.4, 8.1–8.2, 9.1–9.2, sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: Checked against LDA Ch. 4 §4.4.4, Ch. 9 §9.5 and App. B §16.3. One minor fixed; one minor (beta–geometric missing) left open for a writer. Confidence capped at medium (decision D7): the assigned reading, Tse Chs 6–9, is commercial and its free Cambridge preview carries only the front matter and Ch. 1 (its contents pages fix the section titles); the page was checked against Loss Data Analytics, an open text covering the same ground. Mahler & Dean (Foundations ch. 8) could not be found as a free CAS-hosted copy (casact.org's Foundations 4th-ed. page links no chapter PDF; the old soa.org C-21-01 link is 404).

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: The page now has a geometric-beta row and section. Tse's slides for Chapter 8 give the same results: posterior Beta(α + n, β + nx̄) in §8.2.2 (eqs. 8.21-8.22, pp.27-28), and in Example 8.8 (pp.34-39) k = α - 1, prior mean β/(α - 1) and posterior mean (nx̄ + β)/(n + α - 1).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Posterior boxes: gamma (Tse 8.19-8.20), beta-binomial (Example 8.2, Table A.3), beta-geometric (8.21-8.22), normal mean and variance (Gelman et al. 2.11-2.12), exponential. Tse 8.23-8.24 put a gamma on the exponential rate; with θ = 1/λ and the page's β as 1 over his, that is the page's inverse gamma, as CAS's table defines it. Posterior means and k against Tse Examples 8.7-8.9. All five posterior means also integrated numerically, and k = a - 1 for two geometric-beta priors: 0.2308, 0.1667, 55 and 12.5, 1,100, 0.8333. New gamma posterior for an exponential rate against Tse 8.23-8.24, and by integration for α = 4, scale 1/3,000 and two claims totalling 2,500: mean of 1/λ is 1,100, matching the page's inverse gamma example.
- sources_checked: Tse, Nonlife Actuarial Models, the author's own lecture slides for Chapter 8, §8.2, eqs. 8.19-8.24, Table A.3, pp.24-30; §8.3, Examples 8.7-8.9, pp.31-45, sha256:8407bac9845c8175ce2e2dc0f807c31791a98c7649eaf61e31cddad04cfc38c0 — http://www.mysmu.edu/faculty/yktse/NAM/NAM_S8.pdf; Frees et al., Loss Data Analytics (open text), §4.4.4, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html; Frees et al., Loss Data Analytics (open text), §16.3.2, sha256:66a757e0d3dfdac6e4196cd9458ad437bb4ea690dca28797e4c1fe403c5f9e92 — https://openacttexts.github.io/Loss-Data-Analytics/CAppB.html; Frees et al., Loss Data Analytics (open text), §§9.5.1-9.5.3, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html; Gelman et al., Bayesian Data Analysis, 3rd ed. (author-hosted edition), §2.5, eqs. 2.9-2.12, pp.39-42 (PDF pp.49-52), sha256:246f7d34daad4971d40fa247f1045bf3fce4f912dcea9b4267b161ee7a70b306 — https://sites.stat.columbia.edu/gelman/book/BDA3.pdf; CAS Exam MAS-I Tables, Inverse gamma, A.3.2.2, PDF p.12, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; CAS Exam MAS-II Content Outline (v06 2026_1_13), pp.2-4: Domain A tasks; Tse Chapters 6.1-6.3, 7.1-7.4, 8.1-8.2, 9.1-9.2, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: No open issues. Corrected this run: the exponential section now says that the gamma scale β is the reciprocal of the inverse gamma's β; the statement that every posterior mean is linear, which was false for the geometric row's q; the geometric formula now carries its probability function; Bühlmann is now called an approximation to the Bayesian premium. All pairs are right as boxed. Tse's k = a - 1 and k = α - 1 assume the parameter is above 2, so that the variances exist; the posterior means need less. Tse's own slides for the book follow its section and equation numbers, so the assigned sections were checked in the author's words. The book itself was not opened.
