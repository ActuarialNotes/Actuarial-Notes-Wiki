---
id: "gi302-gifreu-2024s-q9"
exam: "Exam GI-302"
originally_exam: "Exam GIFREU"
topic: "Risk-Based Capital"
learning_objective: "U.S. GI Financial Reporting and Financial Health Measurement"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Risk-Based+Capital
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f2c0f5e137739ec2c53520d0ee4812c7ec12706dedf4e941ccb263397694dbd4
  sources:
    - "Exam GI 302 curated past exam questions, p. 98, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf"
    - "Exam GI 302 curated past exam solutions, pp. 146-149, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf"
    - "Exam GI 302 curated solutions workbook, tab S24 Q09, sha256:0f4adc46cb7d1784810315e5fd574613f1c653f2a7d6daa1ac0e4642d6e50b1d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-302/gi302-gifreu-2024s-q9.md
---

[The SOA's case study for this sitting](https://www.soa.org/globalassets/assets/files/edu/2024/spring/case-study/gifreu-case-study.pdf)

Calculate the following for R-Dan's NAIC RBC as of December 31, 2023:

(i) Bond size adjustment factor

(ii) Asset concentration charge for fixed income securities

(iii) Asset concentration charge for equities

(iv) $R_{1}$ risk charge

(v) $R_{2}$ risk charge

(vi) Excessive Growth Charge for Reserves

(vii) Excessive Growth Charge for Premium

### Explanation

(\$000 Omitted)

(i) Bond size adjustment factor

Using Section 5 of the Case Study:

Number of bonds subject to the factor is total number of bonds (380) less bonds guaranteed by U.S. government (5) less Class 1 bonds from U.S. government agencies (30) = 345

Using factors on the last table of Case Study page 40:

Bond size adjustment factor = 50 × 2.5 + 50 × 1.3 + 245 × 2.5 = 1.261

(ii) Asset concentration (ACon) charge for fixed income securities (i.e., bonds for R-Dan)

Using Section 5 of the Case Study for reported amounts and the RBC factor for bonds on the second last table of Case Study page 40, we have:

| Bonds | Class 2 | Class 3 | Class 4 | Class 5 | Total |
|---|---|---|---|---|---|
| Reported | 15,046 | 8,079 | 2,844 | 2,091 | |
| Factor | 1.0% | 2.0% | 4.5% | 10.0% | |
| ACon charge | 150 | 162 | 128 | 209 | 649 |

(iii) Asset concentration (ACon) charge for equities (i.e., common stock for R-Dan)

Using Section 5 of the Case Study for reported amount and the RBC factor for common stock on the first table of Case Study page 41, we have:

6,820 × 15% = 1,023

(iv) $R_{1}$ risk charge (for fixed income securities)

For bond charge:

- Reported amounts for bonds, use Section 5 of the Case Study for \$ distribution of bonds by class times reported amount of bonds on Annual Statement page 2 col 3 row 1.

- RBC factor charge % for bonds by class is on the first table of Case Study page 41.

| | | Reported | Charge % | Charge |
|---|---|---|---|---|
| Bond | Class 1 | 182,880 | 0.3% | 549 |
| Bond | Class 2 | 103,632 | 1.0% | 1,036 |
| Bond | Class 3 | 36,576 | 2.0% | 732 |
| Bond | Class 4 | 24,384 | 4.5% | 1,097 |
| Bond | Class 5 | 12,192 | 10.0% | 1,219 |
| Bond | Class 6 | 6,096 | 30.0% | 1,829 |
| Bonds | TOTAL | | | 6,462 |

For bond size adjustment charge:

- Take the reported amounts from table above, estimating an adjustment for Class 1 to remove those guaranteed by U.S. government and the factor from the answer to part (i). The result is 1,657.

For cash and other short term investment charge:

- Take the reported amount from Annual Statement page 2, times the factor as shown in the second table on Case Study page 40. The result is 20.

Asset concentration charge for fixed income securities (from the answer to part (ii)) is 649.

$R_{1}$ risk charge = 6,462 + 1,657 + 20 + 649 = 8,788

(v) $R_{2}$ risk charge

Common stock charge is the reported amount of 28,400 (from Annual Statement page 2 col 3 row 2.2) times the RBC factor of 15% (from the first table on Case Study page 41). The result is 4,260.

Asset concentration charge for equities (from part (iii)) is 1,023.

$R_{2}$ risk charge = 4,260 + 1,023 = 5,283

(vi) Excessive Growth Charge for Reserves

For three-year average growth:

Use gross written premiums from 2020 to 2023 (as shown in Annual Statement page 17, columns 1 to 4 of row 6) to calculate three successive year-to-year growth rates. This results in 6.4%, 10.3% and 13.6%, with an average of 10.1%

The excess growth rate is the three-year average growth rate minus 10% which is 0.1%.

Net reserves are 289,500 (Schedule P Part 1 Summary, col 24 row 12)

Excessive Growth Charge for Reserves = 289,500 × 0.1% × 0.45 = 111

(vii) Excessive Growth Charge for Premium

Use the excess growth rate of 0.1% as calculated in part (vi).

Net written premiums are 607,700 (Underwriting and Investment Exhibit Part 1B, col 6 row 35).

Excessive Growth Charge for Premium = 607,700 × 0.1% × 0.225 = 117

> [!note] Editor's note
> The full formula for the factor in (i) is $\frac{50 \times 2.5 + 50 \times 1.3 + 245 \times 1.0}{345} = 1.261$. Bonds past the first 100 have a factor of 1.0, not 2.5.

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

This question tested a candidate's ability to calculate amounts required within an NAIC RBC calculation. It made use of information included in the GI FREU Case Study. Data from the GI FREU Case Study was preloaded in Excel for the candidate to use.

Some of the amounts may be derived using more than one approach. The model solution shows one approach.
