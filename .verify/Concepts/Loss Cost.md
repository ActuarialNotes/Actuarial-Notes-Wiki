---
target: Concepts/Loss Cost.md
created: 2026-10-17
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-17T23:22Z/5d3a
- date: 2026-10-17
- status_set: verified
- confidence: medium
- checks_run: definition, formulas and every bullet checked against the routed reading pages; every worked example recomputed before comparison; [[links]] and $$ balance checked
- sources_checked: Bahnemann, Distributions for Actuaries, CAS Monograph 2 (2015), Ch.6, PDF pp.174-176, 181, sha256:d4d172f9646852ab018ae3f0df95e5fbdbfabda4db55d6d4596977ed2eaa3ef8 — https://www.casact.org/sites/default/files/2021-03/8_Bahnemann.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §5.1.1, PDF pp.53-54, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Clark, Basics of Reinsurance Pricing (CAS Study Note, 2014), §1-2A, PDF pp.3-4, 13-16, 20, sha256:1c4429fee538cc8d90157c1849ca689a3a2173a2670fc57f212d866b493e2c63 — https://www.casact.org/sites/default/files/old/studynotes_clark_2014.pdf
- note: Bahnemann Ch.6: pure premium = frequency x severity = expected loss per exposure unit; layer share via limited expected values (PDF pp.174-176, 181). Goldburd §5.1.1 (Tweedie vs frequency/severity), §2.3 (standard errors). Clark (Exam 9 bullets): quota share and surplus share mechanics (PDF pp.3-4), experience rating ("burn cost") with losses trended before the layer is applied, developed, over adjusted subject premium (PDF pp.14-16), credibility against exposure rating based on expected claims (PDF p.20), sliding scale, profit commission and loss corridor evaluated with an aggregate distribution (PDF p.13). Examples recomputed: (50/75)^2 = 4/9, (50/125)^2 = 0.16, layers 222.22/113.78/64.00, LER 55.6%; QS 3,250,000; burning cost 6.0%, XL 1,200,000.

## [F-001] 'Burning cost' given as the name of the adjusted rate
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:25Z/bef6
- date: 2027-01-02
- severity: minor
- status: open
- locus: Loss cost of a reinsurance contract, second paragraph, and the example
- claim: Experience rating, the burning cost, is trended, developed layer losses over on-level subject premium.
- evidence: Clark p.14 (PDF p.14): experience rating 'is sometimes referred to as a "burn cost" model though that phrase more commonly denotes just the unadjusted experience and not the projected cost'. Werner & Modlin p.8 (PDF p.20) use 'burning cost' for the ordinary pure premium.
- source_rank: 2
- proposed_action: Call the method what Clark does, and call the example's 6.0% the experience rate.
- applied: true
- fingerprint: 5337e28cfa39

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:25Z/bef6
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: The paragraph now says experience rating is sometimes called a burn cost model, and the example calls 6.0% the layer's experience rate.

## [F-002] An excess layer does not always trend faster than ground-up losses
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:25Z/bef6
- date: 2027-01-02
- severity: minor
- status: open
- locus: Loss cost of a reinsurance contract, second paragraph
- claim: Each loss must be trended before the retention is applied, because the layer trends faster than ground-up losses.
- evidence: Bahnemann p.156 (PDF p.168) proves this for losses above a limit with no cap: 'the existence of a fixed underlying limit magnifies, or leverages, the effect of the basic uniform claim-size trend on the aggregate excess loss'. A layer also has an upper limit, whose 'damping effect' (p.154) works the other way, so a layer can trend more slowly.
- source_rank: 2
- proposed_action: Give the reason as the effect of the fixed retention.
- applied: true
- fingerprint: 45dbc7d1e3fc

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:25Z/bef6
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: The reason now reads 'because a fixed retention magnifies the effect of trend on the losses above it', which is Bahnemann's statement.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:25Z/bef6
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Definition and its identity with pure premium against Werner & Modlin p.8 and Bahnemann p.163; layer share by limited expected values against Bahnemann p.169; quota share, surplus share, experience and exposure rating, corridor, sliding scale, profit commission and reinstatement against Clark. Recomputed 450; 222.22, 113.78, 64.00 and 55.6%; 3,250,000; 6.0% and 1,200,000.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.1 p.8 (PDF p.20), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Bahnemann, Distributions for Actuaries, CAS Monograph 2 (2015), §5.5 pp.154-156 (PDF pp.166-168); §6.1 pp.162-164, 169 (PDF pp.174-176, 181), sha256:d4d172f9646852ab018ae3f0df95e5fbdbfabda4db55d6d4596977ed2eaa3ef8 — https://www.casact.org/sites/default/files/2021-03/8_Bahnemann.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §2.3.1 p.8 (PDF p.18); §5.1.1 pp.43-44 (PDF pp.53-54), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Clark, Basics of Reinsurance Pricing (CAS Study Note, 2014), §§1A, 1B, 2A, 2B, 5A, pp.3-5, 13-20, 34, 42-43 (same PDF pages), sha256:1c4429fee538cc8d90157c1849ca689a3a2173a2670fc57f212d866b493e2c63 — https://www.casact.org/sites/default/files/old/studynotes_clark_2014.pdf
- note: The examples are the page's own.
