---
id: "capstone-an-110"
exam: "Exam ACIA-CAPSTONE"
topic: "Interest Rate Swap"
learning_objective: "A2. Financial mathematics"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Interest+Rate+Swap
  - Concepts/Swap
  - Concepts/Forward+Rate
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:ca70907d7ddad1f74ea74c02812e9cca7c4a326d58c9f2f84d6e17badf0c8f2f
  sources:
    - "Beckley, Interest Rate Swaps (SOA study note FM-25-17), sections 2 to 5, sha256:f780e33f64d2cb61d250bc00f94309b667632b93357d403da7aaef3564b1584f — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-interest-rate-swaps.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-110.md
---

Zero-coupon bonds paying \$1 at maturity have these prices today:

| Maturity (years) | 1 | 2 | 3 | 4 | 5 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Price | 0.970 | 0.935 | 0.895 | 0.852 | 0.808 |

A company wants a five-year interest rate swap with annual settlement and a level notional amount of \$20 million. It would be the payer.

## Part a (2 points)

Calculate the swap rate, as a percentage to two decimal places.

### Answer

4.30

### Explanation

The notional is level and the swap starts today, so the rate is

$$
R = \frac{1 - 0.808}{0.970 + 0.935 + 0.895 + 0.852 + 0.808} = \frac{0.192}{4.460} = 0.04305
$$

## Part b (2 points)

The swap is agreed at a fixed rate of 4.30%. The floating rate turns out to be 3.10% in year 1. Calculate the net payment the company makes at the end of year 1, in dollars.

### Answer

240000

### Explanation

${}20{,}000{,}000(0.0430 - 0.0310) = 240{,}000$. The company pays, because the fixed rate is above the floating rate.

## Part c (3 points)

The company's loan doesn't start for two years, so it considers a swap with settlements only at the end of years 3, 4 and 5. Calculate the swap rate, as a percentage to two decimal places.

### Answer

4.97

### Explanation

A swap deferred for two years has a floating side worth ${}P_2 - P_5$:

$$
R = \frac{0.935 - 0.808}{0.895 + 0.852 + 0.808} = \frac{0.127}{2.555} = 0.04971
$$

## Part d (3 points)

Explain why the deferred swap has a higher rate than the five-year swap, and what the company gives up by choosing the five-year swap at the lower rate.

### Explanation

**Sample answer**

- A swap rate is a weighted average of the forward rates over its settlement periods. The forward rates here rise from 3.09% in year 1 to 5.45% in year 5.
- The deferred swap leaves out years 1 and 2, which have the lowest forward rates, so its average is higher.
- With the five-year swap, the company would have no floating-rate loan in the first two years to match the floating payments it receives. It would expect to pay net amounts in those years and would be speculating on rates.
- The lower rate isn't a bargain. Both swaps are worth zero when they are agreed.

Source: Beckley, [*Interest Rate Swaps*](https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-interest-rate-swaps.pdf) (Society of Actuaries study note FM-25-17, 2017), sections 2 to 5. The figures are the solution's own.
