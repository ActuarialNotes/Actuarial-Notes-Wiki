---
id: "f1ila-an-010"
exam: "Exam F1ILA"
topic: "Canadian Regulatory Return"
learning_objective: "IFRS 17 financial reporting"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Canadian+Regulatory+Return
  - Concepts/Financial+Statements
  - Concepts/Liability+for+Incurred+Claims
  - Concepts/Liability+for+Remaining+Coverage
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:8282e4ac8b5ed689f4098e0c6e13b9ec740440b619922fe31db9618b73387419
  sources:
    - "OSFI, Life Insurance Return (2026), detailed instructions for pages 20.004, 20.012, 20.014 and 20.022 — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/life-insurance-return-2026"
    - "IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, paragraphs 97, 100, 101, 103 and 105 — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-010.md
---

A life insurer is completing two pages of its regulatory return: the statement of profit or loss, and the liability roll-forward by remaining coverage and incurred claims. The figures for contracts issued, in \$000, are:

| Opening balance | |
| :--- | ---: |
| Liability for remaining coverage, excluding the loss component | 410,000 |
| Loss component | 6,000 |
| Liability for incurred claims | 48,000 |

| Movement in the year | |
| :--- | ---: |
| Insurance revenue | 126,000 |
| Claims and expenses incurred in the year, excluding investment components | 88,000 |
| Reduction in estimates of claims incurred in earlier years | 3,000 |
| Amortization of insurance acquisition cash flows | 7,000 |
| New losses on onerous groups | 2,500 |
| Investment components that became payable | 12,000 |
| Finance expense on the liability for remaining coverage | 16,000 |
| Finance expense on the liability for incurred claims | 1,000 |
| Premiums received | 140,000 |
| Acquisition cash flows paid | 9,000 |
| Claims, expenses and investment components paid | 97,000 |

The net expense from reinsurance contracts held is 5,000.

## Part a (2 points)

Calculate the insurance service result, in \$000.

### Answer
26500

### Explanation

Insurance service expenses are

$$
88{,}000 - 3{,}000 + 7{,}000 + 2{,}500 = 94{,}500
$$

The insurance service result is

$$
126{,}000 - 94{,}500 - 5{,}000 = 26{,}500
$$

or **26,500**. Premiums received, investment components and finance expenses are left out.

## Part b (3 points)

Prepare the roll-forward and give the three closing balances.

### Explanation

| \$000 | Remaining coverage, excluding loss component | Loss component | Incurred claims |
| :--- | ---: | ---: | ---: |
| Opening balance | 410,000 | 6,000 | 48,000 |
| Insurance revenue | (126,000) | | |
| Claims and expenses incurred | | | 88,000 |
| Change for earlier years | | | (3,000) |
| Amortization of acquisition cash flows | 7,000 | | |
| New losses | | 2,500 | |
| Investment components | (12,000) | | 12,000 |
| Finance expense | 16,000 | | 1,000 |
| Premiums received | 140,000 | | |
| Acquisition cash flows paid | (9,000) | | |
| Claims, expenses and investment components paid | | | (97,000) |
| **Closing balance** | **426,000** | **8,500** | **49,000** |

The closing total is 483,500. The investment components move from one liability to the other and don't touch profit or loss.

## Part c (2 points)

Give two checks between pages of the return that these figures allow, and say what the movements tell a supervisor about the year.

### Explanation

**Sample answer**

Checks:

- Insurance revenue of 126,000 in the roll-forward should equal the revenue from contracts issued in the statement of profit or loss.
- The closing total of 483,500 should equal the net liability for contracts issued on the balance sheet, assets and liabilities together.

Reading: the estimates for earlier years were slightly too high, since 3,000 was released, which is 6.2% of the opening liability for incurred claims. The loss component grew by 2,500, so some groups became onerous or were issued at a loss. A supervisor would ask which products caused it, because the loss is recognized at once while the profit on other groups emerges over time.

Source: OSFI, [Life Insurance Return (2026)](https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/life-insurance-return-2026), detailed instructions for pages 20.004, 20.014 and 20.022. IFRS 17, paragraphs 80 to 85, 100, 103 and 105, as adopted in [Commission Regulation (EU) 2021/2036](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036).
