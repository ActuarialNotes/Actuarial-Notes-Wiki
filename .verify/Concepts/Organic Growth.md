---
target: Concepts/Organic Growth.md
created: 2026-12-23
---

## [F-001] A reason for external growth had no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- severity: minor
- status: open
- locus: When external growth is the better choice
- claim: External growth is better when the industry has too much capacity.
- evidence: None of the sources opened supports this line. It was cut.
- source_rank: 3
- proposed_action: Cut the line.
- applied: true
- fingerprint: fa6d4e0b29fe

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed in the file from the source named in the evidence.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/47d3
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: Every statement and formula checked against the sources; every example worked again in code; shape check run
- sources_checked: OpenStax, Principles of Management, section 18.3, sha256:3830f180895a30f50b2a180d7d597422eea10763352881472849d7dcdb502bbf — https://openstax.org/books/principles-management/pages/18-3-external-sources-of-technology-and-innovation; OpenStax, Principles of Management, section 18.4, sha256:4bcc3ac4430e75a480062e843a502d62f41e866fc95331ae3330989ff03a0f32 — https://openstax.org/books/principles-management/pages/18-4-internal-sources-of-technology-and-innovation; Hitt, Hoskisson, Ireland and Harrison, Are Acquisitions a Poison Pill for Innovation? (1991), abstract, University of Richmond, sha256:0b15272ad1aeb8a58199adb6c900181ee8dc001664bb813055eb9b0577008d1b — https://scholarship.richmond.edu/management-faculty-publications/102; SOA, CP 311 Model Solutions, November 2025, pp. 5-8, sha256:9d2fcea85d73fc588c17151893b1ed2d0563be9c192b51681d7d4709814a512a — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp311-solutions.pdf
- note: Medium because the syllabus textbook could not be opened.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:18Z/b905
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: The line on an industry with too much capacity was put back in new words, with a source; the rest is unchanged since the last check
- sources_checked: OpenStax, Principles of Management, section 18.3, sha256:3830f180895a30f50b2a180d7d597422eea10763352881472849d7dcdb502bbf — https://openstax.org/books/principles-management/pages/18-3-external-sources-of-technology-and-innovation; OpenStax, Principles of Management, section 18.4, sha256:4bcc3ac4430e75a480062e843a502d62f41e866fc95331ae3330989ff03a0f32 — https://openstax.org/books/principles-management/pages/18-4-internal-sources-of-technology-and-innovation; Hitt, Hoskisson, Ireland and Harrison, Are Acquisitions a Poison Pill for Innovation? (1991), abstract, University of Richmond, sha256:0b15272ad1aeb8a58199adb6c900181ee8dc001664bb813055eb9b0577008d1b — https://scholarship.richmond.edu/management-faculty-publications/102; SOA, CP 311 Model Solutions, November 2025, pp. 5-8, sha256:9d2fcea85d73fc588c17151893b1ed2d0563be9c192b51681d7d4709814a512a — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp311-solutions.pdf; Perez-Saiz, Building New Plants or Entering by Acquisition? Bank of Canada Working Paper 2011-1, p. 20 of the file (a new plant adds capacity, a purchase takes over existing capacity), sha256:bc0e78f22fd5259cd948168e1e9326b95ae708b3ef20940fdd40e6973fdcb4d6 — https://oar-rao.bank-banque-canada.ca/record/2478/files/wp11-1.pdf
- note: Medium because the syllabus textbook could not be opened.

## [F-002] Premium link opened a section that does not cover the premium
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T00:11Z/e206
- date: 2026-12-24
- severity: minor
- status: open
- locus: comparison table, Main risk row, Acquisition
- claim: The word premium links to Business Valuation, Relative valuation.
- evidence: That section covers price multiples and never mentions an acquisition premium. The Mergers and Acquisitions page defines the premium for control and names paying too much as a main cause of failure.
- source_rank: 4
- proposed_action: The link now opens Mergers and Acquisitions.
- applied: true
- fingerprint: 59c1b8779f93

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T00:11Z/e206
- date: 2026-12-24
- status_set: verified
- confidence: medium
- checks_run: Link check only. With links reduced to the words they show, the page is the same as the version verified earlier on 2026-12-23, and each changed link was opened. The premium link was moved to Mergers and Acquisitions, which defines the premium and the risk of overpaying.
- sources_checked: OpenStax, Principles of Management, section 18.3, sha256:3830f180895a30f50b2a180d7d597422eea10763352881472849d7dcdb502bbf — https://openstax.org/books/principles-management/pages/18-3-external-sources-of-technology-and-innovation; OpenStax, Principles of Management, section 18.4, sha256:4bcc3ac4430e75a480062e843a502d62f41e866fc95331ae3330989ff03a0f32 — https://openstax.org/books/principles-management/pages/18-4-internal-sources-of-technology-and-innovation; Hitt, Hoskisson, Ireland and Harrison, Are Acquisitions a Poison Pill for Innovation? (1991), abstract, University of Richmond, sha256:0b15272ad1aeb8a58199adb6c900181ee8dc001664bb813055eb9b0577008d1b — https://scholarship.richmond.edu/management-faculty-publications/102; SOA, CP 311 Model Solutions, November 2025, pp. 5-8, sha256:9d2fcea85d73fc588c17151893b1ed2d0563be9c192b51681d7d4709814a512a — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp311-solutions.pdf; Perez-Saiz, Building New Plants or Entering by Acquisition? Bank of Canada Working Paper 2011-1, p. 20 of the file (a new plant adds capacity, a purchase takes over existing capacity), sha256:bc0e78f22fd5259cd948168e1e9326b95ae708b3ef20940fdd40e6973fdcb4d6 — https://oar-rao.bank-banque-canada.ca/record/2478/files/wp11-1.pdf
- note: Its sources were not opened again. Still medium because the syllabus textbook could not be opened.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T00:11Z/e206
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: Fixed on the page.
