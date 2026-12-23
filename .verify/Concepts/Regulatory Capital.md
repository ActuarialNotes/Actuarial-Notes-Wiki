---
target: Concepts/Regulatory Capital.md
created: 2026-12-23
---

## [F-001] Wrong LICAT scalar
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- severity: major
- status: open
- locus: Canada section
- claim: The page gave a 1.05 scalar in the base solvency buffer.
- evidence: OSFI, LICAT 2025, section 1.1.5, p. 6: the sum is "multiplied by a scalar of 1.0" (also section 11.3, p. 207). Changed to 1.0.
- source_rank: 1
- applied: true
- fingerprint: 8bd31ca4b6b3

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed on the page from the source named in the finding.

## [F-002] Trend test range and missing operational risk charge
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- severity: major
- status: open
- locus: U.S. risk-based capital section
- claim: The page put the trend test "just above 200%" and left out the operational risk charge.
- evidence: NAIC RBC for Insurers Model Act (MO312), section 3, p. 4: the trend test applies between the company action level and 3.0 times the authorized control level. NAIC Life RBC instructions, LR031 (proposal 2024-24-L, PDF p. 15): an operational risk charge of 3.00% of RBC after covariance is added, offset by the C-4a charge. Both now stated.
- source_rank: 1
- applied: true
- fingerprint: 3d99d7a245c3

## [F-003] The MCT was described with LICAT's term and the wrong relation
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- severity: major
- status: open
- locus: Canada section
- claim: The page said the MCT's base solvency buffer is 1.5 times capital required.
- evidence: OSFI, MCT 2024, sections 1.1.1 to 1.1.2: requirements are computed at the target level, less the diversification credit, and divided by 1.5 to give minimum capital required. The guideline never uses "base solvency buffer", which is LICAT's term. Reworded.
- source_rank: 1
- applied: true
- fingerprint: d23eb6a06d56

## [F-004] Overstated effect of the wrong divisor, and an unsupported comparison
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- severity: minor
- status: open
- locus: Trap card; Regulatory and economic capital
- claim: The page said that dividing by the full RBC always puts the insurer two action levels too low, and compared both capital measures with embedded value and EVA.
- evidence: Halving a ratio of 420% gives 210%, which crosses no action level, so "two levels" is not general. No source opened supports the embedded value and EVA sentence. The first is reworded and the second removed.
- source_rank: 1
- applied: true
- fingerprint: 8275b7ae57c5

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Fixed on the page from the source named in the finding.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Fixed on the page from the source named in the finding.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Fixed on the page from the source named in the finding.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/b689-b
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every definition, formula term, action level, target and confidence level read at the place named; the example recomputed in code (240.24, 191.5%, 224.87, 204.6%, saving 15.4); page shape checked.
- sources_checked: NAIC, Risk-Based Capital for Insurers Model Act (MO312), sections 1 and 3, PDF pp. 2–4, sha256:973063eff4e1d044765b1d06e88d025da452d900d587faadd85528ba4c45bf63 — https://content.naic.org/sites/default/files/model-law-312.pdf; NAIC, Life Risk-Based Capital Working Group materials, June 18, 2025, PDF pp. 23–24, 27 and 54 (LR031: formula, 3% operational risk, authorized control level at 50%), sha256:b2cdab84d0e9599433d05101220564e4e7bd663fb4388582d97c9b967ad62cb4 — https://content.naic.org/sites/default/files/call_materials/Agenda&Materials%20LRBC%2006-18-25.pdf; NAIC, Life RBC instructions in proposal 2024-24-L, PDF p. 15, sha256:94eb365173f7df61b82921f83b60b6b3bd3eeb1114590b8710b30ad8b084752d — https://content.naic.org/sites/default/files/inline-files/2024-24-L%20Principle-based%20bond%20project%20(LRBC)%20(2025).pdf; SOA Research Institute, Regulatory Capital Adequacy for Life Insurance Companies: A Comparison of Four Jurisdictions, July 2023, PDF pp. 11–16 and 19, sha256:52bf075234ccced28653289e04b2c617ac1f73f769c27680dd1d2955482abd5e — https://www.soa.org/globalassets/assets/files/resources/research-report/2023/erm-191-reg-capital-with-final-visuals.pdf; OSFI, Life Insurance Capital Adequacy Test 2025, sections 1.1.1, 1.1.5, 1.2, 2.1 and 11.3, sha256:4953dacbdecc6e2b248447bfe65ebfef59788988c6cb02f905f12eabebd459f5 — https://www.osfi-bsif.gc.ca/sites/default/files/documents/2025-licat-guideline-ligne-directrice-tsav-en.pdf; OSFI, Minimum Capital Test Guideline (2024), sections 1.1.1, 1.1.2 and 1.2.1, sha256:598ed65ac72d4b0259dd2d4a6435e119dfd8093acd1011496cf0950b70bbc3d0 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2024; OSFI Guideline A-4, Regulatory Capital and Internal Capital Targets, pp. 3–5, sha256:f68346b481f701b9a9ccac13cac872c8e7c009c96d2a7a51b66e523c00e6b1fa — https://www.casact.org/sites/default/files/2021-03/6C_OSFI_Target_Capital.pdf; Directive 2009/138/EC (Solvency II), Articles 75, 101 and 112, sha256:860510f79ac4b4a072bbd04d2e44493e3cfe0b1127ac2628a8c0eb30232c5122 — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32009L0138; IAIS, Insurance Capital Standard, Level 1 and Level 2 texts, December 2024, L1-79 and L1-80, PDF p. 44; market-adjusted valuation, p. 12, sha256:ca65a22394baa07d4241441d4fc267deedce5597ed96a28a82b1f83522c305e0 — https://iaisweb.org/uploads/2024/12/ICS-Level-1-and-Level-2-texts.pdf
- note: In December 2026 the NAIC was still considering a new correlation formula for life insurers. The page gives the formula in force.
