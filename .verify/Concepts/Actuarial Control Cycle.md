---
target: Concepts/Actuarial Control Cycle.md
created: 2026-12-23
---

## [F-001] How often a changed external force first shows in monitoring
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T00:56Z/87ac
- date: 2026-12-23
- severity: minor
- status: open
- locus: External forces paragraph
- claim: A change in an external force "often first appears" while the results are monitored.
- evidence: SOA FAP Module Objectives (2020), Module 1, Section 4, p.21: "changes in external forces may affect an existing solution and become apparent as an actuary monitors the results of a solution." The source says this may happen and does not say how often.
- source_rank: 3
- proposed_action: Change "often first appears" to "may first appear".
- applied: true
- fingerprint: 70b4980838a9

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T00:56Z/87ac
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Changed to "may first appear", as the source says.

## [F-002] A change in the law can also be a design problem
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T00:56Z/87ac
- date: 2026-12-23
- severity: minor
- status: open
- locus: Where a finding leads, table, third row
- claim: A change in the products, the business or the law always means a return to "define the problem".
- evidence: SOA FAP Module Objectives (2020), Module 2, Section 5, p.24 and Section 6, p.25, ask for the effects of governmental and business influences on both the Define the Problem and the Design the Solution stages. Section 8, p.25, says external forces "can alter the problem". A new law that only raises claim cost can be met by a new assumption. The vault's Monitoring Results page also answers a change in the business with restated history, which is design work. The siding example is sound, because there the law changes what the policy covers.
- source_rank: 3
- proposed_action: Say in the row that the change alters what is covered or why, or allow either stage for a change that only affects cost.
- applied: false
- fingerprint: 0e11b9a6098e

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T00:56Z/87ac
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: three stages and their order; what each stage contains; professionalism and external forces; each row of the Where a finding leads table; both examples; wiki links; shape_check
- sources_checked: SOA, Fundamentals of Actuarial Practice (FAP): Module Objectives (2020), Risk in Actuarial Problems, Sections 1-2, p.5; Monitoring Results, Sections 1-5, pp.17-18; Module 1, Sections 4-5, p.21; Module 2, Sections 1-8, pp.23-25; Module 4, Sections 1-5, pp.26-27, sha256:e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch. 15, printed pp.352-353, on random fluctuation as one reading of a difference, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/database/studynotes_friedland_estimating.pdf
- note: The stages, their contents, professionalism and external forces are the source's. The table that sends each cause to a stage is partly the writer's reasoning: the source supports the first two rows in substance, and the third is open as F-002. The assigned text (Friedland, Fundamentals of General Insurance Actuarial Analysis, 2022, Chapter 2 and Part 2) is sold and was not read, so confidence is medium.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T00:58Z/e09a
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The row is now two rows. A change that a new assumption can reflect goes to design the solution, and one that alters the problem itself goes to define the problem. This agrees with FAP Module 2, Sections 5, 6 and 8, pp.24-25.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T00:58Z/e09a
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: the split table row against FAP Module 2, Sections 5, 6 and 8; its fit with both examples and with Monitoring Results; the rest of the page unchanged since the last pass; shape_check
- sources_checked: SOA, Fundamentals of Actuarial Practice (FAP): Module Objectives (2020), Risk in Actuarial Problems, Sections 1-2, p.5; Monitoring Results, Sections 1-5, pp.17-18; Module 1, Sections 4-5, p.21; Module 2, Sections 1-8, pp.23-25; Module 4, Sections 1-5, pp.26-27, sha256:e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch. 15, printed pp.352-353, on random fluctuation as one reading of a difference, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/database/studynotes_friedland_estimating.pdf
- note: Both stages are now allowed for a change in the products, the business or the law, as the source has it. The matching of causes to stages is still partly the writer's reasoning, and the assigned text (Friedland, Fundamentals of General Insurance Actuarial Analysis, 2022) is sold and was not read, so confidence is medium.
