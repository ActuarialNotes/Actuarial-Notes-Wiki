---
id: "f2ret-an-036"
exam: "Exam F2RET"
topic: "Actuarial Cost Method"
learning_objective: "Accounting standards"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Actuarial+Cost+Method
  - Concepts/Defined+Benefit+Obligation
  - Concepts/Vesting
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:4f2567faf0db975adf086e4832fe1e87209c8f73e48e5df73e75aa1e95a08e8d
  sources:
    - "IAS 19, paragraphs 67 to 70, 83 and 87, as adopted in Commission Regulation (EU) 2023/1803, sha256:277e50295f33dee5ca91bf71bb735764145f3d8c613f270ad02ac80d4c10d57c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
    - "FASB, Statement No. 87, paragraphs 17, 18 and 40, sha256:35bde2a2b7adcf57dce79808360293746155e03c0a748bacfe360a901b56dc1d — https://storage.fasb.org/fas87.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ret/f2ret-an-036.md
---

A pension plan pays 1.5% of final salary for each year of service, from age 65. A member is 45, earns \$80,000 and has 10 years of service. Use these assumptions:

- Salary at retirement is 20 years of increases at 3% above the current salary.
- The discount rate is 5%.
- The value at 65 of a pension of \$1 a year is \$13.
- The probability that the member stays until 65 is 0.85. If the member leaves earlier, ignore any benefit.

## Part a (3 points)

Calculate the obligation for this member under IAS 19, to the nearest dollar.

### Answer

\$90,261

### Explanation

IAS 19 requires the projected unit credit method, so the salary is projected and only service to date is counted.

$$\text{Pension} = 0.015 \times 10 \times 80{,}000 \times 1.03^{20} = 21{,}673$$

$$\text{Obligation} = 21{,}673 \times 13 \times 1.05^{-20} \times 0.85 = \$90{,}261$$

## Part b (2 points)

Calculate the service cost for the coming year, valued today, to the nearest dollar.

### Answer

\$9,026

### Explanation

Each year of service earns the same share of the projected pension, so one more year is one-tenth of the obligation for ten: ${}90{,}261 / 10 = \$9{,}026$.

## Part c (2 points)

Calculate the obligation if future raises are ignored, and name the U.S. measure that ignores them.

### Answer

\$49,976

### Explanation

$$0.015 \times 10 \times 80{,}000 \times 13 \times 1.05^{-20} \times 0.85 = \$49{,}976$$

This is the accumulated benefit obligation, which U.S. rules disclose. The amount on the balance sheet uses projected salaries under both standards.

## Part d (2 points)

The plan's funding valuation uses the entry age normal method. Explain whether the company can use that figure in its accounts to save work.

### Explanation

No. IAS 19 allows only the projected unit credit method. Entry age normal sets a level cost over the whole career, so it places more of the cost on early years and gives a different obligation. The funding discount rate would usually be different too. The member data and some demographic assumptions could be shared between the two valuations if they are best estimates.

Source: IAS 19, paragraphs 67 to 70, 83 and 87, as adopted in [Commission Regulation (EU) 2023/1803](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803); FASB, [Statement No. 87](https://storage.fasb.org/fas87.pdf), paragraphs 17, 18 and 40; Actuarial Notes, *Defined Benefit Obligation* and *Actuarial Cost Method*.
