---
target: Concepts/Peril.md
created: 2026-12-23
---

## [F-001] Wrong reason given for excluding war
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- severity: major
- status: open
- locus: Insurable perils, last paragraph
- claim: War is generally excluded because it strikes many insureds at once and the insurer cannot spread the loss.
- evidence: International Actuarial Association, IAA Risk Book, Non-Life Perils and Coverages (May 2023), PDF p.13, section 3.3, says natural disasters, which also strike many insureds, can be insured. War generally cannot, because its losses are hard to estimate and an insurer could not collect enough premium to stay solvent.
- source_rank: 3
- proposed_action: The sentence now gives the source's reason.
- applied: true
- fingerprint: 7d99b0e17bfd

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page in this pass. The sentence now gives the source's reason.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence and table row against its source; both examples against the definitions; links
- sources_checked: International Actuarial Association, IAA Risk Book, Non-Life Perils and Coverages (May 2023), PDF pp.9, 13, 20, sha256:222ab3dd99fbba4018ea3a10316a487f748b45772ce1a893e9cae77578350734 — https://actuaries.org/app/uploads/2025/08/IAARiskBook_NonLifePerilsAndCoverages_2023-05.pdf; Insurance Bureau of Canada, Types of home insurance coverage, sha256:7c0793791eedefc90963db6bc6c0af18931854f46866e251f6108ab75c82bf3f — https://www.ibc.ca/insurance-basics/home/types-of-home-insurance-coverage; Texas Department of Insurance, Home insurance policies: All risk or named peril, sha256:a6537d327f33f8601271d15d527080e6d71005f82b37c970cb94981a8dd6ac65 — https://www.tdi.texas.gov/tips/all-risk-or-named-peril-home-insurance-policies.html; IRMI Glossary, Homeowners Policy Special Form 3 (HO 3): dwelling on all risks, unscheduled personal property on named perils, sha256:2fcdd96878cc9324a7d9c5667eac62442f05b4f28ac3ead78336e068b68b8cdd — https://www.irmi.com/term/insurance-definitions/homeowners-policy-special-form-3-%28ho-3%29
- note: Read in full. The HO-3 sentence was checked against IRMI's glossary, because the state copy of the form is no longer online.
