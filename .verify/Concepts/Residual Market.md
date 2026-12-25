---
target: Concepts/Residual Market.md
created: 2026-12-25
---

## [F-001] A workers compensation fact reads as if it covered every line
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:40Z/0e35
- date: 2026-12-25
- severity: nit
- status: open
- locus: The residual market in the United States, the paragraph after the table
- claim: Residual market rates are generally higher than voluntary rates, but the business still tends to lose money.
- evidence: The study note, p.11, says this of workers compensation only. Its 105% to 115% is NCCI's.
- source_rank: 2
- proposed_action: Start the paragraph 'In workers compensation, residual market rates are generally higher...'.
- applied: false
- fingerprint: 01c695ba4c42

## [F-002] The Canadian part names no source
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:40Z/0e35
- date: 2026-12-25
- severity: minor
- status: open
- locus: The opening, the table of two structures, and 'Size of the residual market'
- claim: Every licensed insurer shares the results in proportion to its voluntary market share under either structure; the facility and pool table; depopulation and its tools.
- evidence: The Sources section covers only the United States, and no Canadian reading is named.
- source_rank: 2
- proposed_action: Cite the Facility Association's plan of operation for the sharing and the table, or cut what has no source.
- applied: false
- fingerprint: b34359e956a2

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:40Z/0e35
- date: 2026-12-25
- status_set: in_review
- checks_run: U.S. section read whole against the study note: the auto mechanisms and Maryland's insurer (p.3), FAIR and windstorm plans (p.4), the two declinations, the three forms and the 105% to 115% combined ratio (p.11). The example was recomputed: $5 million and $0.3 million.
- sources_checked: Germani et al., Government Insurers Study Note, CAS, April 2017, pp.2-4 and 10-11, sha256:f3c3d4873705244ccbf7e7e59704f303073f91392d534a4b9e5fb7b9c0904d4f — https://www.casact.org/sites/default/files/2021-03/6C_Government_Insurers_Study_Note.pdf
- note: The U.S. section is supported, apart from one small wording issue. The page isn't verified because the Canadian part names no source.
