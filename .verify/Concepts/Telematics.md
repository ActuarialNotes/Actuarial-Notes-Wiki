---
target: Concepts/Telematics.md
created: 2026-12-23
---

## [F-001] Ontario's 2013 rules stated as current
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- severity: major
- status: open
- locus: Regulatory issues, Privacy and Discount-only programs
- claim: Ontario requires a voluntary, discount-only program and does not allow the data to be used in claims.
- evidence: The rules are in FSCO Bulletin A-05/13 of October 2013. FSRA withdrew A-05/13 and A-16/16 on 23 November 2020 (FSRA has Removed UBI Guidance, https://www.fsrao.ca/newsroom/fsra-has-removed-ubi-guidance-allow-more-competition-and-innovation-auto-insurance-market). It says programs may charge more for risky driving and high kilometres, and that new or amended programs need its approval. SOA, Usage-Based Insurance and Telematics (Study Note, May 2025), PDF p.12, still describes the withdrawn rules.
- source_rank: 1
- proposed_action: The page now dates the rules to 2013, says when they were withdrawn and what applies since.
- applied: true
- fingerprint: 5f1946efd860

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page in this pass. The page now dates the rules to 2013, says when they were withdrawn and what applies since.

## [F-002] California's rule on device data was incomplete
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- severity: minor
- status: open
- locus: Regulatory issues, Limits on the data used
- claim: California encourages rating on distance driven but does not support rating on driving behaviour.
- evidence: 10 CCR 2632.5(c)(2)(F)(i)5 lets an insurer use a technological device only to determine actual miles driven, and bars collecting the vehicle's location, except for services such as emergency road service, theft recovery and maps.
- source_rank: 1
- proposed_action: The page now states both limits.
- applied: true
- fingerprint: c31349ce335a

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page in this pass. The page now states both limits.

## [F-003] Two statements about rating variables went beyond the study note
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- severity: minor
- status: open
- locus: Opening paragraph
- claim: Traditional rating uses proxies such as age and territory, and driving scores do not replace the other variables.
- evidence: SOA, Usage-Based Insurance and Telematics (Study Note, May 2025), PDF pp.3 and 6, names age and gender as the proxies, and says only that distance is an additional factor that does not replace the others.
- source_rank: 2
- proposed_action: The page now names age and gender, and limits the second statement to distance.
- applied: true
- fingerprint: b6e3ba97cc96

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected on the page in this pass. The page now names age and gender, and limits the second statement to distance.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence and table row against its source; Ontario and California rules against the regulators' own text; links
- sources_checked: SOA, Usage-Based Insurance and Telematics (Study Note, May 2025), PDF pp.3-12, sha256:db60198cae953a706ebc7ec772ead8ee4119cef8d1a524c45bed6ecc67c39613 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-ubi-telematics.pdf; FSRA, FSRA has Removed UBI Guidance to Allow More Competition and Innovation in the Auto Insurance Market (23 Nov 2020), sha256:adefb3b5b83b2ca16ab7b77af0cc9d94ccb6ff034d43b80d6ef28fb776d0d509 — https://www.fsrao.ca/newsroom/fsra-has-removed-ubi-guidance-allow-more-competition-and-innovation-auto-insurance-market; FSCO Bulletin A-05/13 (Oct 2013, archived), sha256:c686748c20e3d7a88baef30cbb0b683e5d0748f5acd6b8f49f094fbaada5c7dc — https://www.fsrao.ca/industry/auto-insurance-sector/guidance/guidance-archived/usage-based-automobile-insurance-pricing-ontario-2013; California Code of Regulations, title 10, s.2632.5(c)(2)(F), sha256:29b417b927d8380daf0960939720e3a8071ceabc76c9d442f2d25c4807b25ce3 — https://www.law.cornell.edu/regulations/california/10-CCR-2632.5
- note: Read in full. The Ontario and California statements were updated from the regulators' own documents.
