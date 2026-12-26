---
id: "f1fie-an-222"
exam: "Exam F1FIE"
topic: "Mortality"
learning_objective: "Guaranteed investment products and annuities"
difficulty: medium
type: matching
bloom: analyze
wiki_link:
  - Concepts/Mortality
  - Concepts/Lapse
  - Concepts/Basis+Risk
answer: "1C 2E 3A 4B"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:be262e019cf1af292ed73620cfc3e143a58c801bc3f8fea2deb803375d627332
  sources:
    - "Milliman, How effective is variable annuity guarantee hedging? (2016), p. 8, basis risk and gap risk, sha256:c150f51ce833e0e0c1410d184e53caa93b99101c1a0c485fd621d9651c1191fc — https://edge.sitecorecloud.io/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2016/variable-annuity-guarantee-hedging.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-222.md
---

An insurer hedges the guarantees on its segregated funds. Match each source of hedging error to the action that deals with it most directly.

## Items

1. The number of deaths in one year differs by chance from the number expected.
2. Policyholders keep their contracts when the guarantee is in the money, more often than the model assumes.
3. An actively managed fund earns 2% less than the index futures used to hedge it.
4. Implied volatility rises, and the guarantees become more costly though the index hasn't moved.

## Matches

- A) Regress fund returns on several index futures and hold the mix that follows the funds best
- B) Add long-dated index options to the hedge
- C) Sell to more lives, or reinsure part of the block
- D) Rebalance the futures more often
- E) Make the modelled rate of lapse depend on how far the guarantee exceeds the fund

## Explanation

**Item 1: C.** Chance differences between lives largely cancel in a large block, and reinsurance shares what is left. No market instrument pays when more policyholders die.

**Item 2: E.** The error is in the assumption. A lapse rate that falls as the guarantee moves into the money gives the hedge the right size.

**Item 3: A.** This is basis risk. It is reduced by choosing instruments that follow the fund more closely, though skill or luck in the fund's own selections remains.

**Item 4: B.** Futures have no exposure to implied volatility. Options do, and they gain when it rises.

**D** is the distractor. Rebalancing more often helps with index moves between trades. It does nothing for any of the four errors here.

Source: Milliman, [*How effective is variable annuity guarantee hedging?*](https://edge.sitecorecloud.io/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2016/variable-annuity-guarantee-hedging.pdf) (2016), on hedge strategies and on basis risk.
