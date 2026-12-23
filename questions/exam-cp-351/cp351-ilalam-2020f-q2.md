---
id: "cp351-ilalam-2020f-q2"
exam: "Exam CP-351"
originally_exam: "Exam ILALAM"
topic: "Interest Rate Risk"
learning_objective: "Measuring Risks from Assets and Liabilities"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Interest+Rate+Risk
  - Concepts/Asset-Liability+Management
  - Concepts/Callable+Bond
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:3f70542897439d62cfd8a40356347f34795e29a836b512f577b2bbbc927d0617
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.36-37, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.51-53, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
    - "CP 351 curated past exam workbook, tab ILA LAM F20 Q2-Solution, sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-ilalam-2020f-q2.md
---

*Parts (a), (b), (c) are no longer on this exam and left out.*

CW Life is attempting to acquire a block of insurance. You have been asked to recommend a discount curve and assess the interest rate exposure of the block. You are given:

- 100 years of monthly liability cashflows
- The investment strategy is to match asset and liability cash flows
- Detailed information about assets in the portfolio

Your model has produced the following results:

| Key Rate Duration by Term | 1 Year | 5 Years | 10 Years | 20 Years | 30 Years | Total |
|---|---|---|---|---|---|---|
| Asset | 0.1 | 0.5 | 0.9 | 2 | 9.9 | X |
| Liability | 0.05 | Y | 0.4 | 1 | 12 | Z |
| Portfolio Size | 100,000 | 200,000 | 100,000 | 300,000 | 300,000 | 1,000,000 |

- Income impact of a minus 10 basis point parallel shift = -200

## Part d (4 points)

(i) Calculate the values for X, Y, and Z in the chart.

(ii) Calculate the income impact from the following movement in interest rates:

| In basis points | 1 Year | 5 Year | 10 Year | 20 Year | 30 Year |
|---|---|---|---|---|---|
| Interest Rate Change | 20 | 15 | -30 | -20 | -5 |

Show all work, including writing out relevant formulas used in any calculations

(iii) Recommend changes to the asset portfolio to reduce interest rate exposure.

### Explanation

(i)

X = sum of asset KRDs = 0.1 + 0.5 + 0.9 + 2 + 9.9 = 13.4

Asset Exposure = (-0.1%)\*1,000,000\*13.4\*(-) = 13400

Liability Exposure = -13400+(-200) = -13600

Z = -13600/1,000,000/(-0.1) = 13.6

Y = Z - sum of Liability KRDs = 13.6 – 0.05 – 0.4 – 1 – 12 = 0.15

(ii)

Calculate income impact using the formula:

Income Impact = –1 × Rate Change × Net KRD × 1,000,000

**1-Year:**

Rate Change = +20 bps, Net KRD = 0.1 – 0.05 = 0.05

Income Impact = –(20 / 10,000) × 0.05 × 1,000,000 = –100

**5-Year:**

Rate Change = +15 bps, Net KRD = 0.5 – 0.15 = 0.35

Income Impact = –(15 / 10,000) × 0.35 × 1,000,000 = –525

**10-Year:**

Rate Change = –30 bps, Net KRD = 0.9 – 0.4 = 0.5

Income Impact = –(–30 / 10,000) × 0.5 × 1,000,000 = 1,500

**20-Year:**

Rate Change = –20 bps, Net KRD = 2 – 1 = 1

Income Impact = –(–20 / 10,000) × 1 × 1,000,000 = 2,000

**30-Year:**

Rate Change = –5 bps, Net KRD = 9.9 – 12 = –2.1

Income Impact = –(–5 / 10,000) × (–2.1) × 1,000,000 = –1,050

Therefore:

Total Income Impact = –100 – 525 + 1,500 + 2,000 – 1,050 = 1,825

(iii)

The portfolio is exposed to non-parallel curve movements because it is not key rate duration matched, particularly at the 30 year point where assets are shorter than liabilities.

To reduce the interest rate risk, the asset portfolio could be traded longer to close the key rate gaps. For example, buying more 30 year assets and selling some 10 and 20 year assets would close the majority of the risk.

### Examiner Report

For (i), candidates did very well. For (iii), candidates did poorly as many candidates only discussed the interest rate exposure for asset only or effective duration only, without recommending any changes to address asset liability KRD mismatches.

## Part e (2 points)

After conducting your work an error in the asset information is found. What was reported as a 30-year bond is in fact a 30-year bond which can immediately be called at par.

Explain how the key rate duration profile will change if:

(i) The coupon rate of the callable bond is the same as the non-callable bond.

(ii) The coupon rate of the callable bond is higher than the non-callable bond.

### Explanation

(i)

Callable bonds can be exercised at any time, so the duration is naturally lower than a non-callable bond. Short-term KRD will increase and long-term KRD will decrease comparing to non-callable bond

(ii)

There is a higher probability the bond will be called so the effective duration is shorter. Short-term KRD will further increase and long-term KRD will further decrease comparing to non-callable bond with lower coupon rate

### Examiner Report

Candidates did well in this question. Most candidates correctly described the behavior at short-term KRD but did not mention the behavior for long-term KRD. Also come candidates did not explain why callable bonds with same or higher coupon would result the corresponding behavior.
