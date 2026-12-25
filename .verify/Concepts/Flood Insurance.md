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
