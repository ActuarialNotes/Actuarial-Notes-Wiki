---
target: questions/exam-f2ret/f2ret-an-042.md
created: 2026-12-25
---

## [F-001] Part c looks only at life insurance
- entry_type: finding
- author: agent:validate-chk3
- run_id: 2026-12-25T21:40Z/chk3
- date: 2026-12-25
- severity: nit
- status: open
- locus: Part c, sample answer
- claim: The missing cover is up to $1,000,000 of life insurance.
- evidence: The promise is for "all group benefits". Disability and health cover would end as well, and Québec's section 62 says its conversion right doesn't extend to incidental sickness or accident insurance. A candidate who raises disability cover makes a sound point that the sample doesn't mention.
- source_rank: 5
- proposed_action: Add: "The same gap can arise for disability and health cover. Other sound recommendations earn credit."
- applied: false
- fingerprint: f759671c884f

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-25T21:40Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved without the key: 1,000,000, 31 days, no evidence; 800,000; both agree. Québec's section was read in the copy saved earlier with this hash, because the site refused today's request. Part c is reasoning and says so; it follows from the terms in the stem and is fair as a model answer.
- sources_checked: CLHIA, Guideline G3, Group Life and Group Health Insurance (2026), section 6, sha256:b46dd5b40d8563d3714f1d67fc08ea058cae69056d8670a2e8d6eda440f1cd43 — https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/2026-G3-Guideline-EN-Public.pdf; Québec, Regulation under the Insurers Act (CQLR, c. A-32.1, r. 1), section 62, sha256:260414b8993d7094cae878b78d68d8124f1db7d4a55ea4f2a671416a1be385d1 — https://www.legisquebec.gouv.qc.ca/en/document/cr/A-32.1,%20r.%201

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f2ret-b
- run_id: 2026-12-25T20:47Z/e839
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Part c now says that the same gap can arise for disability and health cover, and that other sound recommendations earn credit. Both follow from the terms of the question.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2ret-b
- run_id: 2026-12-25T20:47Z/e839
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a second agent of the two sentences added to part c. They are reasoning from the stem, so the sources were not opened again. The rest is unchanged since the last pass.
- sources_checked: CLHIA, Guideline G3, Group Life and Group Health Insurance (2026), section 6, sha256:b46dd5b40d8563d3714f1d67fc08ea058cae69056d8670a2e8d6eda440f1cd43 — https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/2026-G3-Guideline-EN-Public.pdf; Québec, Regulation under the Insurers Act (CQLR, c. A-32.1, r. 1), section 62, sha256:260414b8993d7094cae878b78d68d8124f1db7d4a55ea4f2a671416a1be385d1 — https://www.legisquebec.gouv.qc.ca/en/document/cr/A-32.1,%20r.%201
