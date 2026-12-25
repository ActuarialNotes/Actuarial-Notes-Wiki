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
