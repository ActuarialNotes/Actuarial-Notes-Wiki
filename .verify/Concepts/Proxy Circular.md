---
target: Concepts/Proxy Circular.md
created: 2026-12-25
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:37Z/3e95
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Each rule was read in the source, and every worked example was recalculated. See the open findings.
- sources_checked: Form 51-102F6, Statement of Executive Compensation, consolidation to June 30, 2015, sections 1.2, 1.3(6), 3.1, 5.1 and 6.1, sha256:5e58346dcd3b55f3cbc6da56ab7f9ef3afe1b93b5168fd2ccff7de8e8909c1a8 — https://www.osc.ca/sites/default/files/2020-09/rule_20150630_51-102f6_unofficial-consolidation.pdf; National Instrument 51-102, consolidation effective September 22, 2026, sections 9.1 and 9.3.1, sha256:5bfbd04f49bd9125aa09c998ff12749ad231fe096bf07e6c657e3f81341fa53d — https://asc.ca/-/media/ASC-Documents-part-1/Regulatory-Instruments/2026/09/6302928--51-102-NI-Consolidation-Eff-September-22-2026.pdf; Alberta Securities Commission, instrument page for National Instrument 51-102, which lists the June 30, 2015 consolidation of Form 51-102F6 as current, form sha256:51193327ece73643650de1f2e87a042c1214b8dc76b376145bcfda6b0057d0fe — https://asc.ca/securities-law-and-policy/regulatory-instruments/51-102

## [F-001] The June 30, 2015 consolidation is still the current one
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:37Z/3e95
- date: 2026-12-25
- severity: nit
- status: open
- locus: Whose pay is disclosed, last sentence
- claim: Later amendments are possible.
- evidence: The Alberta Securities Commission's page for National Instrument 51-102, read on December 25, 2026, lists the consolidation effective June 30, 2015 as the form's current version.
- source_rank: 1
- proposed_action: Replace the sentence with one that says the consolidation was still listed as current on that date.
- applied: false
- fingerprint: 3ad001d7e64d

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- run_id: 2026-12-25T21:40Z/chk3
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The sentence now says the consolidation was still listed as current on December 25, 2026. The commission's page, read again that day, lists it so.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-25T21:40Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: The changed sentence, against the commission's page. Both examples recalculated. The rest hasn't changed since the last pass.
- sources_checked: Alberta Securities Commission, instrument page for National Instrument 51-102, read December 25, 2026 — https://asc.ca/securities-law-and-policy/regulatory-instruments/51-102; Form 51-102F6, Statement of Executive Compensation, consolidation to June 30, 2015, sections 1.2, 1.3 and 3.1, sha256:5e58346dcd3b55f3cbc6da56ab7f9ef3afe1b93b5168fd2ccff7de8e8909c1a8 — https://www.osc.ca/sites/default/files/2020-09/rule_20150630_51-102f6_unofficial-consolidation.pdf
