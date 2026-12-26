---
target: Exam GI-201 (SOA).md
created: 2026-10-09
---

## [F-001] Reading/objective text mangled by the syllabus extractor
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-09T20:35Z/cdb5
- date: 2026-10-09
- severity: minor
- status: open
- locus: Learning Objectives / Source Material
- claim: IAA Risk Book: Reinsurance (section 9) reading: outcome codes '6a, c-d, f' had been spliced into the citation
- evidence: SOA syllabus PDF text (sha256:4dbbf9122436567ff8e22809f250e5be00e12897cd6b67c6ed52e3f53e05dcc9) prints the two as separate cells/paragraphs; .syllabus JSON carried the merge
- proposed_action: Fix scripts/syllabus_extract.py (CODES_RE, outcome lead-in), re-extract and regenerate the page
- applied: true
- fingerprint: 616fdb70347f

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-09T20:35Z/cdb5
- date: 2026-10-09
- status_set: verified
- confidence: high
- checks_run: Re-fetched the PDF 2026-10-09: sha256 identical to the page's syllabus block. Topic titles, weights, objectives, outcomes and bullets: syllabus_lint fidelity (word for word vs extracted JSON) 0 errors; syllabus_write --check: page = render of JSON. Independently, every prose, objective and reading line on the page (links stripped, punctuation-normalised) located in the PDF text layer; the only lines not found are the app-composed 'Outcomes …' sub-bullets and the PDF's own two-column table (PA's ISLR edition table, matched cell by cell). Sitting: soa.org's study page links this exact PDF.
- sources_checked: SOA, Nov 2026/Mar 2027 syllabus PDF for GI-201, all pages, sha256:4dbbf9122436567ff8e22809f250e5be00e12897cd6b67c6ed52e3f53e05dcc9 — https://www.soa.org/globalassets/assets/files/edu/2026/gi-201/2026-2027-gi-201-syllabus.pdf; SOA exam study-materials page, read 2026-10-09: links this syllabus PDF as the current edition
- note: Verified high. Wave 2 mechanical pass (docs/verification-plan.md §5). Concept-link targets were not judged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-09T20:35Z/cdb5
- date: 2026-10-09
- status_set: verified
- confidence: high
- checks_run: Re-check after a link-only regeneration (single words with no concept page are no longer linked; chunker trims trailing participles). syllabus_lint fidelity 0 errors; syllabus_write --check clean; every prose, objective and reading line, links stripped, again located in the PDF text fetched earlier today (same sha256).
- sources_checked: SOA, Nov 2026/Mar 2027 syllabus PDF for GI-201, all pages, sha256:4dbbf9122436567ff8e22809f250e5be00e12897cd6b67c6ed52e3f53e05dcc9 — https://www.soa.org/globalassets/assets/files/edu/2026/gi-201/2026-2027-gi-201-syllabus.pdf
- note: Verified high. Words unchanged; only link markup changed.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-10T00:02Z/6b32
- date: 2026-10-10
- status_set: verified
- confidence: high
- checks_run: Re-check after a link-only regeneration (Phase C alias table: variant spellings now point at the concept page they mean). syllabus_lint fidelity 0 errors; syllabus_write --check clean; the page with links stripped is byte-identical to the version verified on 2026-10-09 (same source PDF, same sha256).
- sources_checked: SOA, Nov 2026/Mar 2027 syllabus PDF for GI-201, all pages, sha256:4dbbf9122436567ff8e22809f250e5be00e12897cd6b67c6ed52e3f53e05dcc9 — https://www.soa.org/globalassets/assets/files/edu/2026/gi-201/2026-2027-gi-201-syllabus.pdf
- note: Verified high. Words unchanged; only link markup changed. Concept-link targets were not judged.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-10T08:57Z/4697
- date: 2026-10-10
- status_set: verified
- confidence: high
- checks_run: Re-check after a link-only regeneration (Phase D alias table: variant spellings now point at the concept page they mean). syllabus_lint fidelity 0 errors; syllabus_write --check clean; the page with links stripped is byte-identical to the version verified before it (same source PDF, same sha256).
- sources_checked: SOA, Nov 2026/Mar 2027 syllabus PDF for GI-201, all pages, sha256:4dbbf9122436567ff8e22809f250e5be00e12897cd6b67c6ed52e3f53e05dcc9 — https://www.soa.org/globalassets/assets/files/edu/2026/gi-201/2026-2027-gi-201-syllabus.pdf
- note: Verified high. Words unchanged; only link markup changed. Concept-link targets were not judged.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-10T09:03Z/80ef
- date: 2026-10-10
- status_set: verified
- confidence: high
- checks_run: Re-check after a link-only regeneration (Phase D alias table, slash-separated phrases such as "legal cases/issues" now point at the concept page they mean). syllabus_lint fidelity 0 errors; syllabus_write --check clean; the page with links stripped is byte-identical to the version verified before it (same source PDF, same sha256).
- sources_checked: SOA, Nov 2026/Mar 2027 syllabus PDF for GI-201, all pages, sha256:4dbbf9122436567ff8e22809f250e5be00e12897cd6b67c6ed52e3f53e05dcc9 — https://www.soa.org/globalassets/assets/files/edu/2026/gi-201/2026-2027-gi-201-syllabus.pdf
- note: Verified high. Words unchanged; only link markup changed. Concept-link targets were not judged.

## [C-006] Validation pass — verified (delta re-check)
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-17T22:54Z/ad0b
- date: 2026-10-17
- status_set: verified
- confidence: high
- checks_run: Delta re-check after PR #1629 (commit 3ee3ec5, 'retarget exam links'). Last verified 2026-10-10 at commit 92845495: that version's recorded content_hash recomputes. git diff 92845495..HEAD: 4 line(s) changed, all in Readings/Source Material reading lines; with [[target|display]] reduced to its display text the page is byte-identical to the verified version (only link targets moved). Every new target resolves to an existing Resources/Books page describing the document the citation names, and each target page's On the syllabus callout names this exam. Syllabus PDF re-fetched today: sha256 identical to the page's syllabus block; each changed reading line, links stripped, located verbatim in the PDF text. syllabus_lint fidelity (every topic, weight, objective, outcome and sub-item word for word vs .syllabus JSON): 0 errors. SOA's exam page for this exam, fetched today, links this one syllabus PDF.
- sources_checked: SOA, Nov 2026/Mar 2027 syllabus PDF for GI-201, all pages, sha256:4dbbf9122436567ff8e22809f250e5be00e12897cd6b67c6ed52e3f53e05dcc9 — https://www.soa.org/globalassets/assets/files/edu/2026/gi-201/2026-2027-gi-201-syllabus.pdf
- note: Verified high. Words unchanged since the 2026-10-10 verification; only reading-link targets moved, each to the page for the same document. Concept-link targets were not changed by the delta and were not judged.

## [C-007] Validation pass — verified (delta re-check)
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:49Z/a769
- date: 2026-10-18
- status_set: verified
- confidence: high
- checks_run: Delta re-check after a link-only re-render (syllabus_write.py: reading links kept as the page chose them, cut-short phrases grown to the page they name, noise links dropped; content plan Phase 3, C17). The verified version is the one at 3a78434d. 5 line(s) changed; with links reduced to their text and *Key concepts:* lines set aside, the page is byte-identical to the verified version. Syllabus PDF re-fetched today: sha256 identical to the page's syllabus block. syllabus_lint fidelity (every topic, weight, objective, outcome and sub-item word for word vs .syllabus JSON): 0 errors; syllabus_write --all --check clean.
- sources_checked: SOA, Nov 2026/Mar 2027 syllabus PDF for GI-201, all pages, sha256:4dbbf9122436567ff8e22809f250e5be00e12897cd6b67c6ed52e3f53e05dcc9 — https://www.soa.org/globalassets/assets/files/edu/2026/gi-201/2026-2027-gi-201-syllabus.pdf
- note: Verified high. Words unchanged; only link markup changed. Concept-link targets were not judged.

## [F-002] Edmunds page range was cut off at 'pp. 4-'
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/a9a5
- date: 2026-12-23
- severity: minor
- status: open
- locus: Regulation readings and Source Material, Edmunds
- claim: The Edmunds reading (outcome 2c) gives its pages as 'pp. 4-', with no last page.
- evidence: SOA, GI 201 syllabus, March 2027, PDF pp.1-9, sha256:fc53e9f750a790647125e4ef749431ea5bb4fbe35148bf13525eccd4a2a1a1ab — https://www.soa.org/globalassets/assets/files/edu/2026/gi-201/2027-gi-201-syllabus.pdf, p.3: 'pp. 4-11'. The '11' falls on the next line of the PDF.
- source_rank: 1
- proposed_action: Write 'pp. 4-11' in both places.
- applied: true
- fingerprint: d85e6ac6eba0

## [F-003] Source Material shows one section range for two readings that have several
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/a9a5
- date: 2026-12-23
- severity: minor
- status: open
- locus: Source Material, IAA Risk Book: Non-Life Perils and Coverages; IAA Risk Book: Reinsurance
- claim: Source Material gives Non-Life Perils and Coverages as 'sections 3-7, and 8.1-8.2' and Reinsurance as 'sections 2-4, 7 and 11' for every outcome listed under them.
- evidence: SOA, GI 201 syllabus, March 2027, PDF pp.1-9, sha256:fc53e9f750a790647125e4ef749431ea5bb4fbe35148bf13525eccd4a2a1a1ab — https://www.soa.org/globalassets/assets/files/edu/2026/gi-201/2027-gi-201-syllabus.pdf: those ranges are for outcomes 1h and 1i only. Non-Life Perils and Coverages is also assigned in sections 8.5-8.7 (2a, 2c), 8.3-8.4 (2e) and 8.10 (3a). Reinsurance is also assigned in section 10 (2i) and section 9 (6a, c-d, f). The Readings list under each topic has them right.
- source_rank: 1
- proposed_action: Give each outcome line its own sections.
- applied: false
- fingerprint: 14b875e6e27f

## [F-004] General Insurance Company Operations links to the 2025 study note, which the new syllabus replaces
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/a9a5
- date: 2026-12-23
- severity: minor
- status: open
- locus: Source Material, General Insurance Company Operations
- claim: The reading is described as 'available January 2027' but its link opens the page for the May 2025 study note.
- evidence: SOA, GI 201 syllabus, March 2027, PDF pp.1-9, sha256:fc53e9f750a790647125e4ef749431ea5bb4fbe35148bf13525eccd4a2a1a1ab — https://www.soa.org/globalassets/assets/files/edu/2026/gi-201/2027-gi-201-syllabus.pdf: outcomes 1a-g and 1j are assigned 'General Insurance Company Operations, SOA, available January 2027'. The linked page describes the May 2025 note, which the previous syllabus assigned for 1a-g only.
- source_rank: 1
- proposed_action: Write a page for the 2027 note once the SOA publishes it, and link to that.
- applied: false
- fingerprint: c17ab00831c0

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/a9a5
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The IAA Risk Book: Reinsurance reading under topic 6 now reads 'section 9 (6a, c-d, f)', as the March 2027 syllabus prints it.

## [C-008] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/a9a5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every objective, weight, reading, task code and page or chapter limit, and the opening facts, compared with the source; links compared by the words they show.
- sources_checked: SOA, GI 201 syllabus, March 2027, PDF pp.1-9, sha256:fc53e9f750a790647125e4ef749431ea5bb4fbe35148bf13525eccd4a2a1a1ab — https://www.soa.org/globalassets/assets/files/edu/2026/gi-201/2027-gi-201-syllabus.pdf
- note: The page holds to the March 2027 syllabus after one correction. Two minor findings about the Source Material list stay open.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:08Z/a9a5
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Both places now read 'pp. 4-11'.

## [C-009] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T00:11Z/e206
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The March 2027 syllabus was downloaded again and has the same sha256. Every objective, weight, reading and page or section limit was matched to its text; outcome codes are unchanged since the last check. The one line added since then, the key concept Punitive Damages under outcome 9 (3i), is the vault's addition and is marked as one. It fits: the Geneva Association report assigned for 3h-i discusses punitive damages.
- sources_checked: SOA, GI 201 syllabus, March 2027, PDF pp.1-9, sha256:fc53e9f750a790647125e4ef749431ea5bb4fbe35148bf13525eccd4a2a1a1ab — https://www.soa.org/globalassets/assets/files/edu/2026/gi-201/2027-gi-201-syllabus.pdf; Geneva Association, Social Inflation: Navigating the evolving claims environment, December 2020, PDF pp. 11, 17 and 29 (punitive damages), sha256:f975a794417da3b1b39de8321264231219cfd9ac8baa3e56f287df935f63572e — https://www.genevaassociation.org/sites/default/files/research-topics-document-type/pdf_public/social_inflation_web_171220.pdf
- note: The SOA note on tort law, also assigned for 3i, comes out in January 2027 and could not be read. F-003 and F-004 stay open.
