---
id: "f1fie-an-226"
exam: "Exam F1FIE"
topic: "Dynamic Policyholder Behavior"
learning_objective: "Guaranteed investment products and annuities"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Dynamic+Policyholder+Behavior
  - Concepts/Lapse
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-b
  content_hash: sha256:9d9cbf8c695b66e709c078db507991376b665a8469196d0f52846d037cbcdc13
  sources:
    - "American Academy of Actuaries, Considerations Regarding Dynamic Lapses in Actuarial Modeling (December 2023), Example 1, variable annuities, sha256:6c4b6f762b4b7c40c30af3dd56c61f3ae3729578e4b6ff9dec744359c766c84e — https://actuary.org/wp-content/uploads/2023/12/life-paper-dynamic-lapses_0.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-226.md
---

An insurer has 10,000 identical segregated fund contracts. Each guarantees at least $\$1{,}000$ at maturity, in two years, to a policyholder who still holds the contract. Policyholders can lapse only at the end of year 1. Ignore deaths and discounting.

The insurer models the lapse rate as

$$\text{Lapse rate} = \max\{2\%,\ 6\% \times \text{DAF}\}$$

$$\text{DAF} = \min\left\{1.8,\ \max\left[0.5,\ 0.95\left(\frac{AV}{GV}\right)^2\right]\right\}$$

$AV$ is the fund value at the end of year 1 and $GV$ is the guaranteed amount. The insurer tests three equally likely scenarios:

| Scenario | Fund value, end of year 1 | Fund value, end of year 2 |
| :--- | ---: | ---: |
| Fall | $\$700$ | $\$650$ |
| Flat | $\$950$ | $\$940$ |
| Rise | $\$1{,}300$ | $\$1{,}350$ |

## Part a (3 points)

Calculate the lapse rate at the end of year 1 in each scenario.

### Answer

3.00%, 5.14% and 9.63%

### Explanation

| Scenario | ${}0.95(AV/GV)^2$ | DAF | Lapse rate |
| :--- | ---: | ---: | ---: |
| Fall | 0.4655 | 0.5000 | 3.00% |
| Flat | 0.8574 | 0.8574 | 5.14% |
| Rise | 1.6055 | 1.6055 | 9.63% |

In the fall the factor is held at its floor of ${}0.5$. The floor of 2% on the lapse rate and the cap of ${}1.8$ on the factor don't apply in any scenario.

## Part b (3 points)

(i) Calculate the average amount the insurer pays at maturity to top up the funds, over the three scenarios.

(ii) Calculate the same average with a fixed lapse rate of 6%.

### Explanation

The top-up for each contract is the shortfall of the fund below $\$1{,}000$: $\$350$, $\$60$ and $\$0$.

| Scenario | Contracts left, dynamic | Paid, dynamic | Paid, 6% lapse |
| :--- | ---: | ---: | ---: |
| Fall | 9,700 | $\$3{,}395{,}000$ | $\$3{,}290{,}000$ |
| Flat | 9,486 | $\$569{,}135$ | $\$564{,}000$ |
| Rise | 9,037 | $\$0$ | $\$0$ |
| **Average** | | $\$1{,}321{,}378$ | $\$1{,}284{,}667$ |

**(i)** The average is $\$1.321$ million.

**(ii)** With 9,400 contracts left in every scenario it is $\$1.285$ million, which is about $\$37{,}000$ or 2.9% less.

## Part c (2 points)

A colleague proposes a fixed lapse rate equal to the average of the three rates in part a. Evaluate the proposal, and state what dynamic lapses mean for a delta hedge of the guarantee.

### Explanation

The average rate is $(3.00 + 5.14 + 9.63)/3 = 5.92\%$, so the proposal hardly differs from 6%. The average payment would be about $\$1.286$ million, still about $\$36{,}000$ too low. The average rate is right, but the model gives it to every scenario. In the dynamic model few policyholders lapse when the top-up is large, and many lapse when it is zero. A fixed rate misses that link however it is chosen.

For the hedge, a fall in the market both raises the cost of each guarantee and leaves more guarantees in force. The liability is more sensitive to the index than a fixed rate shows, so the insurer needs a larger short position in futures and has to add more to it as the market falls. The lapse formula is itself uncertain, and no traded instrument covers an error in it.

Source: American Academy of Actuaries, [*Considerations Regarding Dynamic Lapses in Actuarial Modeling*](https://actuary.org/wp-content/uploads/2023/12/life-paper-dynamic-lapses_0.pdf) (2023), for the form of the lapse function (Example 1 for variable annuities). The parameters are illustrative.
