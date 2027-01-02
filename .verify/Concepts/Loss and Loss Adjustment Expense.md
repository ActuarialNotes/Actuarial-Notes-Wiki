---
target: Concepts/Loss and Loss Adjustment Expense.md
created: 2026-09-13
---

## [F-001] Trend factor 1.05^2.5 stated as 1.1294
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-13T04:49Z/9e59
- date: 2026-09-13
- severity: minor
- status: open
- locus: Example 'Where Each Adjustment Belongs', step 3 and step 4
- claim: 1.05^2.5 = 1.1294, so 3,840,000 x 1.05^2.5 = 4,336,900 and 4,336,900 x 1.06 = 4,597,100.
- evidence: Independent recomputation: 1.05^2.5 = exp(2.5 x ln 1.05) = exp(0.1219754) = 1.1297263, not 1.1294; the page's factor is low by 0.0003. Carried through: 3,840,000 x 1.1297 = 4,338,048, i.e. 4,338,000 at the page's rounding, and 4,338,000 x 1.06 = 4,598,280, i.e. 4,598,300. Every other figure in the example reproduces exactly (5,000,000 - 2,000,000 = 3,000,000; 3,000,000 x 1.28 = 3,840,000). The sequence itself matches Werner & Modlin Ch. 6 printed p.94 (PDF p.106), which removes extraordinary losses first and replaces them with a long-term provision, and printed p.122 (PDF p.134), which applies the ULAE ratio last.
- source_rank: 5
- proposed_action: Use 1.1297, 4,338,000 and 4,598,300.
- applied: true
- fingerprint: 6767e43b1d2b

## [F-002] ULAE ratio denominator given as paid loss; Werner uses paid loss plus ALAE
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-13T04:49Z/9e59
- date: 2026-09-13
- severity: minor
- status: open
- locus: bullet 2, ULAE
- claim: ULAE is 'estimated in aggregate - classically as a ratio of paid ULAE to paid loss'.
- evidence: Werner & Modlin Ch. 6 printed p.122 (PDF p.134): 'The procedure involves calculating the ratio of calendar year paid ULAE to calendar year paid loss plus ALAE over several years... This ratio is then applied to each year's reported loss plus ALAE'. The denominator includes ALAE, and the ratio is applied to loss plus ALAE that has already been adjusted for extraordinary events, development and trend. The page's own worked example does this correctly - it applies the 4% load to 650,000 + 78,000 = 728,000, giving ULAE of 29,120 - so the bullet contradicts the example three paragraphs below it. Recomputed: 757,120/1,200,000 = 63.09%, and 0.631/0.65 - 1 = -2.9%, both as printed.
- source_rank: 2
- proposed_action: Change 'a ratio of paid ULAE to paid loss' to 'a ratio of calendar-year paid ULAE to calendar-year paid loss and ALAE'.
- applied: false
- fingerprint: b48b3534e449

