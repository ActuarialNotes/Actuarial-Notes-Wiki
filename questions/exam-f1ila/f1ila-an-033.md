---
id: "f1ila-an-033"
exam: "Exam F1ILA"
topic: "Valuation"
learning_objective: "Principles of valuation – advanced topics"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Valuation
  - Concepts/General+Measurement+Model
  - Concepts/Best-Estimate+Reserve
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:3fded6cb2a340c9f591c59ee98843c41af94684b9bdf29842639f243681f25db
  sources:
    - "NAIC, Valuation Manual (2025 edition), VM-20 section 2.A and VM-01, sha256:d48f5ee7576b92c76d2e60f9dac51134d4240c32ff98653afbe6d8bb28191add — https://content.naic.org/sites/default/files/pbr-data-valuation-manual-2025-edition.pdf"
    - "IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, paragraphs 32, 33, 37 and 38 — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-033.md
---

A block of U.S.-style term insurance is valued on two bases at the same date, in \$ millions:

| VM-20 (United States) | |
| :--- | ---: |
| Net premium reserve | 52 |
| Deterministic reserve | 57 |
| Stochastic reserve | 55 |

| IFRS 17 (Canada) | |
| :--- | ---: |
| Present value of future cash flows | 40 |
| Risk adjustment for non-financial risk | 4 |
| Contractual service margin | 9 |

There is no due and deferred premium asset, and the insurer computes all three VM-20 reserves.

## Part a (2 points)

Calculate the minimum reserve under VM-20 and the IFRS 17 liability. Give the VM-20 figure, in \$ millions, as your answer.

### Answer
57

### Explanation

The VM-20 minimum is the net premium reserve plus any excess of the larger of the other two reserves over it:

$$
52 + \max(0,\ 57 - 52) = 57
$$

The minimum is **\$57 million**. The IFRS 17 liability is ${}40 + 4 + 9 = \$53$ million.

## Part b (3 points)

Compare the two bases on the choice of assumptions, the allowance for uncertainty and the treatment of future profit.

### Explanation

**Sample answer**

| | VM-20 | IFRS 17 |
| :--- | :--- | :--- |
| Assumptions | The net premium reserve uses prescribed assumptions. The deterministic and stochastic reserves use the insurer's own prudent estimate assumptions | Current estimates without bias, from the insurer's own view and consistent with market prices |
| Uncertainty | Margins are built into each prudent estimate, and the stochastic reserve looks at the tail | One explicit risk adjustment, with its confidence level disclosed |
| Future profit | There is no separate item. Margins are released to profit as experience emerges | It is held in the contractual service margin and released as service is given |

The purposes differ too. VM-20 sets a minimum reserve for solvency regulation, while IFRS 17 measures performance for the readers of financial statements. In Canada, solvency is tested through capital, on top of the IFRS 17 balance sheet.

## Part c (2 points)

The chief executive officer concludes that the U.S. basis is \$4 million safer. Critique this conclusion.

### Explanation

**Sample answer**

The two totals aren't comparable measures of safety. Of the \$53 million, \$9 million is profit not yet earned, which is not owed to anyone. The amount expected to be needed is \$40 million, with \$4 million for uncertainty. The VM-20 total is a floor that includes margins of unknown size.

Safety also depends on the capital held above the liability. The insurer would have to compare the assets available with the total requirement, liability and capital together, on each basis.

Source: NAIC, [*Valuation Manual*](https://content.naic.org/sites/default/files/pbr-data-valuation-manual-2025-edition.pdf) (2025 edition), VM-20, section 2.A, and the definition of a prudent estimate assumption in VM-01. IFRS 17, paragraphs 32, 33, 37, 38 and 119, as adopted in [Commission Regulation (EU) 2021/2036](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036). The figures are the solution's own.
