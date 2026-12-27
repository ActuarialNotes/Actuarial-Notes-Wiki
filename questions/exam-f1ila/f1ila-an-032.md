---
id: "f1ila-an-032"
exam: "Exam F1ILA"
topic: "Risk Transfer"
learning_objective: "Principles of valuation – advanced topics"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Risk+Transfer
  - Concepts/Cash+Flow
  - Concepts/Reinsurance
  - Concepts/Term+Life+Insurance
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:75835b4a65993e66130e2692dc8f57641349db0a50774a7d2cb1bce290de099c
  sources:
    - "OSFI, Life Insurance Capital Adequacy Test (2025), section 10.4.1 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025"
    - "IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, paragraphs B18 and B96 — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-032.md
---

A life insurer plans to sell a large amount of term insurance next year. First-year cash flows before reinsurance, in \$ millions, are expected to be:

| | |
| :--- | ---: |
| Premiums | 10.0 |
| Acquisition costs | 14.0 |
| Death claims | 1.2 |
| Maintenance expenses | 0.8 |

Two reinsurance offers are on the table:

1. **Coinsurance of 50%.** The insurer pays 50% of the premiums. The reinsurer pays 50% of the claims and an allowance of 120% of the first-year premiums it receives.
2. **Yearly renewable term (YRT) reinsurance of 50% of the mortality risk.** The insurer pays a reinsurance premium of \$0.7 million. The reinsurer pays 50% of the claims.

## Part a (3 points)

Calculate the insurer's net cash flow in the first year without reinsurance and under each offer.

### Explanation

**Sample answer**

| \$ millions | None | Coinsurance | YRT |
| :--- | ---: | ---: | ---: |
| Net cash flow before reinsurance | (6.0) | (6.0) | (6.0) |
| Reinsurance premiums | | (5.0) | (0.7) |
| Allowance | | 6.0 | |
| Claims recovered | | 0.6 | 0.6 |
| **Net cash flow** | **(6.0)** | **(4.4)** | **(6.1)** |

Before reinsurance, ${}10.0 - 14.0 - 1.2 - 0.8 = -6.0$. The coinsurance allowance is ${}1.20 \times 5.0 = 6.0$.

## Part b (3 points)

Compare the risks passed to the reinsurer under the two offers. Recommend one for an insurer whose main concern is the cash strain of new sales.

### Explanation

A full answer compares mortality, lapse and investment risk, and ties the recommendation to the cash flows in part (a).

**Sample answer**

Under coinsurance the reinsurer takes its share of the whole contract. It shares mortality risk, and also lapse risk, because it has paid an allowance that it recovers only if policies stay in force. It shares any investment risk on the reserves it holds. Under YRT the reinsurer takes mortality risk only. The insurer keeps the lapse risk and the acquisition costs.

I recommend coinsurance for this insurer. It cuts the first-year strain by \$1.6 million, while YRT adds \$0.1 million. The price is half of the later profits on the block, and a larger exposure to the reinsurer. YRT would suit an insurer with enough cash that wanted only to limit large claims.

## Part c (3 points)

The coinsurance draft lets the reinsurer end the treaty for existing policies if claims exceed 130% of the expected amount in any year. Evaluate the effect of this term on the capital relief under OSFI's Life Insurance Capital Adequacy Test (LICAT). Propose a change.

### Explanation

A full answer names the risk transfer condition, says why the term fails it, states the consequence for capital, and proposes other wording.

**Sample answer**

LICAT gives credit only if the transfer of risk works in all the circumstances in which the insurer relies on it. The insurer must take into account terms that would reduce its effect. One example in the guideline is a term that allows the arrangement to end because the reinsurer has become more likely to have losses. This draft does that. Cover would stop when claims are high, which is when the insurer needs it.

As written, the insurer shouldn't expect to reduce its required capital for the ceded risks. It would still pay the reinsurance premiums. The guideline looks at the economic substance of the whole arrangement, so describing the contract as coinsurance doesn't help.

I would remove the right for policies already ceded. The reinsurer could keep a right to stop accepting new policies with notice, and to end the treaty if premiums aren't paid. If it wants protection from bad experience, a higher price is the better answer.

Source: OSFI, [*Life Insurance Capital Adequacy Test (2025)*](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025) guideline, section 10.4.1. The figures and the comparison are the solution's own.