## [F-003] Adjustment-chain bullet puts the large-loss and catastrophe step after development and trend
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-13T04:49Z/9e59
- date: 2026-09-13
- severity: minor
- status: open
- locus: bullet 4, 'The full ratemaking chain on the loss side'
- claim: The chain is: reported losses -> develop -> trend -> adjust for large losses and catastrophes -> adjust for benefit or coverage changes -> add LAE.
- evidence: Werner & Modlin Ch. 6 printed p.94 (PDF p.106): 'Preliminary adjustments may involve removing extraordinary events (e.g., individual shock losses and catastrophe losses) from historical losses and replacing them with a provision more in line with long-term expectations. Immature losses also need to be developed' - removal comes before development. Printed p.94 also warns that a catastrophe provision 'has already been trended and developed to ultimate', so 'if the catastrophe provision is added to non-catastrophe losses, and the sum is then trended and developed, the expected catastrophe losses will be over-adjusted'. The extraordinary-loss step is therefore two steps, one before development and one after trending, which is exactly what the page's own second example does ('Remove the shock loss before developing'). The single bullet-list step contradicts the example. Note Werner declines to prescribe a full ordering ('This text will not prescribe a specific order for the various adjustments', p.94), so only the extraordinary-loss placement is source-backed.
- source_rank: 2
- proposed_action: Split the step: remove extraordinary losses before developing, and add the expected large-loss/catastrophe provision after trending.
- applied: false
- fingerprint: 08f068a9f151

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-13T04:49Z/9e59
- date: 2026-09-13
- status_set: verified
- confidence: high
- checks_run: LAE = ALAE + ULAE diffed against Werner Ch. 1 p.4 (the identity is displayed there) and the ALAE/ULAE definitions against Werner Ch. 3 p.42 and Friedland Ch. 1 p.9; the DCC/A&O correspondence and the warning that the definitions do not match against Friedland p.9 ('the NAIC promulgated two new categorizations of adjustment expenses (effective January 1, 1998)... defense and cost containment (DCC) and adjusting and other (A&O)'); the loss & LAE ratio against Werner Ch. 6 p.94; the paid/reported/ultimate ladder against Werner Ch. 6 pp.93-94; the ULAE ratio method against Werner Ch. 6 p.122 (finding F-002); the adjustment ordering against Werner Ch. 6 pp.94-95 (finding F-003). Both examples recomputed before reading the answers: 0.04 x 728,000 = 29,120, total 757,120, 757,120/1,200,000 = 63.09%, 0.631/0.65 - 1 = -2.9%, ALAE 78,000/650,000 = 12.0%; and 5,000,000 - 2,000,000 = 3,000,000, x 1.28 = 3,840,000, x 1.05^2.5 = 4,338,048 - which is where finding F-001 (fixed in this pass) came from.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 1 p.4 (PDF p.16), Ch. 3 p.42 (PDF p.54), Ch. 6 pp.93-95 and p.122 (PDF pp.105-107, 134), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 3rd ed. 2010), Ch. 1 p.9 (PDF p.15), Ch. 16 p.369 (PDF p.375), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/database/studynotes_friedland_estimating.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- resolves: F-001
- status: resolved
- note: Confirmed on the page this session: 1.1297, 4,338,000 and 4,598,300. Recomputed: 1.05^2.5 = 1.129726; 3,840,000 x 1.1297 = 4,338,048; 4,338,000 x 1.06 = 4,598,280.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- resolves: F-002
- status: resolved
- note: Werner Ch.6 p.122 (PDF p.134) re-read: 'calculating the ratio of calendar year paid ULAE to calendar year paid loss plus ALAE over several years ... The resulting ratio of ULAE to loss plus ALAE is then applied to loss plus ALAE that has been adjusted for extraordinary events, development, and trend.' Bullet now says exactly that.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- resolves: F-003
- status: resolved
- note: Werner Ch.6 p.94 (PDF p.106) re-read: removal of extraordinary events comes first ('Preliminary adjustments may involve removing extraordinary events ... and replacing them with a provision'), 'This text will not prescribe a specific order', and a catastrophe provision 'should be added to non-catastrophe losses that have already been trended and developed to ultimate'. Bullet now lists: remove shock and catastrophe losses -> develop -> trend -> restate for benefit/coverage changes -> add back the long-term provision -> load ULAE, and says Werner prescribes no single order beyond the catastrophe and ULAE placements (p.94; p.122, PDF p.134).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-09T19:04Z/2db6
- date: 2026-10-09
- status_set: verified
- confidence: medium
- checks_run: Loss & LAE ratio and LAE = ALAE + ULAE against Werner p.9 and p.121; ALAE/ULAE definitions against Werner p.42 and p.121; ALAE included with losses for development and trend against p.121; DCC/A&O replacing ALAE/ULAE in 1998 US reporting, and the in-house vs outside counsel inconsistency, against p.121; ULAE ratio against p.122; adjustment ordering and shock-loss provision against pp.94-96. Both examples recomputed before reading: 0.04 x 728,000 = 29,120, total 757,120, /1,200,000 = 63.09%, 0.631/0.65 - 1 = -2.9%, ALAE 78/650 = 12.0%; 3,000,000 x 1.28 = 3,840,000, x 1.05^2.5 = 4,338,149 (4,338,000 at the page's rounded 1.1297), x 1.06 = 4,598,300.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 1 p.9 (PDF p.21); Ch. 3 p.42 (PDF p.54); Ch. 6 pp.94-97 and 121-123 (PDF pp.106-109, 133-135), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: All three prior findings resolved (F-001 already applied). Confidence medium: the examples, and the 'typical of a liability line' remark (Werner p.122 says only that ALAE is not substantial for homeowners), are vault-authored.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-10T21:00Z/dv06
- date: 2026-10-10
- status_set: verified
- confidence: medium
- checks_run: Delta check: diffed from commit 9ba94d65c (run 2db6) to HEAD; additions are the 'Statutory accounting (SSAP No. 55)' bullet and tip/warning callouts. Recognition when the covered event occurs, liability for the unpaid amount: SSAP 55 ¶4. DCC 'include defense, litigation, and medical cost containment expenses, whether internal or external', items incl. surveillance, litigation management, attorney fees owing to a duty to defend, cost of experts: ¶6.c.i(a)-(g). AO: fees and expenses of adjusters and settling agents; attorney fees in the determination of coverage including litigation between the reporting entity and the policyholder: ¶6.c.ii(a), (c). Extra-contractual and bad-faith losses included in losses: ¶4. Traps: two-attorney split matches ¶6.c.i(f) vs ¶6.c.ii(c); DCC is not exactly ALAE matches Werner p.121 (prior pass).
- sources_checked: NAIC, Accounting Practices and Procedures Manual, as of March 2025, Part 1 (Indiana DOI copy), SSAP No. 55 ¶4, 6.c.i-ii incl. footnote 1 (PDF pp.362-363), sha256:a29e7223b53854eff1beb79c3fd6a969c54529d2dacc74510ea122a5c7b4ad13 — https://www.in.gov/idoi/files/INDAP25-Pt-1.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.1 p.9, Ch.3 p.42, Ch.6 pp.94-97, 121-123 (PDF pp.21, 54, 106-109, 133-135) — prior-pass source, re-fetched this run, hash unchanged, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Additions confirmed against SSAP No. 55; content checked in run 2db6 unchanged. Confidence stays medium for that pass's reasons.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: LAE = ALAE + ULAE and the two definitions against pp. 4, 42 and 121; ULAE ratio with loss plus ALAE in the denominator, and its use on loss plus ALAE already adjusted for extraordinary events, development and trend, against p. 122; a load on losses multiplying rather than adding against p. 9; no prescribed order and the placement of the catastrophe provision against p. 94; DCC and AO replacing ALAE and ULAE in statutory reporting against p. 121; recognition, DCC and AO items and bad-faith losses against SSAP No. 55 paragraphs 4 and 6.c. Recomputed: 29,120, 757,120, 63.1%, -2.9%; 3,000,000 x 1.28 = 3,840,000, x 1.05^2.5 = 4,338,149, x 1.06 = 4,598,438; 2,000,000 x 0.28 = 560,000. Links and figure resolve.
- sources_checked: NAIC, Accounting Practices and Procedures Manual, as of March 2025, Part 1 (Indiana DOI copy), SSAP No. 55 ¶4, 6.c.i-ii incl. footnote 1 (PDF pp.362-363), sha256:a29e7223b53854eff1beb79c3fd6a969c54529d2dacc74510ea122a5c7b4ad13 — https://www.in.gov/idoi/files/INDAP25-Pt-1.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 1 pp.3-4, 9 (PDF pp.15-16, 21); Ch. 3 p.42 (PDF p.54); Ch. 6 pp.94-97, 108-109, 121-123 (PDF pp.106-109, 120-121, 133-135), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: No issues. Both earlier sources reopened. Medium: the examples are the page's own.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: The split classification paragraphs against SSAP No. 55 paragraphs 4 and 6.c (PDF pp.362-363): DCC, AO, duty to defend, coverage disputes, and extra-contractual and bad-faith losses. ALAE, ULAE and the ULAE ratio against Werner & Modlin pp.121-122, order of adjustments against p.94. No wording changed. Read the edit and the whole page. Claims the edit did not touch rest on the earlier check (2027-01-02T02:21Z/1a50) and were not checked again.
- sources_checked: NAIC, Accounting Practices and Procedures Manual, as of March 2025, Part 1 (Indiana DOI copy), SSAP No. 55 ¶4, 6.c.i-ii incl. footnote 1 (PDF pp.362-363), sha256:a29e7223b53854eff1beb79c3fd6a969c54529d2dacc74510ea122a5c7b4ad13 — https://www.in.gov/idoi/files/INDAP25-Pt-1.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 1 pp.3-4, 9 (PDF pp.15-16, 21); Ch. 3 p.42 (PDF p.54); Ch. 6 pp.94-97, 108-109, 121-123 (PDF pp.106-109, 120-121, 133-135), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Werner & Modlin pp.3-4 and 108-109 were not reopened. Checked after an edit that split paragraphs or moved a condition into a formula.
