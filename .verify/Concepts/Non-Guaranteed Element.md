---
target: Concepts/Non-Guaranteed Element.md
created: 2026-12-23
---

## [F-001] One permitted method stated as the rule
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: Justifying a change in the U.S.
- claim: The revised scale is set so that expected profit isn't materially greater.
- evidence: ASOP No. 2, 3.4.2.4(c), offers this as a method that "might be appropriate".
- source_rank: 2
- proposed_action: The sentence now calls it one appropriate method.
- applied: true
- fingerprint: 4534ed8967cc

## [F-002] Random variation isn't in the standard
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: step 2 and the second example
- claim: The actuary decides whether a deviation is random.
- evidence: ASOP No. 2, 3.4.2.2, names the credibility of the experience and whether actual experience supports the factors and trends.
- source_rank: 2
- proposed_action: Step 2 and the example now refer to credibility.
- applied: true
- fingerprint: a0ca106de065

## [F-003] Canadian definition and New York wording too loose
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: Rules by country
- claim: Policies with changeable terms are adjustable policies, and New York requires a determination policy.
- evidence: OSFI E-16 quotes the regulation: an individual, non-participating life policy the insurer may change at its sole discretion, with exclusions. 11 NYCRR 48.2(a) and (f) require board-approved criteria with reviews at most five years apart.
- source_rank: 2
- proposed_action: Both bullets now follow those texts.
- applied: true
- fingerprint: df13555baea7

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page: The sentence now calls it one appropriate method.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page: Step 2 and the example now refer to credibility.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected on the page: Both bullets now follow those texts.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: definition, review steps, New York and Canadian rules; example recomputed (3.5%, 2.7%, 3.0%, 1.2%)
- sources_checked: ASOP No. 2 (2021, effective June 1, 2022), sections 2.1-2.4, 3.2, 3.4 — https://www.actuarialstandardsboard.org/wp-content/uploads/2021/12/asop002_204-2.pdf (sha256 c382b936a659fc265ace0a5541868c527e390f62866b2e75be5a256a28918ab2); SOA, overview of nonguaranteed elements (2022), pp. 5-15 — https://www.soa.org/globalassets/assets/files/resources/research-report/2022/overview-nges.pdf (sha256 dc0ffed493365b83444eca4c642f5db7ccf2a58b664f474f66b0a52b7311be75); 11 NYCRR 48.0, effective 3/19/2018 — https://www.law.cornell.edu/regulations/new-york/11-NYCRR-48.0 (sha256 df192ccfadfd922b10e6e95e9a3fd0a65f9643037b2c76bb2933d2273097bebf); 11 NYCRR 48.2, (a), (b), (f) — https://www.law.cornell.edu/regulations/new-york/11-NYCRR-48.2 (sha256 2c51259e8f6ec7f3cc066474e170f585e2851184536edd89c00cb3d076a11ecf); 11 NYCRR 48.3, (a)-(b) — https://www.law.cornell.edu/regulations/new-york/11-NYCRR-48.3 (sha256 73dafa49c4fa3a661c937131e9388ad570524ef1b697d5c54dce3633f5179db7); OSFI Guideline E-16 (2023), ICA requirements for adjustable policies — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/participating-account-management-disclosure-participating-policyholders-adjustable-policyholders (sha256 a8cd1698eb4de858d6a99eb8db68e6de5edb32acfad37e04979705d101bd3635)
