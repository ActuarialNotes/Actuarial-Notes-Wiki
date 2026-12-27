---
id: "f1fie-an-224"
exam: "Exam F1FIE"
topic: "Swaption"
learning_objective: "Fixed-income securities"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Swaption
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:0f58095d6d997eeb5b2350d359ffc7257f14d195c516005857bc6fbace3a6949
  sources:
    - "Haugh, Market Models, section 1, swaptions, sha256:659cf486dc8fcd226c99d8f660388362cee0baa0e7f89728ebfe08a55d856a54 — https://www.columbia.edu/~mh2078/market_models.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-224.md
---

An insurer has a European payer swaption with a notional of $\$100$ that expires in one year. It gives the right to enter a 2-year swap, paying 4.5% fixed once a year and receiving floating. A tree of one-year rates, with risk-neutral probabilities of one half at each step, is:

| Time | Rates |
| :--- | :--- |
| Now | 4.0% |
| Year 1 | 5.3% (up), 3.4% (down) |
| Year 2 | 6.8% (up, up), 4.5% (up, down), 2.9% (down, down) |

## Part a (2 points)

Explain why the payer swaption is worth the same as a European put, with a strike equal to the face value, on a 2-year bond with a 4.5% annual coupon.

### Explanation

Paying fixed in a swap is the same as issuing the 4.5% bond and buying a floating-rate note. When the swap starts, the note is worth its face value of 100. The swap is then worth ${}100 - B$ to the payer, where $B$ is the value of the 4.5% bond.

The insurer enters the swap only when that is positive, so the payoff is $\max(100 - B, 0)$. That is the payoff of a put on the bond with a strike of 100.

## Part b (3 points)

Calculate the value of the swaption today.

### Answer

0.857

### Explanation

The bond pays 4.5 at year 2 and 104.5 at year 3. Its value at each node of year 1 is:

$$B_u = \frac{1}{1.053}\left[4.5 + \frac{1}{2}\left(\frac{104.5}{1.068} + \frac{104.5}{1.045}\right)\right] = 98.218$$

$$B_d = \frac{1}{1.034}\left[4.5 + \frac{1}{2}\left(\frac{104.5}{1.045} + \frac{104.5}{1.029}\right)\right] = 101.816$$

The swaption pays ${}100 - 98.218 = 1.782$ in the up state and nothing in the down state. Its value is

$$\frac{0.5(1.782)}{1.04} = 0.857$$

## Part c (2 points)

(i) Calculate the value of the receiver swaption with the same terms, and use the two values to find the value today of the forward swap that receives fixed.

(ii) State which of the two swaptions protects an insurer against policyholders surrendering when rates rise, and why.

### Explanation

**(i)** The receiver swaption pays ${}101.816 - 100 = 1.816$ in the down state, so it is worth ${}0.5(1.816)/1.04 = 0.873$. Holding the receiver swaption and selling the payer swaption is the same as the forward swap that receives fixed, which is worth ${}0.873 - 0.857 = 0.016$. It is close to zero, so 4.5% is close to the forward swap rate.

**(ii)** The payer swaption. When rates rise, policyholders take their cash values and the insurer may have to sell bonds at a loss. The payer swaption gains value at that time and offsets part of the loss.

Source: Haugh, [*Market Models*](https://www.columbia.edu/~mh2078/market_models.pdf), for swaption payoffs. The tree is illustrative.
