---
id: "f1fie-an-013"
exam: "Exam F1FIE"
topic: "Security (Finance)"
learning_objective: "Principal terms"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Security+(Finance)
  - Concepts/Liquidity+Risk
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:2b506731e972eace1ff57654d4b0be74700e6b4808b3c039470bef4951e4ca63
  sources:
    - "IAIS, Application Paper on Liquidity Risk Management (June 2020), sections 3.2 to 3.4, 4, 6 and 7, sha256:63cd8feb0380cad056562e70503ec1b1206d39c258ee7ca761b0044e82b487b9 — https://iais.org/uploads/2022/01/200629-Application-Paper-on-Liquidity-Risk-Management.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-013.md
---

A company fails with assets that sell for \$210 million after costs. A secured lender has first claim on the \$70 million of that raised by mortgaged property. The claims are:

| Claim | \$ million |
| :--- | ---: |
| Secured bond | 90 |
| Senior unsecured bonds | 160 |
| Subordinated bonds | 50 |
| Preferred shares | 30 |
| Common shares | – |

Any part of the secured claim that the property doesn't cover ranks equally with the senior unsecured bonds.

## Part a (3 points)

Calculate what each class of holder recovers, as a percentage of its claim.

### Explanation

- The property pays \$70 million to the secured bond, and leaves \$20 million of it unpaid.
- The other assets are ${}210 - 70 = \$140$ million. The claims on them at the senior level are ${}160 + 20 = \$180$ million, so each dollar gets ${}140/180 = 77.8$ cents.

| Claim | Received (\$ million) | Recovery |
| :--- | ---: | ---: |
| Secured bond | ${}70 + 15.6 = 85.6$ | 95.1% |
| Senior unsecured bonds | 124.4 | 77.8% |
| Subordinated bonds, preferred and common shares | 0 | 0% |

## Part b (2 points)

Preferred shares are often called hybrid securities. Explain why, using their position in this failure and the payments they receive in normal times.

### Explanation

- **Like debt:** they usually carry a stated dividend, and they rank ahead of common shares, usually without a share in profits beyond that dividend.
- **Like equity:** they rank behind every bond, and missing a dividend isn't a default. Here they are wiped out with the common shares.

## Part c (4 points)

An insurer raises \$50 million in two ways. It sells a five-year note that investors can trade, and it sells five-year deposits that clients can cash at face value on demand. Compare what happens to the insurer's cash when a holder of each wants money early. State which of the two is a security, and which matters more for the insurer's liquidity.

### Explanation

- **The note is a security.** Its holder raises cash by selling to another investor at the market price. The insurer pays nothing before maturity. If confidence in the insurer falls, the note's price falls and its holders bear the loss.
- **The deposit is a financial product and usually not a security.** It is an agreement between the client and the insurer, and its holder raises cash by asking the insurer. The insurer must pay face value at once.

The deposit matters more for liquidity. All of its clients could ask in the same week, and a loss of confidence gives them a reason to. The insurer should hold liquid assets against it, or charge for early withdrawal. The note's main effect comes at maturity, when it has to be repaid or replaced.

Source: the recoveries are worked from the facts given. IAIS, *Application Paper on Liquidity Risk Management* (June 2020) ([IAIS](https://iais.org/uploads/2022/01/200629-Application-Paper-on-Liquidity-Risk-Management.pdf)), for the liquidity risk from liabilities that can be withdrawn.
