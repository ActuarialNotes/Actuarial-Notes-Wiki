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
