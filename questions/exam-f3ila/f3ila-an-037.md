---
id: "f3ila-an-037"
exam: "Exam F3ILA"
topic: "Basis Risk"
learning_objective: "Asset/liability management"
difficulty: hard
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Basis+Risk
  - Concepts/Foreign+Exchange+Risk
answer: "B"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:7cd7d62e0ce3f2612662cc0181b2e93b9f3bc9e41a56defdc1cdc354436e5b9a
  sources:
    - "CIA, Financial Condition Testing (August 27, 2025), Appendix A, section 10, sha256:a7000684b226d0bc23a50fb6fa1e4193da8ebfa05ea0aea619df186acb3aa3f8 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623006&fid=623007"
    - "OSFI, Life Insurance Capital Adequacy Test (2025), section 5.6, sha256:55fb9c560cdc2013e3b61733db0203d2853bd97f8126362b175bfc7edcf9d837 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/f3ila-an-037.md
---

A Canadian life insurer guarantees the value, in Canadian dollars, of a U.S. equity fund worth US\$100 million. It bears any fall in the fund's value in Canadian dollars. It hedges by selling futures on a U.S. index with a value of US\$100 million, and it doesn't hedge the currency.

Over the year:

- the fund falls by 12%
- the index falls by 10%, and the futures gain US\$10 million, which is received at the end of the year
- the U.S. dollar falls from C\$1.40 to C\$1.33.

The insurer's net loss is C\$9.66 million. How does it split between basis risk, measured at the closing exchange rate, and foreign exchange risk?

- A) C\$2.00 million from basis risk and C\$7.66 million from foreign exchange risk
- B) C\$2.66 million from basis risk and C\$7.00 million from foreign exchange risk
- C) C\$7.00 million from basis risk and C\$2.66 million from foreign exchange risk
- D) C\$9.66 million from basis risk and nothing from foreign exchange risk

## Explanation

- **Net loss:** the position starts at ${}100(1.40) = 140.00$ and ends at ${}(88 + 10)(1.33) = 130.34$, in millions of Canadian dollars. The loss is 9.66.
- **Basis risk:** the fund fell by US\$12 million and the futures made US\$10 million. The gap of US\$2 million is worth ${}2(1.33) =$ C\$2.66 million.
- **Foreign exchange risk:** with a perfect equity hedge, the insurer would still have held US\$100 million, which lost ${}100(1.40 - 1.33) =$ C\$7.00 million.

The answer is **B**. A closer match between index and fund would deal with the first part, and selling U.S. dollars forward with the second.

Source: figures calculated from the facts given. For basis risk: CIA, *Financial Condition Testing* educational note (August 2025), Appendix A, section 10. For foreign exchange risk: OSFI, *Life Insurance Capital Adequacy Test* guideline (2025), section 5.6.

**Why not the others**

- **A** — Takes the gap of US\$2 million as if it were Canadian dollars.
- **C** — The two amounts are the wrong way round.
- **D** — The futures were in U.S. dollars and did nothing to protect the exchange rate.
