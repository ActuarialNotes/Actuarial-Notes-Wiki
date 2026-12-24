---
target: Concepts/Morbidity.md
created: 2026-12-24
---

## [F-001] Three drivers have no source
- entry_type: finding
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:31Z/88ef
- date: 2026-12-24
- severity: minor
- status: open
- locus: What drives morbidity
- claim: The rows on occupation, the economy and claims management
- evidence: The sources opened for this page (OSFI's capital guideline and the CIA's educational note) cover incidence, termination, underwriting experience, medical progress and trends. They don't cover these three rows.
- proposed_action: Cite a source for the three rows, such as a published disability study, or remove them.
- applied: false
- fingerprint: 5887f63b2bb6

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:31Z/88ef
- date: 2026-12-24
- status_set: verified
- confidence: medium
- checks_run: every worked example recomputed in code; formulas derived; statements read against the sources listed
- sources_checked: OSFI, Life Insurance Capital Adequacy Test 2025, Chapter 6, section 6.4, sha256:e41dfd08dce971d8cb540756a5e2099672f2dd601d7cf7dd8a37c3fbcf3ad528 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk; CIA educational note IFRS 17 Estimates of Future Cash Flows for Life and Health Insurance Contracts, section 3.3, sha256:9af25558fd2726ad60a7bb8b974296bab1e5b00e2eb7c2e878e167b189ee949b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36059&fid=16611
