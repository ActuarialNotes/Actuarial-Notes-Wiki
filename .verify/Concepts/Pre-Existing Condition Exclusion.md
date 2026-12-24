---
target: Concepts/Pre-Existing Condition Exclusion.md
created: 2026-12-24
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: A real 90-day and 12-month clause, section 311, section 25(3)(a) and article 2417 read. The three cases and the periods checked by date; 4.5% and 12% recomputed.
- sources_checked: CUPE Local 399, group policy 813823, LTD limitations, item 5(a), sha256:43fe68978c6a7516717d5e228cfa127565c6ccd108c975df1a8dbde3e8006e78 — https://399.cupe.ca/wp-content/uploads/sites/45/2023/10/813823-Policy-1.pdf; Ontario, Insurance Act, R.S.O. 1990, c. I.8, section 311, sha256:0c74a6d1b0b16e041b47f39b392759c59df0a1be559a9aed9406d5fbd110663d — https://www.ontario.ca/laws/docs/90i08_e.doc; Ontario, Human Rights Code, R.S.O. 1990, c. H.19, section 25(3), sha256:01fcac0bc6651c6f6105b89d6613e440fa278c78e3f66675ddcece62982a4f9c — https://www.ontario.ca/laws/docs/90h19_e.doc; Civil Code of Québec, articles 2416 and 2417, sha256:d3a3c4b5e6bfdba7e2ffec3755de4631fd518255dce8d767e4ce869b4266d8e4 — https://ccq.lexum.com/w/ccq/en

## [F-001] The Québec rule for conditions not disclosed is missing
- entry_type: finding
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- severity: minor
- status: open
- locus: Legal limits in Canada, last paragraph
- claim: In Québec, article 2417 protects a condition disclosed in the application.
- evidence: Article 2417 has a second paragraph: except for fraud, a general clause can't exclude a condition that wasn't disclosed unless it appears within the first two years of the insurance.
- proposed_action: Add that rule. Group members usually make no disclosure, so it is the one that applies to them.
- applied: false
- fingerprint: a0c89cb75016
