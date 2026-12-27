---
target: Concepts/Return on Investment.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Gross and net definitions, costs and the maximum ROI against maximum net savings figures read in Paper 4; pricing-yield definition read in the Smith monograph and compared with the Exam F2ILA objective, which lists ROI among rate-of-return measures; examples recomputed.
- sources_checked: SOA (Duncan), Paper 4: Understanding the Economics of Disease Management Programs (2004), pp.3-20; appendix p.17 — https://www.soa.org/globalassets/assets/files/research/projects/paper4-economics-of-dm-programs.pdf (sha256 906d2bb88df402146cf50fd08f1391dafa64b6dbe07a9696dc6a1d2fc0100d69); Smith, Pricing in a Return-On-Equity Environment (SOA Product Development Section Monograph M-AS99-3), pp.79, 82-83 (PDF pp.1, 4-5) — https://www.soa.org/globalassets/assets/library/monographs/50th-anniversary/product-development-section/1999/january/m-as99-3-04.pdf (sha256 41440ace2fac8d5cd2dfbce729ed92a70de189d59a479f4fcb3fe521e7cae87a)

## [F-001] Statements the sources don't support
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: ROI and the size of a program
- claim: A program usually reaches the highest-risk members first, and the size with the highest ROI is always smaller than the size with the highest net savings.
- evidence: SOA Paper 4 says serving the highest-risk members returns high savings relative to cost, not that programs usually do so. The comparison of sizes follows only when the highest ROI is above 1.
- source_rank: 3
- proposed_action: State the condition and drop the claim about usual practice.
- applied: true
- fingerprint: 09edea2cd77c

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page. State the condition and drop the claim about usual practice.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Read again sentence by sentence. Each statement outside the examples is supported by a listed source or follows from one by arithmetic or logic. The examples are invented scenarios.
- sources_checked: SOA (Duncan), Paper 4: Understanding the Economics of Disease Management Programs (2004), pp.3-20; appendix p.17 — https://www.soa.org/globalassets/assets/files/research/projects/paper4-economics-of-dm-programs.pdf (sha256 906d2bb88df402146cf50fd08f1391dafa64b6dbe07a9696dc6a1d2fc0100d69); Smith, Pricing in a Return-On-Equity Environment (SOA Product Development Section Monograph M-AS99-3), pp.79, 82-83 (PDF pp.1, 4-5) — https://www.soa.org/globalassets/assets/library/monographs/50th-anniversary/product-development-section/1999/january/m-as99-3-04.pdf (sha256 41440ace2fac8d5cd2dfbce729ed92a70de189d59a479f4fcb3fe521e7cae87a)
