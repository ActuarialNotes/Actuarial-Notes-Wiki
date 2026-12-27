---
target: Concepts/Flood Insurance.md
created: 2026-12-25
---

## [F-001] The section leaves out the policies FEMA sells itself
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:40Z/0e35
- date: 2026-12-25
- severity: nit
- status: open
- locus: Flood insurance in the United States, 'Who sells it'
- claim: Under the Write Your Own program, private insurers sell and service the policy in their own names.
- evidence: FEMA says the program is delivered by a network of more than 47 insurance companies and the NFIP Direct.
- source_rank: 1
- proposed_action: Add: 'FEMA also sells it through NFIP Direct.'
- applied: false
- fingerprint: 5926caede00d

## [F-002] Three Canadian parts name no source
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:40Z/0e35
- date: 2026-12-25
- severity: minor
- status: open
- locus: The opening; 'Why flood was uninsurable'; 'Pricing flood risk'; 'The residual gap'
- claim: Until roughly 2015 residential overland flood was uninsurable in Canada and was excluded from every homeowner policy; the three conditions; OSFI's treatment of flood; the land-use argument.
- evidence: IBC says only that overland flood cover was largely unavailable before 2013, and before 2015 in its summary. It doesn't say flood was uninsurable or excluded from every policy. The other parts cite nothing.
- source_rank: 2
- proposed_action: In the opening write 'Until about 2015, overland flood insurance was largely unavailable to Canadian homeowners (IBC, 2026).' Give the other parts a source, or cut what has none.
- applied: false
- fingerprint: a31b76f779a3

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:40Z/0e35
- date: 2026-12-25
- status_set: in_review
- checks_run: U.S. section read whole against each source: the purchase rule, the $250,000 and $100,000 limits, land use, Write Your Own, April 2023, the 18% cap and the 2017 study note. The example was recomputed: $250,000 + $60,000 = $310,000, with $40,000 left. In the Canadian part, the IBC figures and the Task Force's threshold, caps, levies, coverage and funding order were read in the two reports.
- sources_checked: 42 U.S.C. § 4001, (a), sha256:6d208e52ed4d37aef864f00ba5d3c9ca58b26bb3e831eb217893c8ad763508ce — https://www.law.cornell.edu/uscode/text/42/4001; 42 U.S.C. § 4012a, (b)(1), sha256:da8fca173dc2d1a029dd64f2c6ecf752eaf5f7128c00d7d8257a6961bca6a404 — https://www.law.cornell.edu/uscode/text/42/4012a; 42 U.S.C. § 4013, (b)(2)-(3), sha256:d6152f2ae411c137243b2e73de82a66db648689f3ba922f86f8496bddab99cfd — https://www.law.cornell.edu/uscode/text/42/4013; 42 U.S.C. § 4015, (e), sha256:5f34227a4d25c64429936fe22500be214f81f94fc27c35423878ee2987fb9e31 — https://www.law.cornell.edu/uscode/text/42/4015; 42 U.S.C. § 4022, (a)(1), sha256:af826afdca8f1d42e5cbc1aa7e04852131a029f859d82c1f278e81f19e4343be — https://www.law.cornell.edu/uscode/text/42/4022; FEMA, Flood Insurance, whole page, sha256:8e0e72db8827a1ca76831b998572099ee0c199e77bc81c4023eb20ec6c54dacd — https://www.fema.gov/flood-insurance; FEMA, Work with the National Flood Insurance Program, Write-Your-Own Program, sha256:811ce721cf9684de4999ddd4a07907d189caaa501ea5ccc94ab508c004d6e5a7 — https://www.fema.gov/flood-insurance/work-with-nfip; FEMA, NFIP's Pricing Approach, Phases I to III and statutory limits, sha256:57ba6f0ee663d35b75ec44b4449c85d5cd304e1b9ee7b5076d52193160e9fd64 — https://www.fema.gov/flood-insurance/risk-rating; Germani et al., Government Insurers Study Note, CAS, April 2017, p.5, sha256:f3c3d4873705244ccbf7e7e59704f303073f91392d534a4b9e5fb7b9c0904d4f — https://www.casact.org/sites/default/files/2021-03/6C_Government_Insurers_Study_Note.pdf; IBC, The State of the Flood Insurance Market in Canada, July 2026, pp.3, 6-8, sha256:062134a9c208eadf2e851f3de58e66c142c75f42991228ef9a0583eb3030c184 — https://a.storyblok.com/f/339220/x/f5b2130423/the-state-of-the-flood-insurance-market-in-canada-july-2026.pdf; Task Force on Flood Insurance and Relocation, Adapting to Rising Flood Risk, 2022, chapter 6, Tables 3-6, sha256:69d3b4e1aee9e627d536ab3740c213db155bd497eeec12c810f7e5732ba8c5b1 — https://www.publicsafety.gc.ca/cnt/rsrcs/pblctns/dptng-rsng-fld-rsk-2022/index-en.aspx
- note: The U.S. section is supported, apart from one small wording issue. The page isn't verified because three older Canadian parts name no source.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:53Z/76b8
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: NFIP Direct is now named.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:53Z/76b8
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The opening now follows IBC's words, and the other parts were rewritten from the IBC report, the Task Force report and the Academy's paper. Each was read against its pages.

