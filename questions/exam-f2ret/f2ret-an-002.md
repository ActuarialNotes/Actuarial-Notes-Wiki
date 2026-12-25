---
id: "f2ret-an-002"
exam: "Exam F2RET"
topic: "IAS 19"
learning_objective: "Accounting standards"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/IAS+19
  - Concepts/Balance+Sheet
  - Concepts/Income+Statement
  - Concepts/Comprehensive+Income
  - Concepts/Actuarial+Gain+and+Loss
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:3eab7bd356f7ffd01453b5c60d56a225a41272bdd58bd463eb7fad1e97bb4fb5
  sources:
    - "IAS 19, paragraphs 57, 120, 123 and 127, as adopted in Commission Regulation (EU) 2023/1803, sha256:277e50295f33dee5ca91bf71bb735764145f3d8c613f270ad02ac80d4c10d57c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ret/f2ret-an-002.md
---

A company reports its pension plan under IAS 19. Amounts are in \$ millions. The discount rate at the start of the year was 4.5%. Contributions and benefits were paid at the end of the year, and there is no asset ceiling.

| | Obligation | Assets |
| :--- | ---: | ---: |
| Start of year | 318 | 287 |
| Current service cost | 11 | |
| Employer contributions | | 17 |
| Benefits paid | 15 | 15 |
| End of year | 326 | 309 |

## Part a (3 points)

Calculate the pension cost in profit or loss, to three decimal places.

### Answer

12.395

### Explanation

Net interest is ${}0.045(318 - 287) = 1.395$. Adding the service cost gives ${}11 + 1.395 = 12.395$.

## Part b (3 points)

Calculate the amount in other comprehensive income (OCI), to three decimal places. State whether it is a gain or a loss.

### Answer

Gain of 9.395

### Explanation

- Expected obligation: ${}318 + 11 + 0.045(318) - 15 = 328.310$. The actual figure is 326, so there is an actuarial gain of ${}2.310$.
- Expected assets: ${}287 + 0.045(287) + 17 - 15 = 301.915$. The actual figure is 309, a gain of ${}7.085$.
- Together they are a gain of ${}9.395$.

## Part c (2 points)

Reconcile the opening and closing amounts on the balance sheet.

### Explanation

The net liability is ${}318 - 287 = 31$ at the start and ${}326 - 309 = 17$ at the end.

$$31 + 12.395 - 9.395 - 17.000 = 17.000$$

The cost in profit or loss increases the liability. The gain in OCI and the contributions reduce it. The contributions don't appear in profit or loss.

Source: IAS 19, paragraphs 57, 63, 120, 123 and 127, as adopted in [Commission Regulation (EU) 2023/1803](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803); Actuarial Notes, *IAS 19*.
