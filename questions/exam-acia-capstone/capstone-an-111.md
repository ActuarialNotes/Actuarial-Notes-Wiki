---
id: "capstone-an-111"
exam: "Exam ACIA-CAPSTONE"
topic: "Interest Rate Swap"
learning_objective: "A2. Financial mathematics"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Interest+Rate+Swap
answer: "C"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:0de37502c3193d3b885d94e62838e9ef66f34d38f8fcfd5cc4bdb2687107a8da
  sources:
    - "Beckley, Interest Rate Swaps (SOA study note FM-25-17), section 3, sha256:f780e33f64d2cb61d250bc00f94309b667632b93357d403da7aaef3564b1584f — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-interest-rate-swaps.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-111.md
---

A company will repay a floating-rate loan in three installments and wants a swap whose notional amount follows the loan. Settlement is annual.

| Year | Notional amount (\$ millions) | Price of a zero-coupon bond paying \$1 at the end of the year |
| ---: | ---: | ---: |
| 1 | 60 | 0.960 |
| 2 | 40 | 0.918 |
| 3 | 20 | 0.874 |

Calculate the swap rate.

- A) 4.17%
- B) 4.58%
- C) 4.44%
- D) 4.72%
- E) 4.59%

## Explanation

The notional amount falls, so the general formula is needed. The value today of the floating payment in year $k$ is the notional times ${}P_{k-1} - P_k$:

$$
R = \frac{60(1 - 0.960) + 40(0.960 - 0.918) + 20(0.918 - 0.874)}{60(0.960) + 40(0.918) + 20(0.874)} = \frac{4.960}{111.80} = 4.44\%
$$

The answer is **C**.

**Why not the others**

- **A** is the forward rate for year 1 alone.
- **B** is ${}(1 - 0.874)/2.752$, the rate for a level notional.
- **D** puts the notional amounts in the wrong order, as an accreting swap would have them.
- **E** is the simple average of the three forward rates.

The amortizing swap has a lower rate than the level one because forward rates rise with time and most of its notional is in the first year.

Source: Beckley, [*Interest Rate Swaps*](https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-interest-rate-swaps.pdf) (Society of Actuaries study note FM-25-17, 2017), section 3, on the general formula.
