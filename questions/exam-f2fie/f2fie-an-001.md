---
id: "f2fie-an-001"
exam: "Exam F2FIE"
topic: "Financial Leverage"
learning_objective: "Asset allocation"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Financial+Leverage
  - Concepts/Portfolio+Rebalancing
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:c406d5a26113e8abec47c7848da910343bd71a51205e788700684c77ae189f1e
  sources:
    - "Asness, Frazzini and Pedersen, Leverage Aversion and Risk Parity, introduction and conclusion, sha256:72c3ee8bcc392db5a324af7b49a0be1446161f6f796d5c67cae7061d13277c2e — https://pages.stern.nyu.edu/~lpederse/papers/LeverageAversionRP.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-001.md
---

A pension fund has \$500 million of its own capital. It borrows \$150 million for one year at 4.5% and invests the whole \$650 million in its policy mix, which has an expected return of 6.2% and a volatility of 9%.

## Part a (2 points)

Calculate the expected return and the volatility of the fund's own capital, and the return on it if the policy mix loses 10%.

### Answer

Expected return 6.71%, volatility 11.7%, return in the loss case -14.35%

### Explanation

The leverage ratio is ${}650/500 = 1.3$.

- Expected return: ${}6.2\% + 0.3(6.2\% - 4.5\%) = 6.71\%$
- Volatility: ${}1.3(9\%) = 11.7\%$, because the borrowing cost is fixed
- Loss case: $-10\% + 0.3(-10\% - 4.5\%) = -14.35\%$

## Part b (2 points)

The mix does lose 10%, and the interest has been added to the loan. Calculate the leverage ratio now, and the amount of assets the fund must sell to return to 1.3 by repaying part of the loan.

### Answer

Leverage ratio 1.366, sale of about \$28.3 million

### Explanation

- Assets: ${}650(0.90) = 585.00$
- Loan: ${}150(1.045) = 156.75$
- Capital: ${}585.00 - 156.75 = 428.25$
- Leverage ratio: ${}585.00/428.25 = 1.366$

A sale that repays debt leaves the capital unchanged. The assets must fall to ${}1.3(428.25) = 556.73$, so the fund sells \$28.3 million.

## Part c (2 points)

The chief investment officer says, "The loan has a fixed cost, so the only new risk is higher volatility." Evaluate the statement.

### Explanation

**Sample answer**

The statement is right about volatility and wrong that nothing else changes.

- **Forced sales.** A fall in the assets raised the leverage ratio without any decision by the fund. Holding the ratio at 1.3 means selling after a loss, which is the opposite of what rebalancing to a policy mix does.
- **Funding risk.** The cost is fixed for one year only. The lender may refuse to renew the loan, or ask for a higher rate or more collateral, and is most likely to do so when markets are weak.

**What earns credit:** two risks beyond volatility, with at least one tied to the figures in Part b.

Source: Asness, Frazzini and Pedersen, [*Leverage Aversion and Risk Parity*](https://pages.stern.nyu.edu/~lpederse/papers/LeverageAversionRP.pdf) (2011), for the use of borrowing in asset allocation. The figures are the solution's own.
