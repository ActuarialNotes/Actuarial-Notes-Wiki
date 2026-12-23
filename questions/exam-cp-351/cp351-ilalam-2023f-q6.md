---
id: "cp351-ilalam-2023f-q6"
exam: "Exam CP-351"
originally_exam: "Exam ILALAM"
topic: "Interest Rate Risk"
learning_objective: "Measuring Risks from Assets and Liabilities"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Interest+Rate+Risk
  - Concepts/Macaulay+Duration
  - Concepts/Duration
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:2f37b836693c3e510a0bf822589d647c9fedb660f9e254f80fcad03177c6096a
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.44, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.63-65, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
    - "CP 351 curated past exam workbook, tab ILA LAM F23 Q6(a); ILA LAM F23 Q6(c), sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-ilalam-2023f-q6.md
---

*Part (b) is no longer on this exam and left out.*

You are given the following information about a bond:

| Face value | 250,000 |
|---|---|
| Time to maturity | 10 years |
| Annualized yield to maturity | 3.0% |
| Semi-annual coupon payment | 4.5% |

## Part a (1 point)

Calculate the Macaulay Duration of the bond.

### Explanation

Semi-annual coupons of 250,000 \* 4.5% \* 0.5 = 5,625

Face at maturity = 250,000

t1 = 0.5, 1, 1.5,..., 10 (weightings)

t2 = 1,2,3,..., 20 (discount periods)

Discount rate = 3% \* 0.5 = 1.5% per period

Bond price = sum[(coupons +face) \* discount rate] = 282,191

Numerator = sum[t1\* (coupons+face) \* discount rate] = 2,339,319

Macauley duration = numerator / bond price = 8.29

Detailed calculations below:

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-ilalam-2023f-q6-1.png)

### Examiner Report

Candidates generally did well on this part of the question. Common errors included not halving the coupon rate, discounting at the annual yield instead of the semi-annual yield, and weighting with annual coupons instead of semi-annual coupons (ie. t=1, 2, 3... instead of t=0.5, 1, 1.5,...) and partial credit was given accordingly.

## Part c (1 point)

You want to exchange one bond issue for another that you believe is undervalued.

| | Existing Bond | New Bond |
|---|---|---|
| Market Value | 350,000 | n/a |
| Price | 90 | 115 |
| Duration | 5 | 7 |

Determine the par value of the new bond needed to keep the duration of the portfolio constant.

### Explanation

Dollar duration(old) = price(old) \* duration(old) / 100 = 90 \* 5 / 100 = 4.5

Dollar duration(new) = price(new) \* duration(new) /100 = 115 \* 7 / 100 = 8.05

#units = MV(old) / price(old) = 350,000 / 90 = 3,889

MV(new) = dollar duration (old) / dollar duration (new) \* 100 \* #units

= 4.5 / 8.05 \* 100 \* 3,889

=217,391

Par value = MV(new) / price(new) \* 100 = 217,391 / 115 \* 100 = 189,036

> [!note] Editor's note
> The par value is 217,391, not 189,036. The dollar durations here are per 100 of par, so $\frac{4.5}{8.05} \times 100 \times 3{,}889 = 217{,}391$ is already the par value of the new bond. At a price of 115 it is worth 250,000. Check: $250{,}000 \times 7 = 350{,}000 \times 5 = 1{,}750{,}000$, so the duration is kept.

### Examiner Report

Candidates did poorly on this part of the question. The majority of candidates incorrectly calculated dollar duration based on market value instead of price. Partial credit was awarded to those who correctly calculated dollar durations.
