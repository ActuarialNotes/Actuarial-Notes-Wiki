---
target: Concepts/Premium Audit.md
created: 2026-09-12
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-12T20:15Z/f2bc
- date: 2026-09-12
- status_set: verified
- confidence: high
- checks_run: Recomputed both examples from scratch first. WC audit: 2,000,000/100 x 3.50 = $70,000 deposit; 2,400,000/100 x 3.50 = $84,000 audited; $14,000 additional. Premium development: 10,070/9,500 = 1.0600, 10,812/10,200 = 1.0600, 10,171/10,070 = 1.0100; CDF 1.060 x 1.010 = 1.0706 -> 1.071; 11,000,000 x 1.071 = $11,781,000; and the closing claim that using the undeveloped premium overstates the loss ratio 'by about 7%' checks at 11,781/11,000 - 1 = 7.1%. Werner's own worked audit example reproduces the same shape (12 policies x $500,000 developing 8% at audit: $6,240,000 at 24 months, $6,480,000 at 36 months, factor 1.0385). The page's core claim — that premium development factors for audits are needed for policy year and accident year data but calendar year premium is fixed at year end — is Werner p. 81 (PDF p. 93) verbatim. Werner also times the first audit 'about three to six months after the policy expires', consistent with the page's 'two or three years' of policy-year development. No findings.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 5 pp. 80-81 (PDF pp. 92-93), Premium Development — incl. the workers compensation policy-year audit example and the 24-36 month factor 6.48/6.24 = 1.0385, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 4 p. 52 fn. 9 (PDF p. 64) and Ch. 5 p. 65 fn. 11 (PDF p. 77), policies subject to audit as the exception to CY = AY equivalence, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-10T21:00Z/dv05
- date: 2026-10-10
- status_set: verified
- confidence: medium
- checks_run: Delta check: diffed f46336499 (last pass, high, against Werner & Modlin) to HEAD; the change adds only the 'Why insurers audit' and 'How audits are done' bullets and the DISC-RM tip and traps callouts. Each added claim checked: estimate vs actual exposures and classifications, can go down as well as up, audit methods (online, mail, phone, virtual, physical) and audit noncompliance charge varying by state against AF Group; Florida minimums ($10,000+ annual physical; $1-$9,999 mail or physical; new-business construction classes physical), the record list (RT forms, federal reports of employee income, payroll, cash disbursement journals, other accounting records, subcontractor certificates, independent contractor documents) and classification audits against R. 69O-189.003(4)(b) verbatim; definition against IRMI. Unchanged Werner-checked material not re-read.
- sources_checked: AF Group / Accident Fund, Premium Audit Process (web page, read 2026-10-10): estimate vs actual exposures and classifications, online/mail/phone/virtual/physical audits, audit noncompliance charge varies by state, sha256:bb3f82a60aebdb65467e3bf0144b0406cce6742e2713a6ea2c3df00b3f096259 — https://accidentfund.com/ph/premium-audit-process; Fla. Admin. Code R. 69O-189.003(4)(b) and (f) (via Cornell LII), voluntary-market minimum audit requirements, records examined, classification audits, sha256:a361d22c0e135409ed917b6df625d654dda03db24afd8fbd17602e93d6fff80f — https://www.law.cornell.edu/regulations/florida/Fla-Admin-Code-Ann-R-69O-189-003; IRMI glossary, 'premium audit', sha256:4d303e9e2670eb03ca6e5050b336726d99d40c4294ec4a273a9a9f79a6b79909 — https://www.irmi.com/term/insurance-definitions/premium-audit
- note: Confidence lowered from high to medium because the added DISC-RM material rests partly on an insurer's web page (rank 3), corroborated by the Florida rule (primary) and IRMI.

