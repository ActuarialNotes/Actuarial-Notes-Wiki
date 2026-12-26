---
id: "f1ila-an-005"
exam: "Exam F1ILA"
topic: "IBNR"
learning_objective: "Principles of valuation – advanced topics"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/IBNR
  - Concepts/Unpaid+Claims
answer: "4.8"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:6a2aa25c842330a3c8aee59f042f8355c0cb461c324ba53399d865e67cc201df
  sources:
    - "IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, paragraph B65(b) and Appendix A, liability for incurred claims — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-005.md
---

A life insurer expects \$6.0 million of death claims in each calendar month. Its records show when deaths are reported:

| Month of reporting | Share of claims |
| :--- | ---: |
| Same month as the death | 45% |
| First month after | 35% |
| Second month after | 15% |
| Third month after | 5% |

Calculate the expected amount of deaths that have occurred but have not been reported at the end of a month. Give your answer in \$ millions to one decimal place.

## Explanation

Work back from the valuation date and ask what share of each month's deaths is still unreported.

| Month of death | Share reported | Share unreported |
| :--- | ---: | ---: |
| Month just ended | 45% | 55% |
| One month earlier | 80% | 20% |
| Two months earlier | 95% | 5% |
| Three months earlier | 100% | 0% |

$$
6.0 \times (0.55 + 0.20 + 0.05) = 4.8
$$

The liability for incurred but not reported deaths is **\$4.8 million**.

**Common wrong entries**

- **3.3** counts only the deaths of the month just ended.
- **13.2** adds the shares already reported.

Under IFRS 17 this amount is in the liability for incurred claims, which covers events that have occurred but have not been reported.

Source: IFRS 17, paragraph B65(b) and the definition of the liability for incurred claims in Appendix A, as adopted in [Commission Regulation (EU) 2021/2036](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036).
