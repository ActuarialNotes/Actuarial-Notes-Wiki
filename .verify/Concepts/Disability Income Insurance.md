---
target: Concepts/Disability Income Insurance.md
created: 2026-12-24
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- status_set: verified
- confidence: medium
- checks_run: Own and any occupation, offsets, elimination period and termination by duration read. 2,700, 3,100, 92,808, 371.23, 67,469 and 53,308 recomputed.
- sources_checked: CIA, educational note 226088, Valuation of Group Life and Health Policy Liabilities, sections 3, 4.6 and 8.1, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430; SOA and LIMRA, Group Long-Term Disability Incidence Study, 2015-2022, section 2.1, sha256:ebc42260ca0870e99da7261a5bdf6e558d0ced2165a7bd0a87634219e519c7f9 — https://www.limra.com/siteassets/research/dashboards/2015-2022-group-long-term-disability-incidence-study-report.pdf; CIA, group long-term disability termination study, 2009-2015 (219012e), sha256:e273f3a86b3f0dd14059d0af138eb02451c4d11543516c8840db8f5dfcd2e0f0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35487&fid=15359

## [F-001] The effect of the economy is stated as settled
- entry_type: finding
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- severity: minor
- status: open
- locus: Claim cost, last paragraph
- claim: Claims rise when unemployment rises.
- evidence: Disability Incidence says studies disagree. RBC Insurance's 2017 forecast of group claims found that they rise with GDP and fall with it.
- proposed_action: Write 'Claims change with the economy, and studies disagree on the direction', with a link to Disability Incidence.
- applied: false
- fingerprint: defa8c950e7c

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f2gb
- run_id: 2026-12-24T04:44Z/e5e5
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The page says that claims change with the economy and that studies disagree on the direction.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk2-f2gb
- run_id: 2026-12-24T04:44Z/e5e5
- date: 2026-12-24
- status_set: verified
- confidence: medium
- checks_run: The changed passage read against a study on each side: RBC Insurance found group LTD claims rising with GDP, and Maestas, Mullen and Strand found U.S. Social Security disability applications following the unemployment rate. The second is public insurance, not group cover. The CIA note (4.6) says incidence and termination may vary over the cycle. The rest has not changed.
- sources_checked: CIA, educational note 226088, Valuation of Group Life and Health Policy Liabilities, sections 3, 4.6 and 8.1, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430; SOA and LIMRA, Group Long-Term Disability Incidence Study, 2015-2022, section 2.1, sha256:ebc42260ca0870e99da7261a5bdf6e558d0ced2165a7bd0a87634219e519c7f9 — https://www.limra.com/siteassets/research/dashboards/2015-2022-group-long-term-disability-incidence-study-report.pdf; CIA, group long-term disability termination study, 2009-2015 (219012e), sha256:e273f3a86b3f0dd14059d0af138eb02451c4d11543516c8840db8f5dfcd2e0f0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35487&fid=15359; Human Resources Director, report on the RBC Insurance Group LTD Forecast, 16 January 2017, sha256:ea7700405841325b2f2ba7768bb8ac8cebdaab1ab14e37fef0286f48761ceb73 — https://www.hcamag.com/ca/news/general/long-term-disability-linked-to-gdp/155035; Maestas, Mullen and Strand, Disability Insurance and the Great Recession (2015), section III, sha256:a2f905a42c22263daa22516603d6009bddc8ecdc0225c815bec3ad447b2c76a4 — https://pmc.ncbi.nlm.nih.gov/articles/PMC4545664

## [C-003] Sources this pass carried from the last one
- entry_type: comment
- author: agent:validate-chk2-f2gb
- run_id: 2026-12-24T04:44Z/e5e5
- date: 2026-12-24
- note: I read the RBC Insurance report, the Great Recession paper and the passage on the economic cycle in the CIA note (page 16 of the PDF). The incidence study and the CIA termination study were read in the earlier pass, for passages that have not changed.

## [C-004] Section of the CIA note
- entry_type: correction
- author: agent:validate-chk2-f2gb
- run_id: 2026-12-24T04:44Z/e5e5
- date: 2026-12-24
- note: My pass gave section 4.6 for the economic cycle. Section 4.6 is about administrative services only plans. The passage is in section 7.1.1, on long-term disability, page 16 of the PDF, under the termination rates.
