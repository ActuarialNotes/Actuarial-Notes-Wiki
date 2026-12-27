---
id: "capstone-an-117"
exam: "Exam ACIA-CAPSTONE"
topic: "Interest Rate Component"
learning_objective: "A2. Financial mathematics"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Interest+Rate+Component
  - Concepts/Interest+Rate
  - Concepts/Price+Inflation
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:c9b6ea6fcf34dccc9e1e7a9d60f535ad417f45615bc3c9c49251b25eb75c7aed
  sources:
    - "Bean, Determinants of Interest Rates (SOA study note FM-26-17), sections 3 and 4, sha256:da8843eec15c93a271c0d75736343f17d32f71f4e80324c36b7da9a214940b90 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-determinants-interest-rates.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-117.md
---

Suppose the one-year real risk-free rate is 1.2% in both Canada and the United States. Expected inflation over the year is 1.9% in Canada and 2.9% in the United States.

## Part a (2 points)

Calculate the one-year nominal risk-free rate in the United States, as a percentage to two decimal places. Use the exact relationship.

### Answer

4.13

### Explanation

${}1.012 \times 1.029 - 1 = 0.04135$. The Canadian rate is ${}1.012 \times 1.019 - 1 = 3.12\%$. Adding the two U.S. rates gives 4.10, which leaves out the cross term.

## Part b (2 points)

A Canadian investor plans to earn an extra 1% by holding U.S. Treasury bills for a year without hedging the currency. Explain whether this should be expected.

### Explanation

**Sample answer**

- No. The higher U.S. rate only makes up for higher U.S. inflation, since the real rates are equal.
- With higher inflation, the U.S. dollar would be expected to fall by about ${}1 - 1.019/1.029 = 1.0\%$ against the Canadian dollar, which removes the gain.
- The exchange rate can move by much more than that in either direction, so the investor takes on currency risk for no expected reward.

## Part c (2 points)

Give two other reasons why the rates of two countries could differ for the same term.

### Explanation

**Sample answer**

Any two of these:

- Investors may see a higher risk of default in one government's debt.
- The real rate can differ, for example when one economy is growing faster or its government is borrowing more.
- One country's bonds may trade less, so their yields carry a liquidity premium.
- The two central banks may be setting different short-term rates because their economies are at different stages.

Source: Bean, [*Determinants of Interest Rates*](https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-determinants-interest-rates.pdf) (Society of Actuaries study note FM-26-17, 2017), sections 3 and 5, for inflation and for the yields on Canadian and U.S. government bonds. The figures are the solution's own.
