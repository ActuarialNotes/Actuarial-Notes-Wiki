---
id: "f2ret-an-007"
exam: "Exam F2RET"
topic: "IFRIC 14"
learning_objective: "Accounting standards"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/IFRIC+14
  - Concepts/IAS+19
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:b5b774e4597bced6b514b830ef77cc9d2201cf2953376c23e2afd4294527676b
  sources:
    - "IFRIC 14, paragraphs 9 and 11 to 16, as adopted in Commission Regulation (EU) 2023/1803, sha256:277e50295f33dee5ca91bf71bb735764145f3d8c613f270ad02ac80d4c10d57c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ret/f2ret-an-007.md
---

A pension plan has assets of \$264 million and a defined benefit obligation of \$225 million under IAS 19. The employer has no right to a refund of surplus. There is no minimum funding requirement for future service. The plan is closed to new members, and the employer's service cost is expected to be \$4.2 million at the end of each of the next 7 years and nothing afterwards. The IAS 19 discount rate is 4.5%.

## Part a (3 points)

Calculate the asset that the employer records, in \$ millions to two decimal places.

### Answer

24.75

### Explanation

- The surplus is ${}264 - 225 = \$39$ million.
- The only benefit available is lower future contributions. Its value is the present value of the employer's service cost: ${}4.2 \times 5.8927 = \$24.75$ million.
- The asset is the smaller of the two.

## Part b (1 point)

State where the rest of the surplus is recorded, if there was no effect of the ceiling before.

### Explanation

The effect of the ceiling is ${}39 - 24.75 = \$14.25$ million. The change in it is a remeasurement, so it is a loss in other comprehensive income.

## Part c (2 points)

The plan text is amended to give the employer an unconditional right to 40% of any surplus on wind-up. Ignore costs and taxes. Determine whether the employer can add 40% of the surplus to the amount in part a.

### Explanation

Not in full, if doing so counts the same surplus twice. The employer finds the *maximum* benefit from refunds, contribution reductions or a combination, and a combination can't rest on assumptions that exclude each other.

- A refund alone would give ${}0.40 \times 39 = \$15.60$ million, less than part a.
- A combination could use \$24.75 million for contributions while the plan runs, and then refund 40% of what is left: ${}0.40 \times 14.25 = \$5.70$ million. That gives \$30.45 million.

The combination is acceptable only if the plan could run on contribution reductions first and then be wound up. No discount applies to a refund that is a proportion of the surplus.

Source: IFRIC 14, paragraphs 9, 11, 13, 15 and 16, as adopted in [Commission Regulation (EU) 2023/1803](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803); Actuarial Notes, *IFRIC 14*.
