---
target: Concepts/Expenses.md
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
- sources_checked: Fisher, McTaggart, Petker & Pettingell, Individual Risk Rating (CAS Study Note, v3 Oct 2019), Ch.2 §3, PDF pp.22-26, sha256:3182cd5d8ebccc92be67a246e61a527acda5b304b823448d99f8a2546ca07b81 — https://www.casact.org/sites/default/files/2021-03/8_Fisher_et_al.pdf; Werner & Modlin, Basic Ratemaking, 5th ed. (CAS, 2016), Ch.15 retrospective rating, PDF p.319, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Bahnemann, Distributions for Actuaries, CAS Monograph 2 (2015), Ch.6, PDF pp.174-176, sha256:d4d172f9646852ab018ae3f0df95e5fbdbfabda4db55d6d4596977ed2eaa3ef8 — https://www.casact.org/sites/default/files/2021-03/8_Bahnemann.pdf
- note: Fisher Ch.2 §3: retro premium (B + cL) x T; B carries fixed expenses, excess charges, net insurance charge, profit; c carries loss-varying expenses (LAE, loss-based assessments); T = 1/(1 - tax rate) for premium taxes and assessments; expense portion of B = e - (c-1)E with e including LAE, excluding taxes, reflecting the premium discount (expenses a lower percentage for large accounts) (PDF pp.22-26). Werner Ch.15 basic premium formula (PDF p.319). Bahnemann Ch.6: ALAE vs ULAE, fixed and variable expense loading (PDF pp.174-176). Examples recomputed: BP 104,600, R 396,138, LAE 30,000 vs 39,000, tax 11,538, E[R] 448,050 = (e+E)T; 23.0% vs 15.08%, 39,600.

## [F-001] SOA life/health sense of expenses not covered or checked
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-17T23:22Z/5d3a
- date: 2026-10-17
- severity: minor
- status: open
- locus: definition and Components bullet
- claim: Expenses are LAE plus underwriting expense (commissions, other acquisition, general expenses, premium taxes).
- evidence: The page is linked from Exam FAM, ALTAM, CP-321 and GI-101 as well as Exam 8. Its definition is the P&C one (Fisher Ch.2; Bahnemann Ch.6). In SOA life contingencies (ALTAM) expenses are modelled as initial, renewal and claim (settlement) expenses in gross-premium policy values, a usage the page does not mention; those exams' readings were not read this run. Flagged per the CAS/SOA usage rule, not reconciled.
- source_rank: 4
- proposed_action: Decide whether the page should note the life-contingencies sense or the SOA links should point elsewhere; check in an SOA pass.
- applied: false
- fingerprint: 37579b5c6876

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T12:18Z/81e2
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: delta of commit c7887a25 only (the 'Loading a premium' bullet); older text verified 2026-10-17 against Fisher et al. and Werner & Modlin, unchanged; open F-001 untouched
- sources_checked: Bahnemann, Distributions for Actuaries, CAS Monograph 2 (2015), §6.1 eqs.6.1-6.7, PDF pp.175-176; Example 6.3 and ILF eq.6.15 with ALAE factor (1+u), PDF p.179, sha256:d4d172f9646852ab018ae3f0df95e5fbdbfabda4db55d6d4596977ed2eaa3ef8 — https://www.casact.org/sites/default/files/2021-03/8_Bahnemann.pdf
- note: P = m(p+f)/(1-v) is Bahnemann eq.6.5 with v = variable expenses plus profit and risk loads as a fraction of premium (p.176) and f fixed expense per exposure; loss-cost multiplier 1/(1-v) is eq.6.6. Bahnemann p.175: general expenses include commission, taxes and fees, so the words version is a faithful restatement. LAE in the numerator: Example 6.3 (p.179) loads ALAE at 20% of indemnity as E[X;l](1.20) inside the severity while variable expenses (35% of premium) divide; the page's sentence restates that, and the writer's flag on it is cleared. Profit zero or negative in anticipation of investment income is p.175 verbatim; that a negative load lowers v, enlarges 1-v and lowers P follows from eq.6.5. No question numbers on the page.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:50Z/ea40
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The page now has a section on expenses in life insurance pricing (per policy, per $1,000 and percentage of premium, first year and renewal) and one on marginal expense.

## [F-002] The source of the marginal expense section is not named
- entry_type: finding
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:50Z/ea40
- date: 2026-12-24
- severity: minor
- status: open
- locus: Marginal expense
- claim: This is the treatment used in macro pricing
- evidence: The section agrees with Chalke, Macro Pricing, on marginal expense, overhead and why allocated overhead is left out. The page links to the Macro Pricing page and does not name the paper.
- proposed_action: Name Chalke and link the paper, as other pages in this set do.
- applied: false
- fingerprint: 2020609d52b8

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:50Z/ea40
- date: 2026-12-24
- status_set: verified
- confidence: medium
- checks_run: Life section read against the SOA exam table of expenses per policy, per 1,000 and as a percentage of premium; marginal expense against Chalke; all three examples recomputed. The older text was compared with the version last verified: it was rearranged, and what changed was read against the sources listed.
- sources_checked: Chalke, Macro Pricing: A Comprehensive Product Development Process, marginal expense and overhead sections, sha256:53426cad8090294ecc7ba18b6f8c7d678340c4cc5b92bec9e12ea938329f5319 — https://www.soa.org/globalassets/assets/files/edu/edu-2012-c16-1.pdf; SOA ILA 201U curated past exam questions, Q3 (Spring 2023), pp. 60-61, table of expenses, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; SOA ILA 101 curated past exam solutions, PDF pp. 85-86, 95-96, 142, 294-295, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf; Bahnemann, Distributions for Actuaries (2015), section 6.1, sha256:d4d172f9646852ab018ae3f0df95e5fbdbfabda4db55d6d4596977ed2eaa3ef8 — https://www.casact.org/sites/default/files/2021-03/8_Bahnemann.pdf

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The rest of the page was already checked and hasn't changed; the new section was read against the source and its example recomputed. 917 and 830 an employee agree.
- sources_checked: Werner & Modlin, Basic Ratemaking, chapters 7 and 8, fixed and variable expenses in a premium, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; CIA, educational note 226088, Valuation of Group Life and Health Policy Liabilities, sections 3, 4.6 and 8.1, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430; Chalke, Macro Pricing: A Comprehensive Product Development Process, marginal expense and overhead sections, sha256:53426cad8090294ecc7ba18b6f8c7d678340c4cc5b92bec9e12ea938329f5319 — https://www.soa.org/globalassets/assets/files/edu/edu-2012-c16-1.pdf; SOA ILA 201U curated past exam questions, Q3 (Spring 2023), pp. 60-61, table of expenses, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf; SOA ILA 101 curated past exam solutions, PDF pp. 85-86, 95-96, 142, 294-295, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf; Bahnemann, Distributions for Actuaries (2015), section 6.1, sha256:d4d172f9646852ab018ae3f0df95e5fbdbfabda4db55d6d4596977ed2eaa3ef8 — https://www.casact.org/sites/default/files/2021-03/8_Bahnemann.pdf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: The section now names Chalke's paper and links to it.
