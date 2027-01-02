---
target: Concepts/Extension of Exposures.md
created: 2026-10-31
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:29Z/275d
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: definition, 'most accurate', computing power vs data hurdle, grouping only in simple-algorithm lines, schedule-rating debits/credits and reviewing their distribution over recent years against Werner p. 73; move of companies to extension of exposures for complex frequently changed personal auto and homeowners against p. 80; Friedland's re-rating 'computer-intensive ... may not be feasible' and aggregate rate-change alternative against Friedland p. 41; independent recomputation of the re-rating example (historical $453,500 + $339,500 = $793,000; current $497,125 + $347,147.50 = $844,272.50; OLF 1.0647, A 1.0962, B 1.0225; B overstated 4.1%, A understated 2.9%) and the schedule example (0.95/0.88 − 1 = 7.95%); wiki-links
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 5 pp. 71-73, 80 (PDF pp. 83-85, 92), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Third Version, July 2010), Ch. 3 p. 41 (PDF p. 41), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Every sourced statement matches Werner and Friedland; examples recompute. No findings.

## [F-001] Extension of exposures is called the method needed for class analyses
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: Paragraph on accuracy
- claim: so it is the method needed for classification and territorial analyses
- evidence: Werner & Modlin Ch.9 p.165 (PDF p.177), on bringing premium to the current rate level of each class: 'This is most accurately done via extension of exposures, though the parallelogram method can be performed at the class level if data limitations preclude use of extension of exposures.'
- source_rank: 2
- proposed_action: Call it the most accurate method, not the one needed.
- applied: true
- fingerprint: 05a82868ff2a

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: The clause now calls it the most accurate method for these analyses.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Procedure, data needs, and comparison with the parallelogram method. Recomputed 7,370 to 8,405; the four premiums 640 to 680, 790 to 900.50, 880 to 869 and 1,090 to 1,155.65; the factors 1.0962, 1.0225 and 1.0647; and 8.0%.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.5 pp.71-73, 80 (PDF pp.83-85, 92); Ch.9 p.165 (PDF p.177), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.3 p.35 (PDF p.41), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: The examples use the page's own figures.
