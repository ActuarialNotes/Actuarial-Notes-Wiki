---
id: "capstone-an-337"
exam: "Exam ACIA-CAPSTONE"
topic: "Security (Finance)"
learning_objective: "A3. Business, economics, and finance"
difficulty: easy
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Security+(Finance)
  - Concepts/Short+Selling
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c4b
  content_hash: sha256:6f6c05f3171bb1a1a8d2aacfc68a438989179433827a6277203d8765426da51e
  sources:
    - "U.S. SEC, Bid Price/Ask Price, sha256:ced23383b282e42fdd6a3088a239651e842a498ffdae350c43b206aa33894302 — https://www.investor.gov/introduction-investing/investing-basics/glossary/ask-price"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-337.md
---

A dealer quotes a share at \$18.20 and \$18.35. An investor wants to open a short position and close it a moment later, before the quote changes. Ignoring commissions, what is the investor's result for each share?

- A) A loss of \$0.15
- B) A loss of \$0.075
- C) Zero
- D) A gain of \$0.075
- E) A gain of \$0.15

## Explanation

**A is correct.** The investor sells short at the dealer's bid of \$18.20 and buys back at the ask of \$18.35, so the round trip costs the whole spread of \$0.15.

**Why not the others:**

- **B**: Half of the spread is the cost of one trade, measured from the mid price. A round trip has two trades.
- **C**: The price didn't change, but every trade has a cost.
- **D**: This has half the spread as a gain. The dealer earns it, not the investor.
- **E**: The dealer sells at the ask and buys at the bid. This would be the dealer's gain. The spread costs the investor the same whether a long or a short position is opened.

Source: U.S. SEC, *Bid Price/Ask Price* (https://www.investor.gov/introduction-investing/investing-basics/glossary/ask-price); Actuarial Notes, *Security (Finance)* and *Short Selling*.
