---
id: "cas6i-an-111"
exam: "Exam 6I"
topic: "Expected Reinsurer Deficit"
learning_objective: "International Reinsurance"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Expected+Reinsurer+Deficit
  - Concepts/10-10+Rule
  - Concepts/Insurance+Premium
  - Concepts/Risk+Transfer+Testing
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f693f75853cea459675d649af9ccdedbb61ee7146f1b528a6b7ddd3f5851909a
  sources:
    - "Ruhm & Brehm, Risk Transfer Testing of Reinsurance Contracts (Variance 1:1, 2007), pp.10-12, sha256:22459e1588799a2ac9dd8ad1a9ef36b33e54453a97b83f7040b60916c7436da7 — https://www.casact.org/sites/default/files/2021-07/Risk-Transfer-Ruhm-Brehm.pdf"
    - "CAS Research Working Party on Risk Transfer Testing (CAS Forum, Winter 2006), pp.280, 334, sha256:4498cd5a1d569c2053bbd9a37154049b31b9770dfb58274f827b9e48ad89a41e — https://www.casact.org/sites/default/files/database/forum_06wforum_06w281.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-an-111.md
---

A cedant buys a reinsurance contract with these terms:

- The premium is \$10 million at inception and a further \$2 million one year later.
- The reinsurer pays a ceding commission of 25% of each premium payment on the date of the payment.
- Losses are paid two years after inception.
- The cedant pays its broker \$0.3 million at inception.

The risk-free rate is 3% for all maturities. The ceded loss scenarios are:

| Ceded loss (\$ millions) | 4 | 9 | 13 | 20 |
| :--- | ---: | ---: | ---: | ---: |
| Probability | 70% | 15% | 10% | 5% |

## Part a (0.5 points)

Calculate the present value of the premium at inception, in \$ millions to two decimal places.

### Answer

11.94

### Explanation

$$
10 + \frac{2}{1.03} = 11.94
$$

The brokerage isn't part of the premium, and it isn't a cash flow between the cedant and the reinsurer. The ceding commission is a separate cash flow. An answer of 8.96 is the premium net of the commission, and it isn't the denominator of either test.

## Part b (0.75 points)

Determine whether the contract passes the 10-10 rule.

### Explanation

The premium less commission has a present value of ${0.75} \times 11.94 = 8.96$. The discount factor for losses is ${1.03}^{-2} = 0.9426$. The reinsurer's gain in each scenario is:

| Ceded loss | Present value of loss | Gain | Gain as a share of premium |
| ---: | ---: | ---: | ---: |
| 4 | 3.77 | 5.19 | 43% |
| 9 | 8.48 | 0.47 | 4% |
| 13 | 12.25 | $-3.30$ | $-28\%$ |
| 20 | 18.85 | $-9.90$ | $-83\%$ |

The reinsurer loses at least 10% of premium, \$1.19 million, in the last two scenarios. The probability is ${10}\% + 5\% = 15\%$, which is at least 10%, so the contract **passes**.

## Part c (0.75 points)

Calculate the expected reinsurer deficit, as a percentage to one decimal place.

### Answer

6.9

### Explanation

Only the scenarios with a net loss count:

$$
\begin{align*}
pT &= 0.10(3.297) + 0.05(9.896) \\
&= 0.8245 \\
\text{ERD} &= \frac{0.8245}{11.94} \\
&= 6.9\%
\end{align*}
$$

The contract also passes a 1% threshold. Dividing by the premium net of commission gives 9.2%. Without discounting any cash flow, the result would be 7.9%.

Source: Ruhm and Brehm, *Risk Transfer Testing of Reinsurance Contracts* (2007), pages 10 to 12.
