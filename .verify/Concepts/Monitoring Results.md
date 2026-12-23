---
target: Concepts/Monitoring Results.md
created: 2026-12-23
---

## [F-001] A large loss leaves the IBNR unchanged, not the whole estimate
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T00:56Z/87ac
- date: 2026-12-23
- severity: minor
- status: open
- locus: Possible causes, table, first row
- claim: For a random fluctuation such as one large loss, the response is "Keep the estimate and continue monitoring".
- evidence: Friedland, Estimating Unpaid Claims, Ch. 15, printed p.353, quotes Hugh White: "Leave the bulk reserve at the same percentage level of expected losses (because you sense a random fluctuation such as a large loss)". Bulk reserve there means IBNR. Ch. 7, printed p.96, says an unusual large claim "should not distort an insurer's estimate of IBNR". The ultimate is reported claims plus IBNR, so with the IBNR kept, the large loss raises the ultimate estimate for its accident year. "Keep the estimate" can be read as keeping the ultimate.
- source_rank: 2
- proposed_action: Change "Keep the estimate" to "Keep the IBNR estimate", or say that the large loss itself is added.
- applied: false
- fingerprint: eb881d75f551

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T00:56Z/87ac
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: three steps of monitoring; uses of actual versus expected; the statement on growing exposures; frequency and severity split re-derived and both terms recomputed (500,000 + 220,000 = 720,000); each row of the causes table; same-sign differences against calendar year effects; payment system example; wiki links; shape_check
- sources_checked: SOA, Fundamentals of Actuarial Practice (FAP): Module Objectives (2020), Monitoring Results, Sections 1-4, pp.17-18, sha256:e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Introduction to Part 2, printed p.27; Ch. 4, printed pp.44-47; Ch. 7, printed pp.96-97; Ch. 8, printed p.133; Ch. 13, printed p.288; Ch. 15, printed pp.350-353, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/database/studynotes_friedland_estimating.pdf; Venter, Testing the Assumptions of Age-to-Age Factors (PCAS 1998), implication 6 on high or low diagonals, sha256:58523222aa33f1b8c82455818e8c2da1b8f24aee7d83badf8c88d2f71a638dcb — https://www.casact.org/sites/default/files/2021-03/7_Venter_Factors.pdf
- note: Growing exposures: Friedland p.351 says the actuary must add the effect of the current period's exposure change to the unpaid claim estimate, on top of changes for historical periods. More exposures bring more claims not yet reported, so the statement holds with other things equal. The four accident years moving together is a calendar year effect, as in Venter's high or low diagonals. The syllabus reading for this topic (Friedland, Fundamentals of General Insurance Actuarial Analysis, 2022, Chapter 37) is sold and was not read, so confidence is medium.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T00:58Z/e09a
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The response is now "Keep the IBNR, add the loss itself, and continue monitoring". This agrees with Friedland, Ch. 15, printed p.353, and Ch. 7, printed p.96.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T00:58Z/e09a
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: the changed table row against Friedland printed pp.96 and 353; the new IBNR link; the rest of the page unchanged since the last pass; shape_check
- sources_checked: SOA, Fundamentals of Actuarial Practice (FAP): Module Objectives (2020), Monitoring Results, Sections 1-4, pp.17-18, sha256:e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Introduction to Part 2, printed p.27; Ch. 4, printed pp.44-47; Ch. 7, printed pp.96-97; Ch. 8, printed p.133; Ch. 13, printed p.288; Ch. 15, printed pp.350-353, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/database/studynotes_friedland_estimating.pdf; Venter, Testing the Assumptions of Age-to-Age Factors (PCAS 1998), implication 6 on high or low diagonals, sha256:58523222aa33f1b8c82455818e8c2da1b8f24aee7d83badf8c88d2f71a638dcb — https://www.casact.org/sites/default/files/2021-03/7_Venter_Factors.pdf
- note: With the IBNR kept and the loss added, the ultimate rises by the loss, which is what the source implies. The syllabus reading (Friedland, Fundamentals of General Insurance Actuarial Analysis, 2022, Chapter 37) is sold and was not read, so confidence is medium.
