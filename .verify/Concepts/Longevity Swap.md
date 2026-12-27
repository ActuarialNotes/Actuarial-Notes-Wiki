---
target: Concepts/Longevity Swap.md
created: 2026-12-23
---

## [F-001] Index swaps described as having shorter terms
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- severity: minor
- status: open
- locus: Indemnity and index-based swaps, table
- claim: Indemnity swaps often run until the last member dies and index-based swaps for a set number of years.
- evidence: Milliman (2015), pp.2-4, gives the range of terms for longevity swaps in general, from five to seven years up to full runoff, and its seven-year example is an indemnity swap.
- source_rank: 3
- proposed_action: Remove the row and give the range of terms for both kinds.
- applied: true
- fingerprint: 5baa6a159939

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page in this check.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence read against the sources; worked numbers recomputed in code; links, headings and exam objective lines read; three-year settlement table and Pension Risk Transfer page compared
- sources_checked: Milliman, Longevity Swaps on Guaranteed Annuities in South Africa (May 2015), pp.1-4 — https://edge.sitecorecloud.io/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2015/longevityswapssouthafricapdf.pdf (sha256 f716a57feaffcf6ff7da5507a64603af2e625d5b866799053bbce0566998b4a0); Willkie, Sun Life Financial and BCE longevity insurance transaction (March 2015) — https://willkie.com/news/2015/03/sun-life-financial-longevity-insurance-transaction (sha256 cecc923f1701a0667e9a48cd2cd1d73f687df670091bc083f21ff0ffb931972e); Osler, BCE Inc. representative work, longevity agreement of March 3, 2015 — https://www.osler.com/en/about-us/representative-work/bce-inc/ (sha256 5eaf9a8d8d90417374a615e026e645e248af057ee32df1a8d9848164c201cd87)
- note: Milliman's paper is written for South African annuity insurers. The description of the two legs, collateral and basis risk is general.
