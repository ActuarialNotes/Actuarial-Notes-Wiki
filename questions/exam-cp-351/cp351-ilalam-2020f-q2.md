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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:6e63c4a63dd0ea025297a889e564f0ff880ea23a0133b46994e4508c8055c57b
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-ilalam-2020f-q2.md
---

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

Income Impact = –(15 / 10,000) × 0.35 × 1,000,000 = –525 10-Year:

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
