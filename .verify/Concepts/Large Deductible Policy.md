---
target: Concepts/Large Deductible Policy.md
created: 2026-10-31
---

## [F-001] 'Too sparse to price from' is in no reading checked
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T12:21Z/714a
- date: 2026-10-31
- severity: minor
- status: open
- locus: 'Thin data at high deductibles' bullet, first sentence
- claim: An insured's own losses above a high d are too sparse to price from, so excess ratios come from size-of-loss distributions or fitted curves.
- evidence: Fisher et al. PDF p.23 says only that the per-occurrence excess charge is often an expected ratio of excess/total losses applied to the total loss estimate, the ratios being the subject of Distributions for Actuaries; Werner Ch.15 PDF pp.315-317 takes the LERs as given. Neither says the insured's own data is too sparse. The leverage half is supported: Bahnemann PDF p.167, 'the existence of a fixed underlying limit magnifies, or leverages, the effect of the basic uniform claim-size trend on the aggregate excess loss'. Not changed here: the sentence is quoted by the Exam 8 answerability record (cas8-2019-q12:r6), and the claim is plausible, so it is left for a sourced restatement.
- source_rank: 2
- proposed_action: Restate to Fisher p.23 (excess ratios applied to the total loss estimate, estimated from loss distributions per Bahnemann), or cite a reading that says it; re-quote cas8-2019-q12:r6 if the words change.
- applied: false
- fingerprint: cf66c3c4bf36

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T12:21Z/714a
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: Whole page (never verified before). Werner: $1m WC example, the four considerations, the premium formula (excess losses + ALAE + fixed + credit risk + risk margin)/(1 - V - Q), excess = E x (1 - LER), otherwise as standard deductible pricing (PDF pp.315-317). Fisher: insurer pays up front and bills back, premium covers the retro components except losses below both the per-occurrence and aggregate deductible, lower premium tax/commission (pp.27-28); SIR differences — claims handled by insured/TPA, no ALAE within the retention and retention on loss only, minimal ULAE and lower tax base, no credit risk, limit not eroded with the $1m/$250k illustration (pp.28-29); aggregate charge on limited losses (pp.89-90, 117). Bahnemann p.167 leverage of a fixed limit. Old SIR sentence ('insured pays its own claims and the policy sits above them') is fully carried by the new bullet (claims handling; limit not eroded); its Deductible Recovery and related-mechanism links kept. Example recomputed: 600,000 + 216,000 + 60,000 + 54,000 + 27,000 + 72,000 = 1,029,000; /0.87 = 1,182,759; GC 2,676,000/0.87 = 3,075,862; outlay 2,982,759 — all match; no question's figures.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.15 'Large Deductible Policies', printed pp.303-305 (PDF pp.315-317), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Fisher, McTaggart, Petker & Pettingell, Individual Risk Rating (CAS Study Note, v3 Oct 2019), Ch.2 §5, PDF pp.27-29; Ch.3 ICRLL pricing PDF pp.89-90 and answer 13 PDF p.117, sha256:3182cd5d8ebccc92be67a246e61a527acda5b304b823448d99f8a2546ca07b81 — https://www.casact.org/sites/default/files/2021-03/8_Fisher_et_al.pdf; Bahnemann, Distributions for Actuaries, CAS Monograph 2 (2015), §5 inflation and a fixed limit, printed p.155 (PDF p.167), sha256:d4d172f9646852ab018ae3f0df95e5fbdbfabda4db55d6d4596977ed2eaa3ef8 — https://www.casact.org/sites/default/files/2021-03/8_Bahnemann.pdf
- note: Medium: F-001 (minor, open) — 'too sparse to price from' is in no reading checked; left because an answerability quote rests on it.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-31T12:58Z/2de4
- date: 2026-10-31
- resolves: F-001
- status: resolved
- note: Restated in commit 7d13ec8e: the 'too sparse to price from' clause is gone; the bullet now says the per-occurrence excess charge is often estimated by applying an expected ratio of excess/total losses to the total loss estimate, the ratios estimated from loss distributions as in Distributions for Actuaries — Fisher Ch.2 p.18 (PDF p.23) nearly word for word. The unchanged leverage tail rests on Bahnemann PDF p.167 as before.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T12:58Z/2de4
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: Delta only (commit 7d13ec8e vs 2d40ad52): the restated 'Excess ratios' bullet against Fisher p.18; leverage tail unchanged (Bahnemann p.167, verified in run 714a); no question's numbers
- sources_checked: Fisher, McTaggart, Petker & Pettingell, Individual Risk Rating (CAS Study Note, v3 Oct 2019), Ch.2 p.18 (PDF p.23), sha256:3182cd5d8ebccc92be67a246e61a527acda5b304b823448d99f8a2546ca07b81 — https://www.casact.org/sites/default/files/2021-03/8_Fisher_et_al.pdf; Bahnemann, Distributions for Actuaries, CAS Monograph 2 (2015), printed p.155 (PDF p.167), sha256:d4d172f9646852ab018ae3f0df95e5fbdbfabda4db55d6d4596977ed2eaa3ef8 — https://www.casact.org/sites/default/files/2021-03/8_Bahnemann.pdf
- note: Rest of page verified this morning (run 714a) against Werner Ch.15, Fisher Ch.2-3 and Bahnemann; F-001 resolved by the restatement.

