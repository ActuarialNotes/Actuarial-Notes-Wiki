---
target: Concepts/Surety Bond.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: both dollar thresholds read in the statute and in the FAR of 15 December 2026; bond definitions read in FAR 28.001; example recomputed in code; IFRS 17 B26(f) read; every link opened
- sources_checked: Travelers, Understanding the Three Parties in a Surety Contract, whole article — https://www.travelers.com/resources/business-topics/surety-bond/parties-in-surety-contract (sha256 e1f01f6037761134d4cfac3799020dbd6636875dd48e57140350c4208272534a); Federal Acquisition Regulation Part 28, 28.001, 28.102-1, 28.102-2 — https://www.acquisition.gov/far/part-28 (sha256 441168be60bb20c632b89163a495fb7ea9e064eede8ca31cf94af484676c9edb); 40 U.S.C. 3131 (Miller Act), (b) — https://www.law.cornell.edu/uscode/text/40/3131 (sha256 d615bfc0307c9d1d1d62db289474756511430df229845a8b805dbbc8aa8d69d1); U.S. Small Business Administration, Surety bonds, bond types — https://www.sba.gov/funding-programs/surety-bonds (sha256 3592549975354a0ae77000ad133e1758591438f1951e824620afc231eafce8bc); 31 CFR 223.10, (a) — https://www.law.cornell.edu/cfr/text/31/223.10 (sha256 5ec1a36b034ee2053cdb60b5b2255f7a1d8ea41296c595736f5b3902c621e599); 31 CFR 223.11, (a)-(c) — https://www.law.cornell.edu/cfr/text/31/223.11 (sha256 20eb3f8ffe0ec5b56ab9c802ba2d5abae969ebba973774b3e31764de5ffb58e9); IFRS 17 Insurance Contracts (IFRS Foundation, 2026 issued standards), B26(f) — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs17.html (sha256 81fe96357c6c94d322df581daed3d3ade75c7273274b5fadd232aa4c5239cfdf); eCFR, 48 CFR 28.102-1 as of 15 December 2026, (a) — https://www.ecfr.gov/api/versioner/v1/full/2026-12-15/title-48.xml?part=28&section=28.102-1 (sha256 eecb538c3c457a4c08bdc245cdf97ba415d5a242948c72a5e671ebcd6f7c89b9); eCFR, 48 CFR 28.102-2 as of 15 December 2026, (b) — https://www.ecfr.gov/api/versioner/v1/full/2026-12-15/title-48.xml?part=28&section=28.102-2 (sha256 1c7c0a49f9c9e473eb6bfa723f7b740d20dd95d0da5d665112be5fa37a806067); eCFR, 31 CFR 223.10 as of 15 December 2026, (a) — https://www.ecfr.gov/api/versioner/v1/full/2026-12-15/title-31.xml?part=223&section=223.10 (sha256 d06b57a2bfadd9cf891ee10f95862eccfad30f06fddaca97b8f7bfb85e25bcc4)
- note: The statute still names $100,000 and the regulation applies $150,000; the page states both with the date.

## [F-001] Insurance column had unsourced statements
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:16Z/1915
- date: 2026-12-23
- severity: minor
- status: open
- locus: How a surety bond differs from insurance, table
- claim: The insured does not repay the insurer, and what is underwritten is the chance of an accidental loss.
- evidence: No source checked says this of every policy, and WC 00 00 00 C, Part One F, does require the insured to reimburse some payments. The sources support that the insurer accepts the risk (IFRS 17, App. A) and that underwriting looks at the risk's characteristics (Werner & Modlin PDF p.28).
- source_rank: 2
- proposed_action: Replace both cells with what the sources say.
- applied: true
- fingerprint: f0b0130cea16

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:16Z/1915
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page on 23 December 2026.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:16Z/1915
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence, table cell and card reread against the cited sources; statements no source supported were cut or reworded; worked numbers unchanged since the previous pass
- sources_checked: Travelers, Understanding the Three Parties in a Surety Contract, whole article — https://www.travelers.com/resources/business-topics/surety-bond/parties-in-surety-contract (sha256 e1f01f6037761134d4cfac3799020dbd6636875dd48e57140350c4208272534a); Federal Acquisition Regulation Part 28, 28.001, 28.102-1, 28.102-2 — https://www.acquisition.gov/far/part-28 (sha256 441168be60bb20c632b89163a495fb7ea9e064eede8ca31cf94af484676c9edb); 40 U.S.C. 3131 (Miller Act), (b) — https://www.law.cornell.edu/uscode/text/40/3131 (sha256 d615bfc0307c9d1d1d62db289474756511430df229845a8b805dbbc8aa8d69d1); U.S. Small Business Administration, Surety bonds, bond types — https://www.sba.gov/funding-programs/surety-bonds (sha256 3592549975354a0ae77000ad133e1758591438f1951e824620afc231eafce8bc); 31 CFR 223.10, (a) — https://www.law.cornell.edu/cfr/text/31/223.10 (sha256 5ec1a36b034ee2053cdb60b5b2255f7a1d8ea41296c595736f5b3902c621e599); 31 CFR 223.11, (a)-(c) — https://www.law.cornell.edu/cfr/text/31/223.11 (sha256 20eb3f8ffe0ec5b56ab9c802ba2d5abae969ebba973774b3e31764de5ffb58e9); IFRS 17 Insurance Contracts (IFRS Foundation, 2026 issued standards), B26(f) — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs17.html (sha256 81fe96357c6c94d322df581daed3d3ade75c7273274b5fadd232aa4c5239cfdf); eCFR, 48 CFR 28.102-1 as of 15 December 2026, (a) — https://www.ecfr.gov/api/versioner/v1/full/2026-12-15/title-48.xml?part=28&section=28.102-1 (sha256 eecb538c3c457a4c08bdc245cdf97ba415d5a242948c72a5e671ebcd6f7c89b9); eCFR, 48 CFR 28.102-2 as of 15 December 2026, (b) — https://www.ecfr.gov/api/versioner/v1/full/2026-12-15/title-48.xml?part=28&section=28.102-2 (sha256 1c7c0a49f9c9e473eb6bfa723f7b740d20dd95d0da5d665112be5fa37a806067); eCFR, 31 CFR 223.10 as of 15 December 2026, (a) — https://www.ecfr.gov/api/versioner/v1/full/2026-12-15/title-31.xml?part=223&section=223.10 (sha256 d06b57a2bfadd9cf891ee10f95862eccfad30f06fddaca97b8f7bfb85e25bcc4); Werner & Modlin, Basic Ratemaking (CAS, 5th ed., May 2016), PDF p.28 — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf (sha256 6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c)
- note: The statute still names $100,000 and the regulation applies $150,000; the page states both with the date.
