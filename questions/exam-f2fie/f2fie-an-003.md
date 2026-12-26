---
id: "f2fie-an-003"
exam: "Exam F2FIE"
topic: "Financial Leverage"
learning_objective: "Asset allocation"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Financial+Leverage
  - Concepts/Investment+Policy+Statement
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:b9dc6cf53a841eaa896a119198564e49acd6b8503206dfa391d31279cfc3e0c1
  sources:
    - "CalPERS, Total Fund Investment Policy, section VI, sha256:bd84fb82b54291f471ce5d355e1e797b28c53dd43fb2c77cb45f8dddc51b3e14 — https://www.calpers.ca.gov/documents/total-fund-investment-policy/download"
    - "Derivatives Sound Practices for Federally Regulated Private Pension Plans - Office of the Superintendent of Financial Institutions, limits for leverage, sha256:7149bc46499e292591e3019c296801d909bda4109e80e1930348a5e63469fb7f — https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/derivatives-sound-practices-federally-regulated-private-pension-plans"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-003.md
---

A fund measures its leverage as (gross notional exposure - cash equivalents) / net asset value. Assets bought with borrowed money are in the gross exposure, and currency derivatives used for hedging are left out. The fund holds, in \$ millions:

| Item | Amount |
| :--- | ---: |
| Equities | 550 |
| Bonds | 380 |
| Cash equivalents | 130 |
| Loan outstanding | 60 |
| Long equity futures, notional | 240 |
| Currency forwards that hedge foreign equities, notional | 150 |

The futures are marked to market, and their value today is zero.

## Part a (2 points)

Calculate the fund's leverage.

### Answer

1.17

### Explanation

- Net asset value: ${}550 + 380 + 130 - 60 = 1{,}000$
- Gross notional exposure: ${}550 + 380 + 130 + 240 = 1{,}300$. The forwards are hedges and are left out.
- Leverage: $(1{,}300 - 130)/1{,}000 = 1.17$

## Part b (2 points)

The policy has a limit of 1.20. Equity markets fall by 20%, and bonds don't move. The loss on the futures is settled in cash. Calculate the leverage by the same measure, and say what it shows.

### Answer

1.202

### Explanation

The futures lose ${}0.20(240) = 48$, so cash falls to 82 and the notional amount to 192. Equities fall to 440.

- Net asset value: ${}440 + 380 + 82 - 60 = 842$
- Gross notional exposure less cash equivalents: ${}440 + 380 + 192 = 1{,}012$
- Leverage: ${}1{,}012/842 = 1.202$

The fund breaches its limit without buying anything, because the losses take a larger share of the net assets than of the exposure. It has also used 48 of its 130 in cash.

## Part c (2 points)

Recommend two things the investment policy should say about a breach like this one, and justify each.

### Explanation

**Sample answer**

- **A separate rule for breaches caused by the market.** Staff report the breach at once and bring leverage back under a plan within a set time, such as 90 days. A rule to sell immediately would lock in low prices.
- **A cash and collateral floor.** The fund keeps enough liquid assets to settle a severe fall on all its derivatives together, tested by a scenario at least as bad as this one. Without it, the margin calls could force a sale of bonds or equities.

Other good answers: no new leveraged positions until the breach is corrected; a warning level below the limit; the name of the person who approves the plan.

**What earns credit:** two rules that deal with a breach the fund didn't choose, each with a reason.

Source: CalPERS, [*Total Fund Investment Policy*](https://www.calpers.ca.gov/documents/total-fund-investment-policy/download), section VI, for the measure and the 90-day plan; OSFI, [*Derivatives Sound Practices for Federally Regulated Private Pension Plans*](https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/derivatives-sound-practices-federally-regulated-private-pension-plans), on limits for leverage. The figures are the solution's own.
