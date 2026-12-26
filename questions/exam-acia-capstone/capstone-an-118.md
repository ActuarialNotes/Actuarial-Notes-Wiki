---
id: "capstone-an-118"
exam: "Exam ACIA-CAPSTONE"
topic: "Term Structure Theory"
learning_objective: "A2. Financial mathematics"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Term+Structure+Theory
answer: "E"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:4012c92c560f17ee033bf772933964848161c28c016382fc232bd87465de4531
  sources:
    - "Bean, Determinants of Interest Rates (SOA study note FM-26-17), section 3.1, sha256:da8843eec15c93a271c0d75736343f17d32f71f4e80324c36b7da9a214940b90 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-determinants-interest-rates.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-118.md
---

Today's one-year and two-year spot rates are 2.8% and 3.4%. An economist believes that the one-year rate will be 3.5% a year from now, and that lenders ask for a premium to lend for two years instead of one.

Which statement is consistent with these figures?

- A) The expectations theory holds exactly, because the curve slopes up and rates are expected to rise
- B) The forward rate is below the expected rate, so lenders prefer long loans
- C) The market segmentation theory is ruled out, because the two rates differ
- D) The premium in the forward rate is 0.6%, the difference between the two spot rates
- E) The premium in the forward rate is about 0.5%, as the liquidity preference theory would suggest

## Explanation

The one-year forward rate a year from now is ${}1.034^2/1.028 - 1 = 4.00\%$. The economist expects 3.5%, so the forward rate includes a premium of about 0.5%. A positive premium for lending longer is what the liquidity preference theory predicts. The answer is **E**.

**Why not the others**

- **A** The expectations theory would need the forward rate, 4.0%, to equal the expected rate, 3.5%.
- **B** The forward rate is above the expected rate.
- **C** Segmentation allows any pattern of rates, since each term has its own supply and demand.
- **D** The two-year spot rate is an average over both years. The rate for the second year alone is the forward rate.

Source: Bean, [*Determinants of Interest Rates*](https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-determinants-interest-rates.pdf) (Society of Actuaries study note FM-26-17, 2017), section 3.1, on why rates differ by term.
