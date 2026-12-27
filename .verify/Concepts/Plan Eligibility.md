---
target: Concepts/Plan Eligibility.md
created: 2026-12-23
---

## [F-001] Part-time 401(k) rule left out
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T16:31Z/f146
- date: 2026-12-23
- severity: minor
- status: open
- locus: legal limits table
- claim: The page gave one year of service as the only limit for a 401(k) plan.
- evidence: IRC 401(k)(2)(D)(ii): or two consecutive 12-month periods of at least 500 hours, if that ends first.
- proposed_action: Rule added.
- applied: true
- fingerprint: 3ba324828b8b

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T16:31Z/f146
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Rule added.

## [F-002] Rule of thumb with no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T16:31Z/f146
- date: 2026-12-23
- severity: minor
- status: open
- locus: early retirement offer
- claim: The page gave twice the departures wanted as a guide to the size of the eligible group.
- evidence: No reading or SOA solution opened gives that figure. The RET101-117-25 article says to raise the age or service condition if more would accept than wanted.
- proposed_action: Figure cut and the article's advice put in its place.
- applied: true
- fingerprint: b61f957a0255

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T16:31Z/f146
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Figure cut and the article's advice put in its place.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T16:31Z/f146
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: age, service, hours and entry-date rules; Ontario conditions; offer conditions; every worked example recomputed in code
- sources_checked: 26 U.S.C. 410(a), 2024 edition, sha256:51253e9879a85415bb86ebaafd18d6dbbd9fa2ac959c1787bdccb900741d7aae — https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleA-chap1-subchapD-partI-subpartB-sec410.htm; 26 U.S.C. 401(k)(2)(D), 2024 edition, sha256:c61aa7dff81d72986d79f33aa29eaa02ced47573fd9edff15273bee4f4ea6dfd — https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleA-chap1-subchapD-partI-subpartA-sec401.htm; Treas. Reg. 1.410(a)-4, sha256:78b9e5c7c9ab6d73a576505c0e811b4a6738c9c72c46955abad43f60c17126c4 — https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-26?chapter=I&subchapter=A&part=1&section=1.410(a)-4; Ontario Pension Benefits Act, R.S.O. 1990, c. P.8, s. 31, consolidation from November 30, 2026, sha256:5bb4264054d549d73f8050b322468ddd9ec756541ba4dcdad79bf0da08e2e282 — https://www.ontario.ca/laws/statute/90p08; Hayden and Pfadenhauer, Implementing Early Retirement Incentive Programs (HR Advisor, September/October 2005), sha256:302490c6761701c3c1ed23898b59dc92704e1f104320f945802c9b74874ff34e — https://www.shrm.org/content/dam/en/shrm/topics-tools/news/hr-magazine/7328_article_1192.pdf; Exam RET 101 curated past exam solutions, RETDAC/U Fall 2020 Q1 and Q6, sha256:065244d9931f92b2dc85abcee42ac152ea0a9bfda478be480e5ce8f6f4191511 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-101-solutions.pdf
