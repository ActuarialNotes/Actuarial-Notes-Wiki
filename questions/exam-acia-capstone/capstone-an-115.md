---
id: "capstone-an-115"
exam: "Exam ACIA-CAPSTONE"
topic: "Interest Rate Component"
learning_objective: "A2. Financial mathematics"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Interest+Rate+Component
  - Concepts/Real+Rate+of+Interest
  - Concepts/Price+Inflation
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:007400e3a4c1e0689592b230d7592b63dd9f4ed0152ec1574d0ce4028ace1562
  sources:
    - "Bean, Determinants of Interest Rates (SOA study note FM-26-17), sections 3 and 5, sha256:da8843eec15c93a271c0d75736343f17d32f71f4e80324c36b7da9a214940b90 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-determinants-interest-rates.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-115.md
---

An analyst breaks down the yields on three ten-year bonds. All rates are annual.

| Bond | Yield |
| --- | ---: |
| Government, inflation-linked (real yield) | 1.0% |
| Government, ordinary | 3.6% |
| Corporate, ordinary, rarely traded | 5.4% |

The analyst expects inflation of 2.1% a year.

## Part a (2 points)

Calculate the nominal yield that a real yield of 1.0% and inflation of 2.1% would give together, as a percentage to two decimal places. Use the exact relationship.

### Answer

3.12

### Explanation

${}1.010 \times 1.021 - 1 = 0.03121$.

## Part b (2 points)

Explain what could account for the rest of the ordinary government bond's 3.6% yield.

### Explanation

**Sample answer**

- About 0.5% is left over. It isn't for default, because both government bonds have the same issuer.
- It pays for the risk that inflation turns out higher than expected. The holder of the ordinary bond bears that risk and the holder of the inflation-linked bond doesn't.
- It could also mean that investors expect more inflation than the analyst does.

The two bonds have the same term, so the price risk from changes in the real rate is in both yields and doesn't explain the gap.

## Part c (4 points)

A colleague says that the whole gap of 1.8% between the corporate and government bonds is the expected loss from default. Historical data suggest that 1% of similar bonds default each year and that holders recover 40%. Assess the statement.

### Explanation

**Sample answer**

- The expected loss is about ${}0.01 \times (1 - 0.40) = 0.6\%$ a year, only a third of the gap.
- Part of the rest is a further premium for default risk. Defaults are more common in recessions, when investors can least afford losses, so they want more than the average loss.
- Part is a liquidity premium, since the corporate bond rarely trades and would be costly to sell quickly.
- An insurer that can hold the bond to maturity gains from the liquidity premium. It should still expect to lose about 0.6% a year to defaults, so it shouldn't treat the whole 1.8% as extra income.

Source: Bean, [*Determinants of Interest Rates*](https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-determinants-interest-rates.pdf) (Society of Actuaries study note FM-26-17, 2017), section 3, for the components of a rate. The figures are the solution's own.
