---
target: Concepts/Retiree Health Care.md
created: 2026-12-23
---

## [F-001] Survey figures were a year old
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- severity: minor
- status: open
- locus: lead section, employer survey
- claim: In a 2025 survey 82% covered early retirees, 54% Medicare-age retirees, and 27% of firms offered coverage.
- evidence: The 2025 figures were right for 2025. The KFF 2026 Employer Health Benefits Survey, PDF pp.175 and 178, gives 93%, 57% and 25%.
- source_rank: 3
- proposed_action: Use the 2026 survey.
- applied: true
- fingerprint: 311f8436dbf4

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page in this check.

## [F-002] One Ontario rule stood for all provinces
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- severity: minor
- status: open
- locus: table row 65 and over, Canada
- claim: A provincial drug plan pays first in some provinces, supported only by an Ontario page on enrolment.
- evidence: The enrolment page does not say who pays first. SOA study note GHVR-650-23 (PDF p.14) says Ontario's program is first payer. The PMPRB table of public drug plans says Yukon residents with private insurance must claim there first.
- source_rank: 3
- proposed_action: Give Ontario and Yukon as the two cases.
- applied: true
- fingerprint: a995f7a2d13c

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page in this check.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence read against the sources; worked numbers recomputed in code; links, headings and exam objective lines read
- sources_checked: ASOP No. 6, Measuring Retiree Group Benefits Obligations (ASB, May 2014), sections 3.5.1(d), 3.7.6, 3.7.7, 3.12.1 and Appendix 1 on cost caps — https://www.actuarialstandardsboard.org/wp-content/uploads/2015/04/asop006_177-3.pdf (sha256 30b457cef15641fc02fc10514ea2f2c056348b1abc7e043a098c5f6c6fb75f4e); KFF Employer Health Benefits Survey 2026, section 11, PDF pp.175-180 — https://files.kff.org/attachment/Employer-Health-Benefits-Survey-2026-Annual-Survey.pdf (sha256 3ae06a08200b6110c21275ed8690abb5193eff3042020313f7245deb14e32bb8); KFF, Retiree Health Benefits: Going, Going, Nearly Gone? (April 2024) — https://www.kff.org/medicare/retiree-health-benefits-going-going-nearly-gone/ (sha256 1c9d6fb7ac39197ac4822d0a32675489703e50930086ebdc43741956e2e446c8); SOA study note GHVR-650-23, Supplemental Calculation Note for IAS 19 (Smart, updated by Kennedy, 2023), PDF pp.14-16 — https://www.soa.org/globalassets/assets/files/edu/2024/spring/study-note/ghvr-650-f23revised.pdf (sha256 526245e0f3e6563a39c5fe6606ebfdd1de80d8d8757ff37a8adee5c3fe1e7b0d); Ontario, Get coverage for prescription drugs, people 65 and older — https://www.ontario.ca/page/get-coverage-prescription-drugs (sha256 e3b0b37e47a1ad81e6e864effddd327914cf036fb8b29548f16d62b09eef6ed9); Ontario, What OHIP covers — https://www.ontario.ca/page/what-ohip-covers (sha256 2bed5876c87a67a5ec2616597bdecabcef9e688f060b189451de0725e40ca22f); PMPRB, Public Drug Plan Designs (page dated 2024-01-30), Yukon and Ontario entries, read online 2026-12-23 — https://www.canada.ca/en/patented-medicine-prices-review/services/npduis/analytical-studies/supporting-information/public-drug-plan-designs.html; SOA, CP 321 Curated Past Exam Solutions, November 2025, PDF p.168 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf (sha256 80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698); SOA, CP 321 Curated Past Exam Questions, September 2026, PDF pp.106-107 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf (sha256 7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6)
- note: The design table follows from what each design fixes: a percentage, a cap, a flat amount or access alone.

## [F-003] Cost comparison had no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- severity: minor
- status: open
- locus: paragraph above Assumptions in a valuation
- claim: A U.S. employer plan costs far more for an early retiree than for one on Medicare.
- evidence: No source opened gives the two costs side by side. KFF 2026, section 11, PDF p.175, says only that employer plans are a crucial source of coverage before Medicare and a supplement to it afterwards.
- source_rank: 3
- proposed_action: Say what KFF says.
- applied: true
- fingerprint: b397ad4bddeb

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Reworded to match KFF.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence read against the sources; worked numbers recomputed in code; links, headings and exam objective lines read
- sources_checked: ASOP No. 6, Measuring Retiree Group Benefits Obligations (ASB, May 2014), sections 3.5.1(d), 3.7.6, 3.7.7, 3.12.1 and Appendix 1 on cost caps — https://www.actuarialstandardsboard.org/wp-content/uploads/2015/04/asop006_177-3.pdf (sha256 30b457cef15641fc02fc10514ea2f2c056348b1abc7e043a098c5f6c6fb75f4e); KFF Employer Health Benefits Survey 2026, section 11, PDF pp.175-180 — https://files.kff.org/attachment/Employer-Health-Benefits-Survey-2026-Annual-Survey.pdf (sha256 3ae06a08200b6110c21275ed8690abb5193eff3042020313f7245deb14e32bb8); KFF, Retiree Health Benefits: Going, Going, Nearly Gone? (April 2024) — https://www.kff.org/medicare/retiree-health-benefits-going-going-nearly-gone/ (sha256 1c9d6fb7ac39197ac4822d0a32675489703e50930086ebdc43741956e2e446c8); SOA study note GHVR-650-23, Supplemental Calculation Note for IAS 19 (Smart, updated by Kennedy, 2023), PDF pp.14-16 — https://www.soa.org/globalassets/assets/files/edu/2024/spring/study-note/ghvr-650-f23revised.pdf (sha256 526245e0f3e6563a39c5fe6606ebfdd1de80d8d8757ff37a8adee5c3fe1e7b0d); Ontario, Get coverage for prescription drugs, people 65 and older — https://www.ontario.ca/page/get-coverage-prescription-drugs (sha256 e3b0b37e47a1ad81e6e864effddd327914cf036fb8b29548f16d62b09eef6ed9); Ontario, What OHIP covers — https://www.ontario.ca/page/what-ohip-covers (sha256 2bed5876c87a67a5ec2616597bdecabcef9e688f060b189451de0725e40ca22f); PMPRB, Public Drug Plan Designs (page dated 2024-01-30), Yukon and Ontario entries, read online 2026-12-23 — https://www.canada.ca/en/patented-medicine-prices-review/services/npduis/analytical-studies/supporting-information/public-drug-plan-designs.html; SOA, CP 321 Curated Past Exam Solutions, November 2025, PDF p.168 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf (sha256 80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698); SOA, CP 321 Curated Past Exam Questions, September 2026, PDF pp.106-107 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf (sha256 7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6)
- note: The design table follows from what each design fixes: a percentage, a cap, a flat amount or access alone.
