---
target: Concepts/Rate Regulation.md
created: 2026-12-25
---

## [F-001] The range of filing methods leaves out no file, and one claim needs a source
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:40Z/0e35
- date: 2026-12-25
- severity: nit
- status: open
- locus: Rate regulation in the United States
- claim: The states regulate property and casualty rates, not the federal government. Methods run from prior approval to use and file.
- evidence: The two sources cited don't speak of the federal government; 15 U.S.C. § 1012 does. The NAIC chart also has 'No File', which several states use for some lines.
- source_rank: 1
- proposed_action: Cite 15 U.S.C. § 1012 (the McCarran-Ferguson Act) in Sources, and write 'from prior approval to no filing at all'.
- applied: false
- fingerprint: 671cd7ea25d0

## [F-002] Ontario's auto rate standard isn't the U.S. three-part test
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:40Z/0e35
- date: 2026-12-25
- severity: major
- status: open
- locus: The opening, the statutory standard
- claim: The statutory standard across Canada, the same three-part test used in the United States, is that rates be not excessive, not inadequate and not unfairly discriminatory.
- evidence: FSRA's guidance quotes four grounds for refusing an Ontario auto rate: the classification system or rate isn't just and reasonable; the system isn't reasonably predictive of risk or doesn't distinguish fairly between risks; the rates would impair the insurer's solvency; or they are excessive in relation to its financial circumstances. No source is given for one standard across Canada.
- source_rank: 1
- proposed_action: Write: 'Each province sets its own test. In Ontario, FSRA must refuse an auto rate that is not just and reasonable, would impair the insurer's solvency or is excessive in relation to its finances, and a classification system that doesn't predict risk or distinguish fairly between risks.' Cite FSRA's guidance.
- applied: false
- fingerprint: 1a60ad975d62