## [F-002] The aggregate charge formula does not fit a Table L charge
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:25Z/bef6
- date: 2027-01-02
- severity: minor
- status: open
- locus: Aggregate deductible limit, fourth and fifth sentences
- claim: The total expected loss is the excess of the deductible plus the aggregate charge times the expected limited loss, whichever of the three tables the charge is read from.
- evidence: Fisher et al. Ch.3 p.79 (PDF p.84): the Table L charge and savings 'are both expressed as ratios to expected unlimited loss', and the charge already includes k, 'the loss cost of the per-occurrence excess portion'. Applied to a Table L charge, the page's sum would count the per-occurrence excess twice and use the wrong base. It is right for Table M_D and the ICRLL procedure (pp.84-85 and answer 13, p.112).
- source_rank: 2
- proposed_action: Limit the sentence to the first two tables.
- applied: true
- fingerprint: 8b9f28af3baf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:25Z/bef6
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: The sentence now starts 'With either of the first two', which limits it to Table M_D and the ICRLL procedure.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:25Z/bef6
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Premium formula, the four pricing considerations and the first example line by line against Werner & Modlin pp.303-305 (308,824); the Fisher et al. components, taxes, and all four differences from a self-insured retention against pp.22-24; leverage against Bahnemann p.156. Recomputed 1,182,759, 2,982,759 and 3,075,862; 800,000 to 904,000 (13.0%); 700,000 to 716,000 (2.3%).
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.15 pp.303-305 (PDF pp.315-317); Ch.12 pp.224, 231 (PDF pp.236, 243), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Fisher, McTaggart, Petker & Pettingell, Individual Risk Rating (CAS Study Note, v3 Oct 2019), Ch.2 pp.16-18, 22-24 (PDF pp.21-23, 27-29); Ch.3 pp.79-80, 84-85, 112 (PDF pp.84-85, 89-90, 117), sha256:3182cd5d8ebccc92be67a246e61a527acda5b304b823448d99f8a2546ca07b81 — https://www.casact.org/sites/default/files/2021-03/8_Fisher_et_al.pdf; Bahnemann, Distributions for Actuaries, CAS Monograph 2 (2015), §5.5 pp.154-156 (PDF pp.166-168), sha256:d4d172f9646852ab018ae3f0df95e5fbdbfabda4db55d6d4596977ed2eaa3ef8 — https://www.casact.org/sites/default/files/2021-03/8_Bahnemann.pdf
- note: The clause about losses too sparse to price from, removed when F-001 was resolved, is back in the rewrite. It now has a source: Werner & Modlin Ch.12 name large deductible policies as excess products (p.224) and say 'typically there are very few claims in the excess layers' (p.231), so it was kept. The second and third examples are the page's own.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: The aggregate limit paragraph, split and reordered: components, premium tax and assessments against Fisher et al. pp.22-23 (PDF pp.27-28); the aggregate charge on limited losses, and the total expected loss, against p.79 and pp.84-85 (PDF pp.84, 89-90). The premium formula and considerations against Werner & Modlin pp.303-305 (PDF pp.315-317).
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.15 pp.303-305 (PDF pp.315-317); Ch.12 pp.224, 231 (PDF pp.236, 243), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Fisher, McTaggart, Petker & Pettingell, Individual Risk Rating (CAS Study Note, v3 Oct 2019), Ch.2 pp.16-18, 22-24 (PDF pp.21-23, 27-29); Ch.3 pp.79-80, 84-85, 112 (PDF pp.84-85, 89-90, 117), sha256:3182cd5d8ebccc92be67a246e61a527acda5b304b823448d99f8a2546ca07b81 — https://www.casact.org/sites/default/files/2021-03/8_Fisher_et_al.pdf; Bahnemann, Distributions for Actuaries, CAS Monograph 2 (2015), §5.5 pp.154-156 (PDF pp.166-168), sha256:d4d172f9646852ab018ae3f0df95e5fbdbfabda4db55d6d4596977ed2eaa3ef8 — https://www.casact.org/sites/default/files/2021-03/8_Bahnemann.pdf
- note: Claims that did not change rest on the check of run 2027-01-02T03:25Z/bef6. Bahnemann was not reopened.
