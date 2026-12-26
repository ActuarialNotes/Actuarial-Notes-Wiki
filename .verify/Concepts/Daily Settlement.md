---
target: Concepts/Daily Settlement.md
created: 2026-12-23
---

## [F-001] A bond futures price was placed above the forward price
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/1181
- date: 2026-12-23
- severity: major
- status: open
- locus: Total gain and the forward contract
- claim: The page said a bond futures price tends to rise with interest rates, so it is a little above the forward price.
- evidence: Bond prices fall when rates rise (SEC Investor Bulletin). Ritchken, chapter 2, p. 8, says a futures price that moves against interest rates is lower than the forward price.
- source_rank: 3
- proposed_action: Say that a bond futures price is a little below the forward price.
- applied: true
- fingerprint: 4da35ece8bb7

## [F-002] Variation margin was described only as the deposit after a margin call
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/1181
- date: 2026-12-23
- severity: minor
- status: open
- locus: The margin account
- claim: It said the deposit made after a margin call is variation margin.
- evidence: The CFTC Glossary defines variation margin as a payment made daily or intraday for price movement. The top of the page and Central Clearing use it that way.
- source_rank: 3
- proposed_action: Define it as the daily payment.
- applied: true
- fingerprint: 40fa9e22fdee

## [F-003] The period covered by initial margin had no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/1181
- date: 2026-12-23
- severity: minor
- status: open
- locus: The margin account
- claim: It said initial margin covers a day or two of large moves.
- evidence: 17 CFR 39.13(g)(2)(ii) sets a minimum of one day for futures.
- source_rank: 3
- proposed_action: Use the one-day minimum.
- applied: true
- fingerprint: aea858b1468c

## [F-004] The time of the settlement price was too narrow
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/1181
- date: 2026-12-23
- severity: minor
- status: open
- locus: After the daily gain formula
- claim: It said the settlement price comes from trades just before the close of trading.
- evidence: CME Group sets Treasury futures from trades just before 14:00, while trading continues to 16:00.
- source_rank: 3
- proposed_action: Refer to a fixed time of day.
- applied: true
- fingerprint: 8352c2e880f2

## [F-005] The forward contract link went to a general page
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/1181
- date: 2026-12-23
- severity: nit
- status: open
- locus: Total gain and the forward contract
- claim: The link opened Derivative Instrument.
- evidence: The vault now has a Forward Contract page.
- source_rank: 4
- proposed_action: Link to it.
- applied: true
- fingerprint: c7f6b0e406b0

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/1181
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The paragraph now says this and matches the source.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/1181
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The definition was corrected.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/1181
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/1181
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Reworded.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/1181
- date: 2026-12-23
- resolves: F-005
- status: resolved
- note: The link was changed.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:43Z/1181
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Read the whole page. The definition, margin terms, withdrawals, settlement price, convergence, futures against forward price, and the bond case were read in the sources listed. Both margin account examples were recomputed and match; their prices and margins are made up. The gain, balance and deposit formulas put the sources' rules into symbols, and Question 32 of the SOA set runs the same account with interest. That the hedge in the oil example works while the call strains cash is the page's own reasoning, supported only by the general point on margin calls in the Comptroller's Handbook. Symbols agree with Futures Contract.
- sources_checked: CFTC Glossary, margin, margin call, mark-to-market, settlement price, variation margin, convergence, sha256:daa8c39342f344eb32c02f1ee298c70ceb65f20d0483bab28a87880c3f9ccc9f — https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/CFTCGlossary/index.htm; CME Group, Mark-to-Market, daily settlement prices and daily profit and loss, sha256:b2b2de60e3beb85cc068bd7f3a5e8182787be443edaf00be5ece18a123c7ecc4 — https://www.cmegroup.com/education/courses/introduction-to-futures/mark-to-market.html; CME Group, Margin: Know What Is Needed, initial margin, maintenance margin and margin calls, sha256:98d17d69365bbeeabdc22552e808bf1367efd9cc4060c0d75aae1e4e9293c3ae — https://www.cmegroup.com/education/courses/introduction-to-futures/margin-know-what-is-needed.html; 17 CFR 39.13, paragraphs (g)(2)(ii) and (g)(8)(iii), sha256:ac6ce81a987bfa4995a8f3545833b5fd9e445010fe27f5d53f1e20ca785a0831 — https://www.law.cornell.edu/cfr/text/17/39.13; 17 CFR 39.14, paragraphs (a)(1) and (b), sha256:24a41dd88aa541bd1bfa754fe73b41095f599af427d7f888171e6aa4bdbd719d — https://www.law.cornell.edu/cfr/text/17/39.14; Ritchken, Forward and Futures Prices, chapter 2 (Case Western, 1999), pp. 2, 5, 7 and 8, Properties 2 and 4 and the bond example, sha256:81a4d1bc854292d14850b2802b0a4bb95f1f55b0247561413bc58166c32b6927 — https://faculty.weatherhead.case.edu/ritchken/textbook/chapter2ps.pdf; Haugh, Forwards, Swaps, Futures and Options (Columbia, 2016), pp. 6-8, sha256:6a3caf17b5eb58b25a68e5758bb1885d94d1d7ce4174b3f13319f2d442c5bd02 — https://www.columbia.edu/~mh2078/FoundationsFE/for_swap_fut-options.pdf; SOA, Exam IFM Derivatives Sample Questions and Solutions, Question 32, pp. 16 and 66, sha256:cc7a79d610e7057202ab0ac5c7164f6ff997459341fdcdbefbd9f81cff13f29b — https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-derivatives-questions-solutions.pdf; Comptroller's Handbook, Risk Management of Financial Derivatives, p. 42, liquidity demands from margin calls, sha256:096e090e2070ac6711b8375c1e81197975223b66c253f3dc35c48eadeb569391 — https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/risk-mgmt-financial-derivatives/pub-ch-risk-mgmt-financial-derivatives.pdf; SEC Investor Bulletin, Interest Rate Risk, p. 1, sha256:d5b79cb39509094b353f59f92ad08c634a6336cbf75e7687dde1b1c038038d7b — https://www.sec.gov/files/ib_interestraterisk.pdf
