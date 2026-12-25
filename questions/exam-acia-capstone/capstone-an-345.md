---
id: "capstone-an-345"
exam: "Exam ACIA-CAPSTONE"
topic: "Financial Risk"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: matching
bloom: analyze
wiki_link:
  - Concepts/Financial+Risk
  - Concepts/Option+Trading+Strategy
answer: "1B 2C 3A 4D"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:ce51ac87e5cf212ded616141091185d4f159a07e57f61048937659acbd056e38
  sources:
    - "https://www.m-x.ca/f_publications_en/strategy_short_ratio_call_spread_en.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-345.md
---

Match each investor's position or view to the option strategy that fits it. One strategy is not used.

## Items
1. Owns a share, wants a floor on its value, and will give up large gains to avoid paying a net premium
2. Expects a large move after a court ruling but doesn't know its direction
3. Expects a moderate rise and wants both the cost and the largest loss to be small and known
4. Expects the price to stay close to its present level, and wants a limited loss if that is wrong

## Matches
- A) Bull call spread
- B) Collar
- C) Straddle
- D) Butterfly spread
- E) Ratio spread with two calls written for each one bought

## Explanation

**Item 1: B.** A collar buys a put and pays for it by writing a call at a higher strike.

**Item 2: C.** A straddle holds a call and a put with the same strike, so it gains from a large move either way.

**Item 3: A.** A bull spread buys a call and writes one with a higher strike. The premium received lowers the cost, and the largest loss is the net premium.

**Item 4: D.** A butterfly pays most when the price ends at the middle strike, and it can lose only its small net premium.

The ratio spread (E) also gains if the price stays near the upper strike. The second written call has nothing behind it, so a sharp rise brings a loss without limit.

Items 2 to 4 are speculation: they take on risk to profit from a view. Item 1 manages a risk the investor already has.

Source: Montréal Exchange, *Short ratio call spread* (https://www.m-x.ca/f_publications_en/strategy_short_ratio_call_spread_en.pdf); Actuarial Notes, *Option Trading Strategy*.
