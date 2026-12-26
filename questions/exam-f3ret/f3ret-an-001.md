---
id: "f3ret-an-001"
exam: "Exam F3RET"
topic: "Assuris"
learning_objective: "Pension plan de-risking"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Assuris
  - Concepts/Annuity+Purchase
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:9a1122dc2d907a0c9141204bf959c46afe1bae5713c74a9edfe4dd0bbc95fd66
  sources:
    - "Assuris, Assuris Protection (benefit limits), sha256:17a9d1bab14fc13e196396e2ffec6621bedc43a0c842d90391d8a6102df2c1ab — https://assuris.ca/how-am-i-protected/assuris-protection/"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-001.md
---

An Ontario pension plan is buying a buy-out annuity for 140 pensioners. Every insurer that quoted is a member of Assuris, and their prices are almost the same.

| Pensioners | Monthly pension of each |
| ---: | ---: |
| 120 | \$2,900 |
| 15 | \$6,200 |
| 5 | \$9,500 |

## Part a (2 points)

The whole purchase is placed with one insurer, which later fails. Calculate the total monthly pension that Assuris doesn't protect, in dollars.

### Answer

14050

### Explanation

Assuris protects the higher of \$5,000 a month and 90% of the monthly income.

| Pension | 90% | Protected | Not protected | Pensioners | Total |
| ---: | ---: | ---: | ---: | ---: | ---: |
| \$2,900 | \$2,610 | \$2,900 | \$0 | 120 | \$0 |
| \$6,200 | \$5,580 | \$5,580 | \$620 | 15 | \$9,300 |
| \$9,500 | \$8,550 | \$8,550 | \$950 | 5 | \$4,750 |

The total is **\$14,050 a month**, all of it owed to the 20 largest pensioners.

## Part b (2.5 points)

A trustee proposes dividing all 140 pensions equally between two insurers. Assess the proposal and recommend how to place the purchase.

### Explanation

Points to make:

- Protection applies separately to each member company. Half of \$6,200 is \$3,100 and half of \$9,500 is \$4,750, so both halves are protected in full.
- The 120 smaller pensions are already protected in full, so dividing them adds nothing.
- Each divided pensioner has two payers, two certificates and two sets of tax slips.

**Sample answer.** The proposal removes the whole \$14,050 of exposure, but it does so by dividing 140 pensions when only 20 need it. I would divide the 20 pensions above \$5,000 between two insurers and place the 120 smaller ones with a single insurer, which can be either of the two. Every pension is then protected in full. The committee should check that dividing the large pensions doesn't raise the price, and should still compare the insurers' financial strength, because Assuris is a last resort.

## Part c (1.5 points)

Under your recommendation, the \$9,500 pensions rise by 2% each year. Determine whether they stay protected in full, and explain what follows for the choice of the number of insurers.

### Explanation

Each half starts at \$4,750. After three increases it is ${}4{,}750 \times 1.02^3 = \$5{,}040.74$, which is above \$5,000, so a small part is no longer protected.

After two increases it was \$4,941.90, still within the limit. Dividing these five pensions among three insurers would start each part at \$3,167 and leave room for many years of increases. The committee has to weigh that against a third payer for five people. The loss at first is small, because 90% of each part is always protected.

Source: Actuarial Notes, *Assuris* and *Annuity Purchase*; Assuris, *Assuris Protection*, https://assuris.ca/how-am-i-protected/assuris-protection/
