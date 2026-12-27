---
id: "f1ila-an-030"
exam: "Exam F1ILA"
topic: "Layer of Insurance"
learning_objective: "Principles of valuation – advanced topics"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Layer+of+Insurance
  - Concepts/Net+of+Reinsurance
  - Concepts/Reinsurance
  - Concepts/Reinsurance+Contracts+Held
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:6da61e78b8b8b4e120d1379458b5d0df6a871bee6a9264ff63affb5f6cdbd702
  sources:
    - "IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, paragraphs 63, 78, 82 and B66(b) — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
    - "Bahnemann, Distributions for Actuaries, CAS Monograph 2 (2015), chapter 5, sections on excess and layer claim sizes, PDF pp. 154 and 161-162, sha256:d4d172f9646852ab018ae3f0df95e5fbdbfabda4db55d6d4596977ed2eaa3ef8 — https://www.casact.org/sites/default/files/2021-03/8_Bahnemann.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-030.md
---

A life insurer keeps the first \$500,000 of each life. Reinsurer A covers the next \$1,500,000 of each life. Reinsurer B covers everything above \$2,000,000. Four death claims are reported and unpaid at year end, with sums insured of \$300,000, \$900,000, \$2,500,000 and \$6,000,000.

## Part a (3 points)

Calculate the amount owed by each reinsurer and the amount kept by the insurer. Give the insurer's net amount, in \$000, as your answer.

### Answer
1800

### Explanation

| Claim (\$000) | Insurer | Reinsurer A | Reinsurer B |
| ---: | ---: | ---: | ---: |
| 300 | 300 | 0 | 0 |
| 900 | 500 | 400 | 0 |
| 2,500 | 500 | 1,500 | 500 |
| 6,000 | 500 | 1,500 | 4,000 |
| **9,700** | **1,800** | **3,400** | **4,500** |

The insurer keeps **\$1,800 thousand**. The layers add up to the gross claims of \$9,700 thousand. The layers must be applied to each life. Applying them to the total of 9,700 would leave the insurer with only 500.

## Part b (2 points)

The insurer could estimate its reinsurance recoveries directly, or estimate gross claims and net claims and take the difference. Compare the two approaches for this portfolio.

### Explanation

**Sample answer**

- **Gross less net.** Net claims are stable, because each life is capped at \$500,000, so they are easy to estimate. The recovery is what is left over. It takes in all the errors of both estimates, and it gives one total for both reinsurers.
- **Direct.** The recoveries are computed policy by policy from the sums insured and the terms of each treaty. They can be split by reinsurer, which is needed for credit risk and for recoveries in dispute. The large layers have few claims, so past recoveries are a weak guide, and the estimate should use the exposure in each layer.

For individual life insurance, sums insured are known, so the direct approach is practical. The other gives a check on the total.

## Part c (2 points)

The financial controller wants to show one net liability of \$1,800 thousand for these claims. Respond, and state the effect on the insurer if Reinsurer B fails and pays nothing.

### Explanation

**Sample answer**

IFRS 17 doesn't allow the net presentation. Reinsurance contracts held are measured and presented separately from the contracts they cover. The balance sheet shows a gross claims liability of \$9,700 thousand and a reinsurance asset of \$7,900 thousand, before any allowance for non-performance. The insurer still owes the policyholders in full.

If Reinsurer B pays nothing, the asset falls by \$4,500 thousand and the insurer's own cost rises from \$1,800 thousand to \$6,300 thousand. A single net figure would hide this exposure. The estimate of the recovery should already allow for the risk that a reinsurer doesn't pay.

Source: IFRS 17, paragraphs 63, 78, 82 and B66(b), as adopted in [Commission Regulation (EU) 2021/2036](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036). The comparison in part (b) is the solution's own.
