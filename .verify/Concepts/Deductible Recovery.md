---
target: Concepts/Deductible Recovery.md
created: 2026-10-31
---

## [F-001] Universal gross reserving contradicts Friedland
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:28Z/eaf1
- date: 2026-10-31
- severity: minor
- status: open
- locus: bullets, fourth bullet
- claim: Page says 'The insurer reserves gross and carries the expected recoveries as an offsetting asset, discounted for expected uncollectibility.'
- evidence: Friedland Ch. 3 p.33 (PDF 39): 'Insurers differ in their practices with respect to case outstanding for deductibles. Some insurers establish a case outstanding net of the deductible while other insurers do not consider the deductible in the establishment of the case outstanding. Even within the same insurer, practices may vary between lines of insurance.'
- source_rank: 2
- proposed_action: Replace with Friedland's statement that practice varies.
- applied: true
- fingerprint: e32a8ad87e3e

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-31T13:28Z/eaf1
- date: 2026-10-31
- resolves: F-001
- status: resolved
- note: Applied in this run: sentence replaced with Friedland's description of differing case-outstanding practice.

## [F-002] Collateralization overstated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:28Z/eaf1
- date: 2026-10-31
- severity: minor
- status: open
- locus: bullets, second bullet
- claim: Page says 'Programmes are therefore collateralized — letters of credit, trusts, surety — sized off the actuarial estimate of unpaid recoveries.'
- evidence: Werner & Modlin Ch. 15 p.303 (PDF 315), Large Deductible Policies, Deductible processing: 'In some instances, collateral is received to cover potentially uncollectible deductible amounts; however, it is rare that this credit risk is fully collateralized.' 'Letters of credit' occurs in neither Friedland nor Werner & Modlin.
- source_rank: 2
- proposed_action: Replace with Werner & Modlin's statement.
- applied: true
- fingerprint: 3e8f6803f2e0

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-31T13:28Z/eaf1
- date: 2026-10-31
- resolves: F-002
- status: resolved
- note: Applied in this run: sentence replaced with Werner & Modlin's wording on partial collateral.

## [F-003] Scope and stated reasons for paying ground-up are unsourced
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:28Z/eaf1
- date: 2026-10-31
- severity: minor
- status: open
- locus: lead paragraph
- claim: Page says deductible recovery arises in large-deductible programmes, where the insurer pays claims in full 'for statutory, licensing and claims-control reasons'.
- evidence: Werner & Modlin Ch. 15 p.303 (PDF 315): 'In some large deductible policies the insurer is responsible for paying the entire claim and seeking reimbursement' — no reasons are given. Friedland Ch. 3 p.33 (PDF 39) describes the same pay-then-recover practice for general liability deductibles generally, because the injured party is not the insured — so the concept is not confined to large-deductible programmes. The three reasons appear in neither reading.
- source_rank: 2
- proposed_action: Cite a source for the reasons or drop them, and widen the scope to Friedland's general-liability description.
- applied: false
- fingerprint: f046b2cfb584

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:28Z/eaf1
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: pay-then-recover mechanics, credit risk and collateral vs W&M Ch. 15 Large Deductible Policies; deductible case-outstanding practice vs Friedland Ch. 3; recoveries as a developed item vs Friedland Ch. 14 p.329; Recovery = min(X,d) and both examples recomputed (150,000; 200,000; 6,480,000)
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch. 3 p.33 (PDF p.39); Ch. 14 p.329 (PDF p.335), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 15 p.303 (PDF p.315), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Two overstatements corrected to the readings' wording; one minor finding on the lead's scope and unsourced reasons left open (needs authoring).

## [F-004] Paid claims are said always to be net of recoveries
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: Paragraph on how the line is paid, near the end
- claim: Paid claims count only actual payments, net of recoveries.
- evidence: Friedland Ch.3 p.33 (PDF p.39), on salvage and subrogation: 'The actuary needs to know whether the insurer records paid claims net or gross of these recoveries.' Insurers differ, so paid claims are not always net.
- source_rank: 2
- proposed_action: Say the actuary needs to know which basis the insurer uses.
- applied: true
- fingerprint: f2cb3cf53735

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-004
- status: resolved
- note: The sentence now uses Friedland's wording. Friedland says this of salvage and subrogation; the page applies it to recoveries in general.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-003
- status: resolved
- note: The statutory and licensing reasons are gone. The page now says the insurer keeps control of the claims, and it covers ordinary as well as large deductibles, as Friedland Ch.3 p.33 (PDF p.39) does.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: First-party and third-party treatment, case outstanding practice, who pays and bills under a large deductible, and credit risk rising with the deductible. Recomputed 250,000, 150,000, 200,000, the 50,000 credit loss, 2.4 million and the 1.0 million cap.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.3 p.33 (PDF p.39); Ch.14 p.329 (PDF p.335), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.15 p.303 (PDF p.315), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Fisher, McTaggart, Petker & Pettingell, Individual Risk Rating (CAS study note, October 31, 2019), §5 p.22 (PDF p.27); §7 pp.25-26 (PDF pp.30-31), sha256:3182cd5d8ebccc92be67a246e61a527acda5b304b823448d99f8a2546ca07b81 — https://www.casact.org/sites/default/files/2021-03/8_Fisher_et_al.pdf
- note: The examples are the page's own.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Check of the tidy only, by an agent that did not write it. Diff read: two paragraphs split, and 'It also takes on credit risk' became 'The insurer also takes on credit risk', the same subject as before. Opened Friedland pp.33 and 329 (first-party and third-party deductibles, case outstanding), Werner & Modlin p.303 (the insurer pays and seeks reimbursement; the insured may become bankrupt) and Fisher et al. pp.25-26 (credit risk rises with the deductible, collateral). They agree with the page. Not reopened: Fisher et al. p.22. Unchanged claims stand on the earlier pass of 2027-01-02 (run 2027-01-02T03:00Z/6066).
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.3 p.33 (PDF p.39); Ch.14 p.329 (PDF p.335), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.15 p.303 (PDF p.315), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Fisher, McTaggart, Petker & Pettingell, Individual Risk Rating (CAS study note, October 31, 2019), §5 p.22 (PDF p.27); §7 pp.25-26 (PDF pp.30-31), sha256:3182cd5d8ebccc92be67a246e61a527acda5b304b823448d99f8a2546ca07b81 — https://www.casact.org/sites/default/files/2021-03/8_Fisher_et_al.pdf
- note: Split, with one pronoun replaced by its noun.
