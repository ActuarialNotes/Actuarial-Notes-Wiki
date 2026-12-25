---
target: Concepts/Qualification Standard.md
created: 2026-12-25
---

## [F-001] The 3% audit rate has no source
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- severity: minor
- status: open
- locus: Continuing professional development
- claim: Around 3% of filers are audited each year
- evidence: The CPD pages on the CIA site give the hours, the module, the statement, the remedy plan and the 100 dollar fee. They mention the audit, but no rate was found.
- source_rank: 1
- proposed_action: Cite where the 3% is stated, or write "a sample of filers is audited".
- applied: false
- fingerprint: f00e06176a33

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: 80 hours, 30 guided, the module, statement, remedy plan, fee and suspension agree. Every worked figure was recomputed in code and agrees.
- sources_checked: CIA, Frequently Asked CPD Questions, questions 1 to 31, sha256:418b1426ddf03de37f1a4cbbaba6b025f44b2ede10eda732e13300ac9409535b — https://www.cia-ica.ca/being-a-member/professional-development-for-actuaries/frequently-asked-cpd-questions/; CIA, Rules of Professional Conduct (January 2024, document 223164), Rule 2, sha256:dd0493d6eee5c5ffdd9300cced40dc61cab40dcd855d59ea9e69f393a36ee424 — https://www.cia-ica.ca/publications/223164e/

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The 3% rate is gone. The new sentence matches questions 3, 9 and 23 of the CPD page: a member must be able to support the activities recorded if asked to in an audit.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a second agent of the sentence on audits. The rest is unchanged since the last pass.
- sources_checked: CIA, Frequently Asked CPD Questions, questions 1 to 31, sha256:418b1426ddf03de37f1a4cbbaba6b025f44b2ede10eda732e13300ac9409535b — https://www.cia-ica.ca/being-a-member/professional-development-for-actuaries/frequently-asked-cpd-questions/; CIA, Rules of Professional Conduct (January 2024, document 223164), Rule 2, sha256:dd0493d6eee5c5ffdd9300cced40dc61cab40dcd855d59ea9e69f393a36ee424 — https://www.cia-ica.ca/publications/223164e/
