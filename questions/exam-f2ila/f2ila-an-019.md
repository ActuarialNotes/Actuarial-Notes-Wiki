---
id: "f2ila-an-019"
exam: "Exam F2ILA"
topic: "Return of Premium"
learning_objective: "Design and purpose of various product types, benefits, and features"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Return+of+Premium
  - Concepts/Premium+Payment+Pattern
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:7f16f6dd3d139f3f415f258fdf52d5046e26aa7bc720ceadabb95abb6cc12b70
  sources:
    - "SOA ILA 101 curated past exam solutions, PDF pp. 97, 294, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/f2ila-an-019.md
---

A 10-year term policy for \$250,000 has a level annual premium. An optional benefit refunds all premiums, without interest, to policyholders still in force at the end of 10 years. The probability of death is 0.3% a year, interest is 4.5% and expenses are ignored. These values were calculated for two lapse rates in years 1 to 9:

| Lapse rate | Present value of death benefits | Present value of a premium of \$1 a year | Probability in force at 10 years |
| --- | ---: | ---: | ---: |
| 6% | \$4,614.89 | 6.43008 | 0.55604 |
| 3% | \$5,190.67 | 7.23233 | 0.73773 |

## Part a (1.5 points)

Calculate the net annual premium with the refund, if the lapse rate is 6%. Give the answer to the nearest dollar.

### Answer

1619

### Explanation

A refund of 10 premiums at the end of 10 years has a present value of ${}10G(1.045)^{-10}(0.55604) = 3.58050G$. Premiums have to cover it as well as the death benefits:

$$G = \frac{4{,}614.89}{6.43008 - 3.58050} = \$1{,}619$$

Without the refund the premium is ${}4{,}614.89/6.43008 = \$718$.

## Part b (1.5 points)

The insurer charges the premium from part a, and lapses turn out to be 3%. Calculate the expected present value of the loss for each policy sold, to the nearest dollar. Use the premium of \$1,619 from part a.

### Answer

1173

### Explanation

At 3% lapses the refund has a present value of ${}10(1{,}619)(1.045)^{-10}(0.73773) = \$7{,}690.97$.

$$5{,}190.67 + 7{,}690.97 - 1{,}619(7.23233) = \$1{,}173$$

The premium needed at 3% is \$2,091, which is 29% higher.

## Part c (3 points)

The marketing department proposes to charge the refund benefit as a level premium payable for only the first 5 years of the 10, on the ground that customers dislike long commitments. Evaluate the effect on the insurer's risks.

### Explanation

Points to make:

- After year 5 the owner pays nothing more for the benefit, and gives up a refund by leaving, so lapses in years 6 to 10 should be very low.
- The price depends even more on the lapse rates in the first 5 years, when releases of reserve from lapses occur.
- The insurer holds more money for longer, so interest risk is larger.
- The premium for the 5 years is higher, which may reduce sales or draw those who plan to stay.

**Sample answer.** The change raises the insurer's risk. Once the 5 premiums have been paid, a policyholder has a refund to wait for and less to pay, so few will leave. The insurer loses most of the lapses that support the price. The benefit's premium also has to be collected in half the time, so it is much higher each year, and those who still choose it are likely to intend to stay for 10 years. The reserve is larger and is held for longer, so a fall in interest rates costs more. I would accept the design only with lapse rates near zero after year 5, and with assets matched to the refund date.

Source: Actuarial Notes, *Return of Premium* and *Premium Payment Pattern*.
