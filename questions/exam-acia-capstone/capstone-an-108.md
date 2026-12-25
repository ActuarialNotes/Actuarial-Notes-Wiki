---
id: "capstone-an-108"
exam: "Exam ACIA-CAPSTONE"
topic: "Dividend Discount Model"
learning_objective: "A2. Financial mathematics"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Dividend+Discount+Model
points: 10
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:a630665619a5949c40c33913abf6c39f91a479bc985957186c2ef7fc1e43e2fc
  sources:
    - "Society of Actuaries, Exam FM sample solutions, solutions 31 and 32, level and growing dividends, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-108.md
---

An analyst values the shares of a utility company with the dividend discount model. The next annual dividend, due in one year, is \$1.80. The analyst assumes a required return of 9% and constant dividend growth of 4%.

## Part a (1 point)

Calculate the price, in dollars to two decimal places.

### Answer

36.00

### Explanation

${}1.80/(0.09 - 0.04) = 36.00$.

## Part b (2 points)

The shares trade at \$50.00. Calculate the constant growth rate that the market price implies if the required return is 9%. Give your answer as a percentage to one decimal place.

### Answer

5.4

### Explanation

${}g = r - D_1/P_0 = 0.09 - 1.80/50 = 0.054$.

## Part c (3 points)

Test the analyst's price by moving the growth rate by one percentage point in each direction. Explain what the result says about the model.

### Explanation

**Sample answer**

- At 5% growth the price is ${}1.80/0.04 = 45.00$, a rise of 25%. At 3% growth it is ${}1.80/0.06 = 30.00$, a fall of 17%.
- The price depends on the small difference between the required return and growth. A small error in either one becomes a large error in the price.
- The effect isn't symmetric. It grows as growth gets closer to the required return, and the formula fails when growth reaches it.

## Part d (4 points)

The analyst's manager wants to use the same formula for a young technology company that pays no dividend and whose earnings are growing by 20% a year. Recommend whether to do so, and what to change.

### Explanation

**Sample answer**

- The constant-growth formula shouldn't be used as it stands. There is no next dividend to put in it, and growth of 20% is above any likely required return, so the formula would give a negative price.
- Growth of 20% can't last forever, since the company would in the end be larger than the economy it sells to.
- The model itself still applies. A share's value is the present value of the dividends it will pay, so use stages: no dividends at first, then a period of high growth, then a constant rate at or below the growth of the economy.
- Most of the value would then come from the last stage, so test the price against the date dividends start, the long-term growth rate and the required return. Compare it with another method, such as the prices of similar companies.

Source: Finan, [*A Basic Course in the Theory of Interest and Derivatives Markets*](https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf), section 48, on preferred and common stocks. The judgments in parts c and d are the solution's own.
