---
target: Concepts/Rating Agency.md
created: 2026-12-25
---

## [F-001] The SEC sentence describes the rules of an earlier time
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:40Z/0e35
- date: 2026-12-25
- severity: minor
- status: open
- locus: Rating agencies in the United States, the paragraph on U.S. regulation
- claim: The Securities and Exchange Commission designates rating organizations whose ratings its rules can use.
- evidence: This is from the 2011 reading, p.1. Agencies now apply to the SEC for registration (15 U.S.C. § 78o-7(a)), and section 939A of the Dodd-Frank Act told each federal agency to replace references to credit ratings in its rules.
- source_rank: 1
- proposed_action: Write: 'The 2011 reading says the SEC designated some agencies as Nationally Recognized Statistical Rating Organizations, whose ratings its rules could use. The Dodd-Frank Act of 2010 told federal agencies to take credit ratings out of their rules.'
- applied: false
- fingerprint: 658933c5877a

## [F-002] Best's two groups need their date
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:40Z/0e35
- date: 2026-12-25
- severity: nit
- status: open
- locus: Rating agencies in the United States, second paragraph
- claim: Best divides insurers into two groups, secure and vulnerable.
- evidence: The reading that says so is from October 2011, p.18. Best's own current guide wasn't opened.
- source_rank: 2
- proposed_action: Start with 'In 2011, Best divided insurers into two groups', and use the past tense in the paragraph.
- applied: false
- fingerprint: 2cea1ff81197

## [F-003] The Canadian part names no source
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:40Z/0e35
- date: 2026-12-25
- severity: minor
- status: open
- locus: The opening to 'Ratings as an early warning'
- claim: The list of agencies in Canada, the four parts of a rating, many personal-lines insurers going unrated, BCAR against the MCT, and the A- threshold.
- evidence: The Sources section covers only the United States. The reading supports the early-warning section's opposite as well: on p.2 it says agencies react more slowly than markets.
- source_rank: 2
- proposed_action: Cite a source for each, or cut what has none. In 'Ratings as an early warning', drop 'often move before regulatory metrics deteriorate' unless a source says it.
- applied: false
- fingerprint: 0ac72f456bae

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:40Z/0e35
- date: 2026-12-25
- status_set: in_review
- checks_run: U.S. section read whole against the reading: the agencies' main work (p.1), over 90% rated and the five steps (p.3), the public rating after a refusal (p.3), the committee (p.5), subscriptions (p.6) and Best's two groups (p.18). The SEC sentence was also read against current law.
- sources_checked: Feldblum, Rating Agencies, CAS, October 3, 2011, pp.1-7 and 18, sha256:e204140e711073078e51af372c5dc0d749deebf8dd52a9470983fd83efbf424d — https://www.casact.org/sites/default/files/2021-03/6C_Feldblum.pdf; Public Law 111-203 (Dodd-Frank Act), sec. 939A, sha256:8460069ded90a39c98fffe52d169d021b91335cf0540138f30f9778084271466 — https://www.govinfo.gov/content/pkg/PLAW-111publ203/pdf/PLAW-111publ203.pdf; 15 U.S.C. § 78o-7, (a)(1), sha256:6bba5066be2cbb3ddd769fa2b92930aa2f47b3239332ff96a2cd5290385e3b8b — https://www.law.cornell.edu/uscode/text/15/78o-7
- note: The U.S. section follows the 2011 reading, but two of its facts need their date. The page isn't verified because the Canadian part names no source.
