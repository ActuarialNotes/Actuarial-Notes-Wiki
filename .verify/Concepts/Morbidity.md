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

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:50Z/ea40
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: Occupation now rests on the LIMRA and SOA study (blue collar 5.124 per 1,000 against 4.030 overall), the economy on the United Kingdom study (more claims and fewer recoveries as unemployment rises). The claims management row is reworded to a way of responding, which the SOA solutions list.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:50Z/ea40
- date: 2026-12-24
- status_set: verified
- confidence: medium
- checks_run: The three changed rows and the paragraph on their sources read against each source; the rest is unchanged since the last pass. Example recomputed.
- sources_checked: LIMRA and SOA, 2015-2022 Group Long-Term Disability Incidence Study, Table 2.9, sha256:ebc42260ca0870e99da7261a5bdf6e558d0ced2165a7bd0a87634219e519c7f9 — https://www.limra.com/siteassets/research/dashboards/2015-2022-group-long-term-disability-incidence-study-report.pdf; Study of United Kingdom disability income claims and economic indicators, Tables 1-2 and literature review, sha256:7bf004d8db41ee57e9859f632998edf27d4b0bc768a85da56d35b01b191a1b4f — https://doi.org/10.1017/S1748499524000307; CIA educational note, IFRS 17 Estimates of Future Cash Flows for Life and Health Insurance Contracts, section 3.3, sha256:9af25558fd2726ad60a7bb8b974296bab1e5b00e2eb7c2e878e167b189ee949b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36059&fid=16611; SOA ILA 101 curated past exam solutions, PDF pp. 85-86, 95-96, 142, 294-295, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf
