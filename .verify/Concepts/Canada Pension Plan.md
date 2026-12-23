---
target: Concepts/Canada Pension Plan.md
created: 2026-12-23
---

## [F-001] Death and child benefits missing conditions
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- severity: minor
- status: open
- locus: Benefits, after the table
- claim: The page gives the child benefit as flat and the death benefit as $2,500 with no conditions, and contributions with no upper age.
- evidence: canada.ca payment amounts (modified 2026-09-29): a part-time student gets $153.91, not $307.81, and the estate gets a further $2,500 where the contributor left no survivor and never drew a retirement or disability pension. canada.ca CPP contributions: contributions stop at 70.
- source_rank: 1
- applied: true
- fingerprint: e1224c492294

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page in this pass.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: Every amount and rate re-read on canada.ca; 2026 and 2027 maximums and the example recomputed (4,646.45; 4,637.00; 4,209 + 132 = 4,341); CPP offset; links; objective lines of GH-201C
- sources_checked: CPP contribution rates, maximums and exemptions (CRA, modified 2026-11-09), table — https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html (read on 2026-12-23 through WebFetch; no local copy to hash); Second additional CPP contribution rates and maximums (CRA, modified 2026-11-09), table — https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/calculating-deductions/making-deductions/second-additional-cpp-contribution-rates-maximums.html (read on 2026-12-23 through WebFetch; no local copy to hash); CPP and EI rates for 2027 (Memorial University), whole document — https://www.mun.ca/hr/media/production/memorial/administrative/human-resources/media-library/services/Enhancement%20to%20the%20Canada%20Pension%20Plan%20Program%20v.2027.pdf (sha256 ebd88c693c818539ddb7509d125dfb8b2b69884eccfd132359998155844aa569); CPP payment amounts (modified 2026-09-29), table — https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html (read on 2026-12-23 through WebFetch; no local copy to hash); CPP disability benefits: who can qualify, whole page — https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-disability-benefit/eligibility.html (read on 2026-12-23 through WebFetch; no local copy to hash); CPP disability benefits: how much you could receive, whole page — https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-disability-benefit/benefit-amount.html (read on 2026-12-23 through WebFetch; no local copy to hash); CPP enhancement, whole page — https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-enhancement.html (read on 2026-12-23 through WebFetch; no local copy to hash); CPP contributions, whole page — https://www.canada.ca/en/services/benefits/publicpensions/cpp/contributions.html (read on 2026-12-23 through WebFetch; no local copy to hash); When to start your CPP retirement pension, whole page — https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-benefit/when-start.html (read on 2026-12-23 through WebFetch; no local copy to hash); RBC Insurance, Fast Facts: Group Long Term Disability Coverage, item 2 (CPP offset) — https://rbcinsurance.com/group-benefits/_assets-custom/popups/fast-facts-group-long-term-disability-coverage.html (sha256 8f8b6e64a13958427de5428d185fad59a74269baf25d00b3aff3e5093ac1a448)

## [F-002] Number of people at the maximum had no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- severity: minor
- status: open
- locus: Benefits, last sentence of the first paragraph after the table
- claim: Few people receive the maximum.
- evidence: canada.ca payment amounts gives the average new retirement pension at 65 ($858.34, July 2026), not how many people receive the maximum. The page now compares the average with the maximum.
- source_rank: 1
- applied: true
- fingerprint: 96ebc7bd9f2c

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page in this pass.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: Second read, sentence by sentence: every statement traced to a source below, to arithmetic from one, or to an example; unsupported sentences cut or reworded. Earlier checks: Every amount and rate re-read on canada.ca; 2026 and 2027 maximums and the example recomputed (4,646.45; 4,637.00; 4,209 + 132 = 4,341); CPP offset; links; objective lines of GH-201C
- sources_checked: CPP contribution rates, maximums and exemptions (CRA, modified 2026-11-09), table — https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html (read on 2026-12-23 through WebFetch; no local copy to hash); Second additional CPP contribution rates and maximums (CRA, modified 2026-11-09), table — https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/calculating-deductions/making-deductions/second-additional-cpp-contribution-rates-maximums.html (read on 2026-12-23 through WebFetch; no local copy to hash); CPP and EI rates for 2027 (Memorial University), whole document — https://www.mun.ca/hr/media/production/memorial/administrative/human-resources/media-library/services/Enhancement%20to%20the%20Canada%20Pension%20Plan%20Program%20v.2027.pdf (sha256 ebd88c693c818539ddb7509d125dfb8b2b69884eccfd132359998155844aa569); CPP payment amounts (modified 2026-09-29), table — https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html (read on 2026-12-23 through WebFetch; no local copy to hash); CPP disability benefits: who can qualify, whole page — https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-disability-benefit/eligibility.html (read on 2026-12-23 through WebFetch; no local copy to hash); CPP disability benefits: how much you could receive, whole page — https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-disability-benefit/benefit-amount.html (read on 2026-12-23 through WebFetch; no local copy to hash); CPP enhancement, whole page — https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-enhancement.html (read on 2026-12-23 through WebFetch; no local copy to hash); CPP contributions, whole page — https://www.canada.ca/en/services/benefits/publicpensions/cpp/contributions.html (read on 2026-12-23 through WebFetch; no local copy to hash); When to start your CPP retirement pension, whole page — https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-benefit/when-start.html (read on 2026-12-23 through WebFetch; no local copy to hash); RBC Insurance, Fast Facts: Group Long Term Disability Coverage, item 2 (CPP offset) — https://rbcinsurance.com/group-benefits/_assets-custom/popups/fast-facts-group-long-term-disability-coverage.html (sha256 8f8b6e64a13958427de5428d185fad59a74269baf25d00b3aff3e5093ac1a448)