## [F-003] The rest of the Canadian part names no source
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:40Z/0e35
- date: 2026-12-25
- severity: minor
- status: open
- locus: 'Regimes of rate regulation' and 'What a rate filing is judged on'
- claim: Most commercial and non-auto personal lines in Canada are use and file; what a filing is judged on; the effects of suppressed rates.
- evidence: The Sources section covers only the United States.
- source_rank: 2
- proposed_action: Cite a Canadian reading for the regimes table and the filing's contents, or cut what has none.
- applied: false
- fingerprint: 863993dc0a14

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:40Z/0e35
- date: 2026-12-25
- status_set: in_review
- checks_run: U.S. section read whole against the model law, the NAIC chart and 15 U.S.C. § 1012. Ontario's grounds for refusing an auto rate were read in FSRA's guidance.
- sources_checked: NAIC, Property and Casualty Model Rating Law (Prior Approval Version), GL-1780, sections 1 and 4, sha256:2ae77bc038564784874e25044d6b9b88d2dd4db1176ecb84269799bae5415bac — https://content.naic.org/sites/default/files/GL1780.pdf; NAIC, Rate Filing Methods chart PA-10, state rows and definitions, p.26, sha256:d479b50c6d65a7a81d2df71eb1e98e72cf2e12af706ec8355e5403b2aa1dad1f — https://content.naic.org/sites/default/files/model-law-chart-pa-10-rate-filing-methods-for-property-casualty-insurance-workers-comp-title.pdf; 15 U.S.C. § 1012, (a)-(b), sha256:535ac29a8bf43a413de01cd9bf4496970aff48d88a47c87cfbf296696012ef32 — https://www.law.cornell.edu/uscode/text/15/1012; FSRA, Automobile Insurance Rating and Underwriting Guidance, the grounds for refusing a rate, sha256:560426bb7ee1593fbdf1391c4ed305561f3184554fee2b9074d6adfd52d70125 — https://www.fsrao.ca/industry/auto-insurance/regulatory-framework/guidance-auto-insurance/automobile-insurance-rating-and-underwriting-guidance
- note: The U.S. section's facts are right. The page is in review because the standard it gives for all of Canada isn't Ontario's, and the rest of the Canadian part names no source.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:53Z/76b8
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The McCarran-Ferguson Act is cited, and the range now ends at no filing.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:53Z/76b8
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The page now gives Ontario's four grounds, which match section 3(5) of the Automobile Insurance Rate Stabilization Act, 2003, and keeps the three-part test to the U.S. section.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:53Z/76b8
- date: 2026-12-25
- resolves: F-003
- status: resolved
- note: The regimes, the filing's contents and the effect of low rates now name their sources, and each was read against them.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:53Z/76b8
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Whole page read. Ontario's four grounds and the 60 days were read in the Act's own text, the ban on unapproved rates in s.417(2) of the Insurance Act, and the banned rating elements in s.16 of Regulation 664. Alberta's report, p.195, says many insurers' reports confirmed significant losses from the 2019 rate cap. The example was recomputed: 7.4% and $5.92 million.
- sources_checked: Ontario, Automobile Insurance Rate Stabilization Act, 2003, section 3(1), (5) and (6), sha256:f9c40ed26298a8101f08dee4a270520a13036904d364aebb6b76f5f0730dcc01 — https://www.ontario.ca/laws/docs/03a09_e.doc; Ontario, Insurance Act, sections 410 and 417, sha256:0c74a6d1b0b16e041b47f39b392759c59df0a1be559a9aed9406d5fbd110663d — https://www.ontario.ca/laws/docs/90i08_e.doc; Ontario, Regulation 664, section 16, sha256:06f8f98ff55c7fb6822f882b13473c1c764246b881a741db56f2097efb764c22 — https://www.ontario.ca/laws/docs/900664_e.doc; FSCO, Private Passenger Automobile Filing Guidelines - Major, October 2016, pp.13-17, sha256:c2069298d69234c392d1fdb56795b12ad5d2a75331f3c8183045213e63b4c06e — https://www.casact.org/sites/default/files/2023-08/6C_FSRA_Private_Passenger_Auto_Filing_Major.PDF; FSCO, Technical Notes, October 2016, pp.3-7, sha256:b2ca7a6cdf4e19924f8f4dcb0e2890d723ba9ee3bcd31c31277e72a298f6d2a0 — https://www.casact.org/sites/default/files/2022-05/6C_FSCOTechNotes_102016.pdf; Alberta, Report on Fundamental Reform of the Alberta Automobile Insurance Compensation System, 2020, pp.30 and 195, sha256:2fb0e97ad65126b5f2bcd44abf9f1215a21f2240dc2be147e9df66f86e8a163e — https://www.casact.org/sites/default/files/2021-05/6C_Alberta_Auto_Reform.pdf; NAIC, Property and Casualty Model Rating Law (Prior Approval Version), GL-1780, sections 1 and 4, sha256:2ae77bc038564784874e25044d6b9b88d2dd4db1176ecb84269799bae5415bac — https://content.naic.org/sites/default/files/GL1780.pdf; NAIC, Rate Filing Methods chart PA-10, state rows and definitions, p.26, sha256:d479b50c6d65a7a81d2df71eb1e98e72cf2e12af706ec8355e5403b2aa1dad1f — https://content.naic.org/sites/default/files/model-law-chart-pa-10-rate-filing-methods-for-property-casualty-insurance-workers-comp-title.pdf; 15 U.S.C. § 1012, (a)-(b), sha256:535ac29a8bf43a413de01cd9bf4496970aff48d88a47c87cfbf296696012ef32 — https://www.law.cornell.edu/uscode/text/15/1012; FSRA, Automobile Insurance Rating and Underwriting Guidance, the grounds for refusing a rate, sha256:560426bb7ee1593fbdf1391c4ed305561f3184554fee2b9074d6adfd52d70125 — https://www.fsrao.ca/industry/auto-insurance/regulatory-framework/guidance-auto-insurance/automobile-insurance-rating-and-underwriting-guidance
- note: Supported. FSRA's newer guidance says it will retire the 2016 filing guidelines, but it had no effective date when read.