## [F-003] Adverse selection isn't one of the reasons IBC gives
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:53Z/76b8
- date: 2026-12-25
- severity: nit
- status: open
- locus: Why flood was hard to insure, item 3
- claim: Three features made overland flood hard to insure privately: data, correlation and adverse selection.
- evidence: IBC, p.7, gives limited mapping, too little loss data and trouble pricing single properties. The Academy's paper supports correlation. No cited page gives adverse selection as a reason in Canada, though the pricing example shows how it would arise.
- source_rank: 3
- proposed_action: Write 'Data was the reason IBC gives. Two features of flood add to it:' and list correlation and adverse selection after it.
- applied: false
- fingerprint: 27d3f85145b1

## [F-004] The IBC pages listed stop short of the ones used
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:53Z/76b8
- date: 2026-12-25
- severity: nit
- status: open
- locus: Sources
- claim: pp. 3 to 9
- evidence: The 2024 Flood Survey's definition is on p.14 and IBC's position on a public program is on pp.12-13.
- source_rank: 2
- proposed_action: Write 'pp. 3 to 9 and 12 to 14'.
- applied: false
- fingerprint: 43026ffc5bad

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:53Z/76b8
- date: 2026-12-25
- status_set: verified
- checks_run: Whole page read. The Canadian parts were read against the IBC report, the Task Force report and the Academy's paper. Both examples were recomputed: the average premium is $506, 25.3 times zone 3's expected loss and 1/15.8 of zone 1's. The U.S. section was checked on 2026-12-25 and has changed only by naming NFIP Direct.
- sources_checked: IBC, The State of the Flood Insurance Market in Canada, July 2026, pp.3, 6-9 and 12-14, sha256:062134a9c208eadf2e851f3de58e66c142c75f42991228ef9a0583eb3030c184 — https://a.storyblok.com/f/339220/x/f5b2130423/the-state-of-the-flood-insurance-market-in-canada-july-2026.pdf; Task Force on Flood Insurance and Relocation, Adapting to Rising Flood Risk, 2022, pp.15, 26, 35, 56 and 62-67, sha256:d09fe1c8c934c8d821b412cdf382b87fb003f0dde2e8687eb5ffb3ee869ebb42 — https://www.casact.org/sites/default/files/2023-05/6C_Insurance_Bureau_of_Canada_Adapting_to_Rising_Flood_Risks.pdf; American Academy of Actuaries, Uses of Catastrophe Model Output, 2018, printed pp.1-3, 11-12, 26 and 30-32, sha256:66a8390a3fa24c93d203b0dec3227811a8dcd15c3cf9c8a49459bf9265260bd6 — https://www.actuary.org/sites/default/files/files/publications/Catastrophe_Modeling_Monograph_07.25.2018.pdf; 42 U.S.C. § 4001, (a), sha256:6d208e52ed4d37aef864f00ba5d3c9ca58b26bb3e831eb217893c8ad763508ce — https://www.law.cornell.edu/uscode/text/42/4001; 42 U.S.C. § 4012a, (b)(1), sha256:da8fca173dc2d1a029dd64f2c6ecf752eaf5f7128c00d7d8257a6961bca6a404 — https://www.law.cornell.edu/uscode/text/42/4012a; 42 U.S.C. § 4013, (b)(2)-(3), sha256:d6152f2ae411c137243b2e73de82a66db648689f3ba922f86f8496bddab99cfd — https://www.law.cornell.edu/uscode/text/42/4013; 42 U.S.C. § 4015, (e), sha256:5f34227a4d25c64429936fe22500be214f81f94fc27c35423878ee2987fb9e31 — https://www.law.cornell.edu/uscode/text/42/4015; 42 U.S.C. § 4022, (a)(1), sha256:af826afdca8f1d42e5cbc1aa7e04852131a029f859d82c1f278e81f19e4343be — https://www.law.cornell.edu/uscode/text/42/4022; FEMA, Flood Insurance, whole page, sha256:8e0e72db8827a1ca76831b998572099ee0c199e77bc81c4023eb20ec6c54dacd — https://www.fema.gov/flood-insurance; FEMA, Work with the National Flood Insurance Program, Write-Your-Own Program, sha256:811ce721cf9684de4999ddd4a07907d189caaa501ea5ccc94ab508c004d6e5a7 — https://www.fema.gov/flood-insurance/work-with-nfip; FEMA, NFIP's Pricing Approach, Phases I to III and statutory limits, sha256:57ba6f0ee663d35b75ec44b4449c85d5cd304e1b9ee7b5076d52193160e9fd64 — https://www.fema.gov/flood-insurance/risk-rating; Germani et al., Government Insurers Study Note, CAS, April 2017, p.5, sha256:f3c3d4873705244ccbf7e7e59704f303073f91392d534a4b9e5fb7b9c0904d4f — https://www.casact.org/sites/default/files/2021-03/6C_Government_Insurers_Study_Note.pdf; Task Force on Flood Insurance and Relocation, Adapting to Rising Flood Risk, 2022, chapter 6, Tables 3-6, sha256:69d3b4e1aee9e627d536ab3740c213db155bd497eeec12c810f7e5732ba8c5b1 — https://www.publicsafety.gc.ca/cnt/rsrcs/pblctns/dptng-rsng-fld-rsk-2022/index-en.aspx
- note: Supported. That zone 3 homeowners have little reason to buy is the example's own reasoning, and follows from paying 25 times their expected loss.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:53Z/76b8
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Whole page read. The Canadian parts were read against the IBC report, the Task Force report and the Academy's paper. Both examples were recomputed: the average premium is $506, 25.3 times zone 3's expected loss and 1/15.8 of zone 1's. The U.S. section was checked on 2026-12-25 and has changed only by naming NFIP Direct.
- sources_checked: IBC, The State of the Flood Insurance Market in Canada, July 2026, pp.3, 6-9 and 12-14, sha256:062134a9c208eadf2e851f3de58e66c142c75f42991228ef9a0583eb3030c184 — https://a.storyblok.com/f/339220/x/f5b2130423/the-state-of-the-flood-insurance-market-in-canada-july-2026.pdf; Task Force on Flood Insurance and Relocation, Adapting to Rising Flood Risk, 2022, pp.15, 26, 35, 56 and 62-67, sha256:d09fe1c8c934c8d821b412cdf382b87fb003f0dde2e8687eb5ffb3ee869ebb42 — https://www.casact.org/sites/default/files/2023-05/6C_Insurance_Bureau_of_Canada_Adapting_to_Rising_Flood_Risks.pdf; American Academy of Actuaries, Uses of Catastrophe Model Output, 2018, printed pp.1-3, 11-12, 26 and 30-32, sha256:66a8390a3fa24c93d203b0dec3227811a8dcd15c3cf9c8a49459bf9265260bd6 — https://www.actuary.org/sites/default/files/files/publications/Catastrophe_Modeling_Monograph_07.25.2018.pdf; 42 U.S.C. § 4001, (a), sha256:6d208e52ed4d37aef864f00ba5d3c9ca58b26bb3e831eb217893c8ad763508ce — https://www.law.cornell.edu/uscode/text/42/4001; 42 U.S.C. § 4012a, (b)(1), sha256:da8fca173dc2d1a029dd64f2c6ecf752eaf5f7128c00d7d8257a6961bca6a404 — https://www.law.cornell.edu/uscode/text/42/4012a; 42 U.S.C. § 4013, (b)(2)-(3), sha256:d6152f2ae411c137243b2e73de82a66db648689f3ba922f86f8496bddab99cfd — https://www.law.cornell.edu/uscode/text/42/4013; 42 U.S.C. § 4015, (e), sha256:5f34227a4d25c64429936fe22500be214f81f94fc27c35423878ee2987fb9e31 — https://www.law.cornell.edu/uscode/text/42/4015; 42 U.S.C. § 4022, (a)(1), sha256:af826afdca8f1d42e5cbc1aa7e04852131a029f859d82c1f278e81f19e4343be — https://www.law.cornell.edu/uscode/text/42/4022; FEMA, Flood Insurance, whole page, sha256:8e0e72db8827a1ca76831b998572099ee0c199e77bc81c4023eb20ec6c54dacd — https://www.fema.gov/flood-insurance; FEMA, Work with the National Flood Insurance Program, Write-Your-Own Program, sha256:811ce721cf9684de4999ddd4a07907d189caaa501ea5ccc94ab508c004d6e5a7 — https://www.fema.gov/flood-insurance/work-with-nfip; FEMA, NFIP's Pricing Approach, Phases I to III and statutory limits, sha256:57ba6f0ee663d35b75ec44b4449c85d5cd304e1b9ee7b5076d52193160e9fd64 — https://www.fema.gov/flood-insurance/risk-rating; Germani et al., Government Insurers Study Note, CAS, April 2017, p.5, sha256:f3c3d4873705244ccbf7e7e59704f303073f91392d534a4b9e5fb7b9c0904d4f — https://www.casact.org/sites/default/files/2021-03/6C_Government_Insurers_Study_Note.pdf; Task Force on Flood Insurance and Relocation, Adapting to Rising Flood Risk, 2022, chapter 6, Tables 3-6, sha256:69d3b4e1aee9e627d536ab3740c213db155bd497eeec12c810f7e5732ba8c5b1 — https://www.publicsafety.gc.ca/cnt/rsrcs/pblctns/dptng-rsng-fld-rsk-2022/index-en.aspx
- note: Supported. That zone 3 homeowners have little reason to buy is the example's own reasoning, and follows from paying 25 times their expected loss.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:55Z/187c
- date: 2026-12-25
- resolves: F-003
- status: resolved
- note: The page now gives data as IBC's reason, with correlation and adverse selection as features that add to it.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:55Z/187c
- date: 2026-12-25
- resolves: F-004
- status: resolved
- note: Pages 12 to 14 were added.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:55Z/187c
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck of the changed text. The rewritten reasons were read against IBC's report, p.7, and the Academy's paper, printed pp.26 and 30. The rest of the page is unchanged since the whole-page check in run 2026-12-25T22:53Z/76b8.
- sources_checked: IBC, The State of the Flood Insurance Market in Canada, July 2026, pp.3, 6-9 and 12-14, sha256:062134a9c208eadf2e851f3de58e66c142c75f42991228ef9a0583eb3030c184 — https://a.storyblok.com/f/339220/x/f5b2130423/the-state-of-the-flood-insurance-market-in-canada-july-2026.pdf; Task Force on Flood Insurance and Relocation, Adapting to Rising Flood Risk, 2022, pp.15, 26, 35, 56 and 62-67, sha256:d09fe1c8c934c8d821b412cdf382b87fb003f0dde2e8687eb5ffb3ee869ebb42 — https://www.casact.org/sites/default/files/2023-05/6C_Insurance_Bureau_of_Canada_Adapting_to_Rising_Flood_Risks.pdf; American Academy of Actuaries, Uses of Catastrophe Model Output, 2018, printed pp.1-3, 11-12, 26 and 30-32, sha256:66a8390a3fa24c93d203b0dec3227811a8dcd15c3cf9c8a49459bf9265260bd6 — https://www.actuary.org/sites/default/files/files/publications/Catastrophe_Modeling_Monograph_07.25.2018.pdf; 42 U.S.C. § 4001, (a), sha256:6d208e52ed4d37aef864f00ba5d3c9ca58b26bb3e831eb217893c8ad763508ce — https://www.law.cornell.edu/uscode/text/42/4001; 42 U.S.C. § 4012a, (b)(1), sha256:da8fca173dc2d1a029dd64f2c6ecf752eaf5f7128c00d7d8257a6961bca6a404 — https://www.law.cornell.edu/uscode/text/42/4012a; 42 U.S.C. § 4013, (b)(2)-(3), sha256:d6152f2ae411c137243b2e73de82a66db648689f3ba922f86f8496bddab99cfd — https://www.law.cornell.edu/uscode/text/42/4013; 42 U.S.C. § 4015, (e), sha256:5f34227a4d25c64429936fe22500be214f81f94fc27c35423878ee2987fb9e31 — https://www.law.cornell.edu/uscode/text/42/4015; 42 U.S.C. § 4022, (a)(1), sha256:af826afdca8f1d42e5cbc1aa7e04852131a029f859d82c1f278e81f19e4343be — https://www.law.cornell.edu/uscode/text/42/4022; FEMA, Flood Insurance, whole page, sha256:8e0e72db8827a1ca76831b998572099ee0c199e77bc81c4023eb20ec6c54dacd — https://www.fema.gov/flood-insurance; FEMA, Work with the National Flood Insurance Program, Write-Your-Own Program, sha256:811ce721cf9684de4999ddd4a07907d189caaa501ea5ccc94ab508c004d6e5a7 — https://www.fema.gov/flood-insurance/work-with-nfip; FEMA, NFIP's Pricing Approach, Phases I to III and statutory limits, sha256:57ba6f0ee663d35b75ec44b4449c85d5cd304e1b9ee7b5076d52193160e9fd64 — https://www.fema.gov/flood-insurance/risk-rating; Germani et al., Government Insurers Study Note, CAS, April 2017, p.5, sha256:f3c3d4873705244ccbf7e7e59704f303073f91392d534a4b9e5fb7b9c0904d4f — https://www.casact.org/sites/default/files/2021-03/6C_Government_Insurers_Study_Note.pdf; Task Force on Flood Insurance and Relocation, Adapting to Rising Flood Risk, 2022, chapter 6, Tables 3-6, sha256:69d3b4e1aee9e627d536ab3740c213db155bd497eeec12c810f7e5732ba8c5b1 — https://www.publicsafety.gc.ca/cnt/rsrcs/pblctns/dptng-rsng-fld-rsk-2022/index-en.aspx
- note: Supported, with nothing open.
