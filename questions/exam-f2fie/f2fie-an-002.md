---
id: "f2fie-an-002"
exam: "Exam F2FIE"
topic: "Financial Leverage"
learning_objective: "Asset allocation"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Financial+Leverage
  - Concepts/Asset-Liability+Management
answer: "B"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:4b3978c881cf515f0c8717b888fa8708bb118d664317deffad46a20bdd6b836f
  sources:
    - "Derivatives Sound Practices for Federally Regulated Private Pension Plans - Office of the Superintendent of Financial Institutions, market risk and leverage, sha256:7149bc46499e292591e3019c296801d909bda4109e80e1930348a5e63469fb7f — https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/derivatives-sound-practices-federally-regulated-private-pension-plans"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-002.md
---

A pension plan holds \$240 million of equities and \$160 million of bonds with a duration of 8. Its liabilities are worth \$400 million and have a duration of 13. It enters a swap in which it receives a fixed rate, with a notional amount of \$200 million and a duration of 15. The swap needs no payment at the start.

A trustee objects that the plan's exposure is now 1.5 times its assets. Ignore convexity and assume that equities don't react to interest rates. Which reply is correct?

- A) The plan is still unlevered, because the swap needs no payment at the start and nothing was borrowed.
- B) The swap takes the loss from a one-point fall in rates from \$39.2 million to \$9.2 million, but a rise in rates calls for collateral.
- C) The swap adds \$30.0 million to the loss from a one-point fall in rates, which is the price of a higher expected return.
- D) The swap closes the duration gap, so a one-point move in rates in either direction leaves the surplus unchanged.
- E) The swap raises the plan's exposure to equities by half, so it should be matched by a sale of equities.

## Explanation

A one-point fall in rates raises the liabilities by ${}0.01(13)(400) = \$52.0$ million and the bonds by ${}0.01(8)(160) = \$12.8$ million, a loss of \$39.2 million. The swap gains ${}0.01(15)(200) = \$30.0$ million, which leaves a loss of \$9.2 million. Leverage lowers the risk of the surplus here. If rates rise, the swap loses value and the plan must find cash or collateral, although its liabilities fall too. The answer is **B**.

**Why not the others**

- **A** — Derivatives create leverage without a loan, since the plan has exposure to more than its assets.
- **C** — A swap that receives fixed gains when rates fall. The \$30.0 million reduces the loss.
- **D** — A gap remains. The assets and swap gain \$42.8 million against \$52.0 million on the liabilities.
- **E** — The swap's exposure is to interest rates. The equity holding is still \$240 million.

Source: OSFI, [*Derivatives Sound Practices for Federally Regulated Private Pension Plans*](https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/derivatives-sound-practices-federally-regulated-private-pension-plans), on market risk and leverage. The figures are the solution's own.
