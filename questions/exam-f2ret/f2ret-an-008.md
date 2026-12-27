---
id: "f2ret-an-008"
exam: "Exam F2RET"
topic: "IFRIC 14"
learning_objective: "Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/IFRIC+14
  - Concepts/Funding
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:d7dfaa6f8bae3dfe7db1a65f2a2ac11515c602bc0f27fa229c9574aaac920acc
  sources:
    - "IFRIC 14, paragraphs 18 to 24, as adopted in Commission Regulation (EU) 2023/1803, sha256:277e50295f33dee5ca91bf71bb735764145f3d8c613f270ad02ac80d4c10d57c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ret/f2ret-an-008.md
---

A plan will close in five years. It has a surplus of \$12 million under IAS 19, and the employer has no right to a refund. Payments are at the end of each year, and the discount rate is 5%. The law sets minimum contributions for future service. Amounts are in \$ millions.

| Year | 1 | 2 | 3 | 4 | 5 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Employer's IAS 19 service cost | 6.0 | 6.0 | 6.0 | 6.0 | 6.0 |
| Minimum contribution for future service | 7.5 | 7.5 | 5.0 | 4.0 | 3.0 |

## Part a (3 points)

Calculate the asset ceiling, in \$ millions to two decimal places.

### Answer

2.07

### Explanation

The yearly differences are $-1.5$, $-1.5$, ${}1.0$, ${}2.0$ and ${}3.0$. Their present value is

$$-\frac{1.5}{1.05} - \frac{1.5}{1.05^2} + \frac{1.0}{1.05^3} + \frac{2.0}{1.05^4} + \frac{3.0}{1.05^5} = 2.07$$

The years with a higher minimum contribution reduce the total. Only the total can't be negative. Setting years 1 and 2 to zero gives 4.86, which is too high.

## Part b (2 points)

The employer had already paid next year's \$7.5 million minimum contribution before the reporting date, and the law lets it count towards that year. The surplus of \$12 million includes it. Calculate the asset ceiling now, in \$ millions to two decimal places.

### Answer

9.57

### Explanation

A prepayment that reduces future minimum contributions is added in full: ${}7.5 + 2.07 = 9.57$. The present value in part a is still worked out as if there had been no prepayment. The result is below the surplus of \$12 million, so the ceiling still applies.

## Part c (2 points)

The plan also has a shortfall on the funding basis, and the employer must pay \$5 million for past service. Explain why this can create a liability in the accounts, although the plan has a surplus.

### Explanation

**Sample answer**

The \$5 million will add to a surplus that the employer already can't use in full. It can't be refunded, and it doesn't reduce contributions for future service. The employer is committed to paying money that it won't get any benefit from.

IFRIC 14 therefore records the unusable part as a liability when the obligation arises. That way the loss is recorded when the employer becomes committed, and none arises on the day it pays.

Source: IFRIC 14, paragraphs 18 to 24, as adopted in [Commission Regulation (EU) 2023/1803](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803); Actuarial Notes, *IFRIC 14*.
