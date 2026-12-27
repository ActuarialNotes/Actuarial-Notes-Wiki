---
id: "cp351-qfipm-2022s-q1"
exam: "Exam CP-351"
originally_exam: "Exam QFIPM"
topic: "Asset-Liability Management"
learning_objective: "Objectives of Asset Liability Management"
difficulty: hard
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Asset-Liability+Management
  - Concepts/Interest+Rate+Risk
  - Concepts/Asset+Allocation
  - Concepts/Interest+Rate+Derivative
  - Concepts/Immunization
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:fd281adfbf6737dc85597523cb6b1b149a7e4a1288d178b901245e9156edefbb
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.21-22, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.25-27, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-qfipm-2022s-q1.md
---

XYZ Insurance has recently created an ALM team to help manage economic risks for its traditional life insurance block of business. Your manager informs you that the block is comprised entirely of whole life insurance policies issued to young lives and is currently backed by a portfolio consisting of a mix of corporate and government bonds.

Senior management is concerned with the level of risk exposure for this block of business.

## Part a (1 point)

Describe two ALM-related risks that this block of business is exposed to.

### Explanation

Applicable ALM-related risks include, but are not limited to:

- Interest rate risk: Risk of gains and losses generated on a portfolio through reinvestment and disinvestment activities
- Liquidity risk: Risk of having insufficient liquid assets to service liability payments
- Credit risk: Risk of gains and losses through defaults or changes in credit spreads on risky assets
- Currency risk: Risk associated with backing liabilities with assets in a different currency
- Asset-liability mismatch risk (C3 risk): Risk of losses from assets and liabilities moving in opposing directions

### Examiner Report

Candidates performed brilliantly on this section. Most candidates described at least two ALM-related risks to which the business was exposed.

## Part b (2 points)

Your team is investigating different asset strategies for managing this block of business. Senior management has mentioned that, since the liabilities have a long duration, they are concerned about interest rate exposure, particularly at the long-term end of the yield curve. The team is currently investigating two strategies:

X. Immunization

Y. Interest Rate Swap Overlay

Assess the appropriateness of each strategy with regards to addressing senior management's concerns.

### Explanation

- Immunization addresses interest rate risk by ensuring that, among other things, the duration of the assets equals the duration of the liabilities
- By its nature, immunization covers small changes in the yield curve
- Immunization only addresses parallel shocks – if management is concerned about specific interest rate tenors then immunization would not be an adequate strategy
- There may also be issues with implementing an immunization strategy if there are no traditional fixed income assets available in the market that have sufficient duration

Interest Rate Swap Overlay:

- Interest rate swaps are an effective tool to execute ALM strategies and facilitate risk optimization of a portfolio
- Interest rate swaps can be used to target specific durations, or extend the duration of an asset portfolio
- Company does not have interest rate swaps in its current portfolio, so may need to hire/gain expertise with this new type of asset
- An interest rate swap overlay would do a better job at addressing senior management's concerns relative to an immunization approach

### Examiner Report

Candidates performed below average on this question. Successful candidates provided adequate commentary on both the immunization and interest rate swap overlay. Some candidates only provided sufficient comments on the immunization strategy.

## Part c (1.5 points)

Due to the low interest rate environment, senior management is concerned about asset yields and is investigating ways to improve the performance of the block. Your team is investigating the addition of equities to the portfolio, implemented using a carve out strategy.

Propose a carve out strategy for this block of business.

### Explanation

The following approaches can be used to implement a carveout strategy for a block. Note that candidates only needed to provide one method to achieve full points.

Method 1:

- A carve out point is established for investments (i.e. the period after which investments will be allocated to equities)
- Construct an immunized portfolio using bonds up until the carve out point
- Calculate/hold the required amount of equities for cash flows after the carve out point

Method 2:

- Determine the amount of equities that will be held as part of the portfolio
- Based on the amount of equities held, determine the corresponding carve out point for liability cash flows
- Construct an immunized portfolio using bonds up until the carve out point

### Examiner Report

Candidates performed as expected on this question. Successful candidates identified approaches to identify carve out points, as well as how assets are treated before and after the carve-out point. One common mistake was that candidates did not mention needing to immunize the liabilities.

## Part d (1.5 points)

Critique the decision to add equity to the portfolio.

### Explanation

Examples of statements in favor/against the decision include, but are not limited to:

- Equity provides an attractive method to improve investment performance
- Can set carveout point to be after the longest duration bond is available to minimize impacts to interest rate risk
- Using equities to manage returns may expose the portfolio to greater interest rate risk, as well as expose the insurance company to equity risk
- Addition of equity may result in higher capital/reserve requirements, which may be against the best interests of the insurance company
- May require more sophisticated modelling approaches (e.g. stochastic processes) to ensure asset adequacy

### Examiner Report

Candidates performed as expected on this question. Those candidates that provided several critiques with commentary on the decision to add equity to the portfolio received full credit. Some candidates did not provide supporting statements.
