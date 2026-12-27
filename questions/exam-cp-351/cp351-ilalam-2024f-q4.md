---
id: "cp351-ilalam-2024f-q4"
exam: "Exam CP-351"
originally_exam: "Exam ILALAM"
topic: "Interest Rate Risk"
learning_objective: "Measuring Risks from Assets and Liabilities"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Interest+Rate+Risk
  - Concepts/Duration
  - Concepts/Embedded+Option
points: 11
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d496f2e5266053fa19fef00e822384cfb3fabccd060c0cd749217c8ce869aa2f
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.45-46, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.66-70, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
    - "CP 351 curated past exam workbook, tab ILA LAM F24 Q4 (b)(i), sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-ilalam-2024f-q4.md
---

You are evaluating two potential securities to include in a broader asset portfolio:

- Security A: 7-year zero-coupon bond (ZCB)
- Security B: An alternative asset that pays 100 at the end of years 3, 7, and 15

You are given the following prices of ZCBs maturing for 100 in (t) years.

| t | 3 | 7 | 15 |
|---|---|---|---|
| Price | 95.88 | 74.09 | 47.94 |

For Security B, a student has calculated the key rate durations (KRDs) for each cash flow.

| t | 3 | 7 | 15 |
|---|---|---|---|
| KRD | 1.32 | 2.19 | 3.30 |

## Part a (2 points)

(i) Determine whether the student calculated the correct key rate durations. Show all work.

(ii) Demonstrate that the two securities have the same effective duration. Show all work.

### Explanation

KRD = (Price of zero-coupon bond/total portfolio value) \* zero-coupon bond's KRD

Total portfolio value

= 217.91

| t | Weight | Effective Duration | KRD |
|---|---|---|---|
| 3 | 95.88/217.91=44% | 3.00 | 44%\*3=1.32 |
| 7 | 74.09/217.91=34% | 7.00 | 34%\*7=2.38 |
| 15 | 47.94/217.91=22% | 15.00 | 22%\*15=3.30 |

Key rate duration of year 7 is incorrectly calculated.

Effective duration of security A = 7year

Effective duration of security B = 1.32+2.38+3.3=7

Two securities have the same effective duration.

### Examiner Report

Most of the students were able to identify that the two securities should have the same effective duration, although they are not able to calculate the correct key rate duration for security B at each tenor. Full points is only given to if everything is calculated correctly.

## Part b (5 points)

You are given the following three yield-curve shocks:

| Scenario | 3 | 7 | 15 |
|---|---|---|---|
| X | 0.2% | 0.0% | -0.2% |
| Y | -0.2% | -0.2% | -0.2% |
| Z | -0.2% | 0.0% | 0.2% |

(i) Calculate the change in the value of Security A and B under each scenario. Show all work.

(ii) Explain why effective duration is often inadequate in measuring a security's interest rate risk exposure. Justify your answer using part (i).

(iii) Identify two other advantages of key rate duration over effective duration.

### Explanation

(i)

Scenario X:

- Portfolio A is unaffected since the 7-year rate does not change

- Portfolio B = -D(3) \* 0.20% \* MV + -D(15) \* (-0.20%) \* MV

Scenario Y:

Level shift so can use effective duration

- Portfolios A and B = -(EffD)\*(-0.20%)\*MV

Scenario Z:

- Portfolio A is unaffected since the 7-year rate does not change

- Portfolio B = -D(3) \* (-0.20%) \* MV + -D(15) \* 0.20% \* MV

Change

| Portfolio | Scenario X | Scenario Y | Scenario Z |
|---|---|---|---|
| A | - | 1.04 | - |
| B | 0.8 | 3.05 | -0.8 |

(ii)

Effective duration predicts the change in price for a parallel yield curve shift. However, the spot curve rarely moves in a parallel fashion even on the infinitesimal level, which makes effective duration not precise enough in many bond portfolio strategies, such as hedging or immunization. When these strategies fail to be effective, often it is not because the yield curve shifts too much, but because the yield curve does not shift in a parallel fashion.

Observations from part (i):

Scenarios 1 and 3 do not affect portfolio A because the 7-year rate does not change, but portfolio B is affected. The portfolios have the same effective duration, but very different interest rate exposures. They behave very differently under non-parallel yield curve shifts. Therefore, effective duration is not useful for non-parallel yield curve shifts. You must understand the sensitivity of each key rate.

(iii)

KRDs recognize that the yield curve movement is driven by multiple market factors. The validity of key rate durations does not depend on any equilibrium model of the yield curve movement. Key rate durations are applicable over a broad range of arbitrary yield curve movements. It is easy to use KRDs to create a replicating portfolio of a bond with embedded options using zero-coupon bonds. Thus, the cash flow of the replicating portfolio correctly represents the instantaneous expected cash flow of the option. Hence, key rate durations can provide valuable insight into option-embedded bond behavior that other measures (such as effective duration) cannot.

### Examiner Report

Most of the students were able to identify that the price change = key rate duration \* rate change. However, only a few students understand that MV should be used in the calculation instead of Par value.

Part ii and Part iii were very poorly done. Most of the students were not able to justify answers in associating with part i) and were only able to identify one advantage of using key rate duration over effective duration.

## Part c (4 points)

You are considering investing in the following asset classes:

- Callable Corporate Bonds
- Callable Bonds with a Sinking Fund
- European Call Options
- European Put Options

Contrast the interest rate risk profile of these assets, including the sensitivity to rate changes at different points in the yield curve.

### Explanation

**Callable Corporate Bond**

Callability shortens the effective duration

The callable bonds are more sensitive to the shorter-term key rate changes however a callable bond with a lower coupon rate has less probability of being called which means that the effective duration is relatively higher and the bond also tends to be more sensitive to the longer-term key rate risk

The increase in interest rate risk exposure is not uniform across the yield curve but is more substantial for the long-term rate

**Callable Bond with a Sinking Fund**

The sinking fund reduces the effective duration of the bond

The sinking fund makes the bond more sensitive to the shorter-term key rates

Significantly reduces the long-term rate exposure since much of the portion of the bonds has been sunk over the years

**European Call Option**

The option is insensitive to the changes of any key rates with a term before the expiration date

The key rate duration for the expiration date is negative

A call option is exposed much more to a curvature yield curve movement than to a parallel movement

**European Put Option**

Has a positive key rate duration at expiration but negative key rate durations beyond the expiration date

The key rate duration profile of a European put option is almost the mirror image of that of a European call option, but the magnitude of the key rate durations is not the same

The relationship between the key rate durations of the call and the put can be derived from the put/call parity

### Examiner Report

This section was done poorly. Most of the students were not able to compare and contrast the duration difference between these assets. Some students described the asset feature instead of focusing on the impact of different features on duration of each assets.