## [F-001] Annual Statement accounting records an estimate before the audit
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:25Z/bef6
- date: 2027-01-02
- severity: minor
- status: open
- locus: Premium development, first sentence
- claim: The audit books its adjustment when it occurs, so the adjustment is written and earned in full at the audit.
- evidence: This is the convention of CAS Exam 5 Fall 2014 Q2, whose sample answers put the whole 8% audit increase in written and earned premium at the audit date. In the Annual Statement, earned but unbilled premium 'includes estimated adjustments that will occur to the premium on audit-type policies', recorded when it can be reasonably estimated (Odomirok et al., p.36, PDF p.37). So real financial statements can reflect an adjustment before the audit.
- source_rank: 2
- proposed_action: Start the sentence with 'In Exam 5 problems,' and add that an insurer's Annual Statement records an estimate earlier, as earned but unbilled premium.
- applied: false
- fingerprint: 677ae780ce13

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:25Z/bef6
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Definition against IRMI; deposit and final premium, the three-to-six-month audit timing, calendar year and policy year treatment and payroll's exposure trend against Werner & Modlin; the development example number by number against p.81 (6,240,000, 6,480,000, 1.0385); audit methods and noncompliance charge against AF Group; the Florida thresholds and record list against the rule. Recomputed 70,000, 84,000, 14,000; 7,500, 6,000, 24,000, 30,000, 22,500.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.4 pp.51-52 (PDF pp.63-64); Ch.5 pp.65, 80-82 (PDF pp.77, 92-94); Ch.15 p.303 (PDF p.315), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; CAS Exam 5 Fall 2014, Q2, paper p.2 and sample answers (PDF pp.5, 35-36), sha256:abffb72eed3ed01ca6b60fdafd8717a26af71d185c07a0eaf23ea739816e0bb7 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_f14-5.pdf; AF Group / Accident Fund, Premium Audit Process (web page), sha256:62e0bcf0863087a69b06915a4434b4674964aae6f9ec0d2d899fa6175e31578b — https://accidentfund.com/ph/premium-audit-process; Fla. Admin. Code R. 69O-189.003(4)(b) (via Cornell LII), voluntary market audit requirements, sha256:a361d22c0e135409ed917b6df625d654dda03db24afd8fbd17602e93d6fff80f — https://www.law.cornell.edu/regulations/florida/Fla-Admin-Code-Ann-R-69O-189-003; IRMI glossary, 'premium audit', sha256:985c3c173e05bbe3d99f7bf39cc2d6d59b0c998b8a5beac03c8b4cf22243a179 — https://www.irmi.com/term/insurance-definitions/premium-audit
- note: One minor issue is open, on when financial statements record the adjustment. The first two examples are the page's own. Florida's rule does not allow a telephone audit in place of a mail or physical one; the page's list of methods is general. All earlier sources were opened again; two web pages have changed copies, cited here.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: The split paragraph on Florida against Fla. Admin. Code R. 69O-189.003(4)(b): annual physical audit at $10,000 and over, mail or physical below, physical for new business with construction classes. Premium development against Werner & Modlin pp.80-81. No wording changed. Read the edit and the whole page. Claims the edit did not touch rest on the earlier check (2027-01-02T03:25Z/bef6) and were not checked again.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.4 pp.51-52 (PDF pp.63-64); Ch.5 pp.65, 80-82 (PDF pp.77, 92-94); Ch.15 p.303 (PDF p.315), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; CAS Exam 5 Fall 2014, Q2, paper p.2 and sample answers (PDF pp.5, 35-36), sha256:abffb72eed3ed01ca6b60fdafd8717a26af71d185c07a0eaf23ea739816e0bb7 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_f14-5.pdf; AF Group / Accident Fund, Premium Audit Process (web page), sha256:62e0bcf0863087a69b06915a4434b4674964aae6f9ec0d2d899fa6175e31578b — https://accidentfund.com/ph/premium-audit-process; Fla. Admin. Code R. 69O-189.003(4)(b) (via Cornell LII), voluntary market audit requirements, sha256:a361d22c0e135409ed917b6df625d654dda03db24afd8fbd17602e93d6fff80f — https://www.law.cornell.edu/regulations/florida/Fla-Admin-Code-Ann-R-69O-189-003; IRMI glossary, 'premium audit', sha256:985c3c173e05bbe3d99f7bf39cc2d6d59b0c998b8a5beac03c8b4cf22243a179 — https://www.irmi.com/term/insurance-definitions/premium-audit
- note: F-001 stays open. The 2014 exam, AF Group, IRMI and Werner & Modlin pp.51-52, 65, 82 and 303 were not used again for this page. Checked after an edit that split paragraphs or moved a condition into a formula.
