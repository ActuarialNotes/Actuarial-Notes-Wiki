---
id: "capstone-an-119"
exam: "Exam ACIA-CAPSTONE"
topic: "Term Structure Theory"
learning_objective: "A2. Financial mathematics"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Term+Structure+Theory
  - Concepts/Yield+Curve
points: 8
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:c9ae546dc1a4bf2505fbcde9b92afea365602130b17591b690b12e61cee6abed
  sources:
    - "Bean, Determinants of Interest Rates (SOA study note FM-26-17), section 3.1, sha256:da8843eec15c93a271c0d75736343f17d32f71f4e80324c36b7da9a214940b90 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-determinants-interest-rates.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-119.md
---

The yields on Canadian government zero-coupon bonds are 3.0% for one year, 3.8% for ten years and 3.5% for thirty years. Surveys suggest that investors expect short-term rates to stay near 3.0% for decades.

## Part a (2 points)

Explain why the expectations theory alone can't account for this curve.

### Explanation

**Sample answer**

By the expectations theory, each long-term rate is built from expected short-term rates. If short-term rates are expected to stay near 3.0%, every term should yield about 3.0% and the curve should be flat. The ten-year and thirty-year yields are both higher.

## Part b (2 points)

Explain what the liquidity preference theory accounts for, and what it leaves unexplained.

### Explanation

**Sample answer**

It accounts for the rise from one year to ten years, since lenders want a premium for tying up their money for longer. That premium should keep growing with the term, or at least not shrink, so the theory doesn't explain why thirty-year bonds yield less than ten-year bonds.

## Part c (4 points)

Use the market segmentation and preferred habitat theories to explain the thirty-year yield. State how the two explanations differ, and what evidence would help you choose between them.

### Explanation

**Sample answer**

- Life insurers and pension plans owe payments decades from now and buy the longest bonds to match them. Heavy demand and a limited supply raise the price of thirty-year bonds and lower their yield.
- By *market segmentation*, these buyers stay at the long end whatever the yields are elsewhere, and other investors don't come in or out. The thirty-year yield depends only on supply and demand for that term.
- By *preferred habitat*, the same buyers prefer the long end but would move to ten-year bonds if the extra yield were large enough. So the gap between the two yields has a limit.
- Evidence would be how investors react when the gap changes. If pension plans move into ten-year bonds, or issuers bring out more thirty-year bonds, as the gap widens, preferred habitat fits better. If the amounts held don't respond to the gap, segmentation does.

Source: Bean, [*Determinants of Interest Rates*](https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-determinants-interest-rates.pdf) (Society of Actuaries study note FM-26-17, 2017), section 3.1, on why rates differ by term. The yields are the solution's own.
