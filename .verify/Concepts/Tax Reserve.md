---
target: Concepts/Tax Reserve.md
created: 2026-12-23
---

## [F-001] Interest rate loosely named
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- severity: minor
- status: open
- locus: table of contract types, obligations with no life contingency
- claim: The page said "the NAIC's interest rate".
- evidence: 26 U.S.C. 807(c) sets the rate at the highest rate or rates the NAIC permits. The table now says so.
- source_rank: 1
- applied: true
- fingerprint: b1d4b19eedab

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed on the page from the source named in the finding.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every statement and formula compared with the sources; every worked figure recomputed; objective and concept tags read against the text.
- sources_checked: 26 U.S.C. 807, subsections (c)–(f), sha256:892db7d04130f99d989cc4585743e28a8ff29b4ee3f6299ee1e28f38382a5831 — https://www.law.cornell.edu/uscode/text/26/807; 26 CFR 1.807-1, whole section, sha256:7bb84328112ad785eb6ba129a7d45259e2efad2ddaf0f2ca66a1adfe01e351e6 — https://www.law.cornell.edu/cfr/text/26/1.807-1; 26 CFR 1.807-4, whole section, sha256:8951e457735546725ff5163a9db8cb9f161a9d319dbad56afff278c82e143958 — https://www.law.cornell.edu/cfr/text/26/1.807-4; American Academy of Actuaries, FAQ on Certain Insurance Reserves for U.S. Taxable Income, December 2021, questions 6–12, 18, 19 and 22, pp. 6–15, sha256:b99d42c656e22645d51b1c25209a4d816e6396fdfb1f249087fc758f0ae979c2 — https://actuary.org/wp-content/uploads/2021/12/Tax_WG_FAQ2%20.pdf
