---
id: "f1fie-an-017"
exam: "Exam F1FIE"
topic: "Liability-Termination Provision"
learning_objective: "Introduction to credit and liquidity risk"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Liability-Termination+Provision
  - Concepts/Liquidity+Metric
  - Concepts/Liquidity+Risk+Management
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:be227cb25128d4afd210fbf5e0a7fe81000dd7e734d5646ddd406f97b8a937d4
  sources:
    - "IAIS, Application Paper on Liquidity Risk Management (June 2020), sections 3.2 to 3.4, 4, 6 and 7, sha256:63cd8feb0380cad056562e70503ec1b1206d39c258ee7ca761b0044e82b487b9 — https://iais.org/uploads/2022/01/200629-Application-Paper-on-Liquidity-Risk-Management.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-017.md
---

A life insurer tests whether it could survive a downgrade of its rating at a time when interest rates have risen. Amounts are in millions of dollars.

| Block | Account value | Terms for leaving early | Expected to leave within a month |
| :--- | ---: | :--- | ---: |
| Retail savings | 300 | Book value at any time | 20% |
| Group savings plans | 500 | Book value within 30 days of a downgrade | 70% |
| Deferred annuities | 250 | Market value adjustment | 10% |

The annuities are credited 3.5% and have 6 years left in their guarantee. New contracts pay 5.5%. The adjustment multiplies the account value by $\left(\frac{1+i}{1+j}\right)^{n}$, where $i$ is the credited rate, $j$ the new rate and $n$ the years left. Other payments will exceed receipts by 40 in the month. Liquid assets, after haircuts, are 420.

## Part a (4 points)

Calculate the ratio of liquid assets to cash needs for the month, to two decimal places.

### Answer

0.89

### Explanation

The adjusted value of the annuities is

$$250\left(\frac{1.035}{1.055}\right)^6 = 222.9$$

| Need | Amount |
| :--- | ---: |
| Retail savings, ${}0.20 \times 300$ | 60.0 |
| Group plans, ${}0.70 \times 500$ | 350.0 |
| Annuities, ${}0.10 \times 222.9$ | 22.3 |
| Other | 40.0 |
| **Total** | **472.3** |

The ratio is ${}420/472.3 = \mathbf{0.89}$. The insurer would run short by \$52 million. Using the annuities' full account value gives 0.88, so the adjustment makes little difference here.

## Part b (2 points)

The insurer could renegotiate the group plans so that book value is paid in three equal yearly instalments, the first within the month. Recalculate the ratio if the same 70% still leave.

### Explanation

The payment on the group plans in the month falls to ${}350/3 = 116.7$, and the total need to ${}60 + 116.7 + 22.3 + 40 = 239.0$. The ratio is ${}420/239.0 = \mathbf{1.76}$.

## Part c (4 points)

A colleague suggests putting a market value adjustment on the group plans instead of instalments. Compare the two for this insurer, and recommend one.

### Explanation

**What each protects.**

- A market value adjustment protects value. After a rise in rates, the insurer pays about what the backing assets are worth, so it has little loss. It still has to find most of the cash in the month. With the terms of the annuities, the group plans would need ${}350 \times 0.892 = 312$, and the ratio would be ${}420/434 = 0.97$.
- Instalments protect cash. The insurer has time to pay from coupons and maturing bonds. It still pays book value, so it bears the loss on assets that have fallen, although less has to be sold at once.

**Who leaves, and why.** These clients would be leaving because they fear for the insurer. An adjustment is a weak deterrent, because they would accept a lower amount to get out.

**Recommendation: instalments.** The test fails for lack of cash, and only the instalments bring the ratio above 1. The cost is that employers will want a higher rate or another concession. A mix of the two, with a choice between an adjusted lump sum now and book value by instalments, would protect both value and cash.

Source: IAIS, *Application Paper on Liquidity Risk Management* (June 2020) ([IAIS](https://iais.org/uploads/2022/01/200629-Application-Paper-on-Liquidity-Risk-Management.pdf)), for surrender terms and stressed cash needs. The figures are illustrative.
