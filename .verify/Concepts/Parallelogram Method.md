---
target: Concepts/Parallelogram Method.md
created: 2026-10-31
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:29Z/275d
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: six steps, geometric formulas (triangle/parallelogram/trapezoid, fn. 14), uniform-writing assumption, diagonal vs vertical (law-mandated) lines, policy-year parallelograms, six-month policies earning faster, the two weaknesses (boat owners; class-level changes making the premium unacceptable for classification ratemaking, hence extension of exposures) against Werner pp. 73-80; on-level factor uses the latest index even after the experience period (p. 76); independent recomputation before reading answers: indices 1.04, 1.1180, 1.15154; CY22 areas 0.125/0.59375/0.28125, avg 1.05694, OLF 1.0895; CY23 1.11661, 1.0313; CY24 1.14211, 1.0083; on-level EP $10,350,250 / $10,725,520 / $11,091,300 (at the rounded factors); six-month trapezoid 0.50, OLF 1.0476 vs annual 1.0699 (+2.1%); wiki-links
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch. 5 pp. 73-80 (PDF pp. 85-92), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Method, formulas and both examples check against Werner Ch. 5. No findings.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:21Z/1a50
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Six steps, uniform writing, line slopes, area formulas (footnote 14), policy year parallelograms, six-month policies and both weaknesses read against pp.73-80. Annual example uses Werner & Modlin's rate changes: areas 0.125, 0.375, 0.500, average 1.0963 and factor 1.0431 for 2011, and 1.1464 and 0.9975 for policy year 2012 all match pp.75-78. Recomputed: 1.1363 for 2010, 1.15175 and 0.9928 for 2012; six-month trapezoid 0.50, 1.050 and 1.0476; 1.0699 and 2.1% in the trap.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.5 pp.73-80 (PDF pp.85-92), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: No findings. Medium: the 2010 and 2012 calendar year factors and the six-month example are not in the book and rest on recomputation by its method.

## [F-001] The area formula's label gives one of its three conditions
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- severity: minor
- status: open
- locus: section 'The areas', formula for A_new
- claim: A_new = (1 - p)^2 / 2 for annual policies.
- evidence: Werner & Modlin Ch.5 p.74 (PDF p.86): 'the policies are annual and the rate changes apply to policies effective on or after the date (i.e., do not apply to policies in mid-term)'. Page 75 finds the areas with 'the assumption that the distribution of policies written is uniform over time'. A change mandated by law on policies in force is a vertical line (pp.78-79), and its new level takes the share 1 - p of the year. The page says all this in the text, but the formula is also printed without the text.
- source_rank: 2
- proposed_action: Put the other two conditions beside 'for annual policies', in the page's own words.
- applied: true
- fingerprint: 111d745360a6

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: The formula now says it is for annual policies written evenly, when the change applies to policies written on or after its date.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: The box against Werner & Modlin pp.73-75 and footnote 14: triangle areas, annual policies, uniform writings, and changes that apply only to policies effective on or after the date. Vertical line for a law change against pp.78-79, six-month geometry against p.77. Recomputed: areas 0.125, 0.500 and 0.28125, factors 1.1363, 1.0431, 0.9928 and 1.0699. One finding opened, fixed and closed. Read the edit and the whole page. Claims the edit did not touch rest on the earlier check (2027-01-02T02:21Z/1a50) and were not checked again.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.5 pp.73-80 (PDF pp.85-92), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Checked after an edit that split paragraphs or moved a condition into a formula.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Only the words of the condition were broken over more lines. The formula and its three conditions against Werner & Modlin Ch.5 pp.74-75 (PDF pp.86-87): annual policies, uniform writings, and changes that apply to policies effective on or after the date; a triangle of half base times height. Undoing the edit reproduces the content hash recorded at the earlier check of this run exactly, so no term, symbol or word changed beyond what is named here. Everything else stands on the earlier pass of this run (2027-01-02T03:47Z/4016) and, through it, on run 2027-01-02T02:21Z/1a50; it was not checked again.
- sources_checked: Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.5 pp.73-80 (PDF pp.85-92), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf
- note: Re-check after a layout edit. Of the sources listed, only Werner & Modlin was reopened, at the pages named.
