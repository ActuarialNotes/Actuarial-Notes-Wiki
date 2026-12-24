---
id: "ila201u-ilalfmu-2024f-q1"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "GAAP"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/GAAP
  - Concepts/Reserve
  - Concepts/Deferred+Acquisition+Cost
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:501582b4facabdc63311cecbd9390fab09b2108252118d021e2fb589f708d1a8
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 5-8, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 5-11, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2024f-q1.md
---

For a block of life contingent payout annuities with a 2 year term-certain period, you are given:

- 100 policies were issued in the same year.
- Each policy has an initial premium of 10,000 with a fixed annual annuity benefit of 2,000.
- Commission is 5% of premium and no other expenses.
- The locked-in discount rate is 4.5%.
- Policies in force are used as the DAC amortization basis.
- Annuity benefit payment is used as the deferred profit liability (DPL) amortization basis.
- Benefit payment occurs at the end of the year based on survivorship at the beginning of the year.

## Part a (6 points)

You are given:

| Policy year | Survivors (beginning of year, based on assumed mortality) |
|---|---|
| 0 | 100 |
| 1 | 90 |
| 2 | 80 |
| 3 | 70 |
| 4 | 60 |
| 5 | 50 |
| 6 | 40 |
| 7 | 30 |
| 8 | 20 |
| 9 | 10 |
| 10 | 0 |

Calculate the following at the end of Year 1, assuming the current discount rate is the same as the locked-in discount rate:

(i) Benefit reserves

(ii) DAC

(iii) DPL

### Explanation

The annuity benefit for years 1 and 2 = 2,000 \* initial policy counts = 200,000 because of the term-certain period. The annuity benefit for year 3+ = 2000 \* survivors as of the beginning of the year.

Year 1 = 2,000 \* 100 = 200,000

Year 2 = 2,000 \* 100 = 200,000

Year 3 = 2,000 \* 80 = 160,000

Year 4 = 2,000 \* 70 = 140,000

Year 5 = 2,000 \* 60 = 120,000

Year 6 = 2,000 \* 50 = 100,000

Year 7 = 2,000 \* 40 = 80,000

Year 8 = 2,000 \* 30 = 60,000

Year 9 = 2,000 \* 20 = 40,000

Year 10 = 2,000 \* 10 = 20,000

It is equivalent to calculate survivorship instead of just multiplying by the survivors. Under this view, the annuity benefit for year 1 and year 2 = 2,000 \* initial policy counts. The annuity benefit for year 3+ = 2000 \* initial policy counts \* survivorship.

Year 1 = 2,000 \* 100 = 200,000

Year 2 = 2,000 \* 100 = 200,000

Year 3 = 2,000 \* 100 \* (80/100) = 160,000

Year 3 = 2,000 \* 100 \* (70/100) = 140,000

Etc.

The benefit reserve at time 1 is the liability for future policy benefits (LFPB) at time 1. The LFPB at time 1 is the present value of the annuity benefits from years 2-10, discounted to time 1 using the 4.5% discount rate.

(Year 2 Benefit \* v + Year 3 benefit \* v^2 + Year 4 benefit \* v^3...)

200,000 \* (1.045^-1) + 160,000\*(1.045^-2) + 140,000\*(1.045^-3) + 120,000\*(1.045^-4) + 100,000\*(1.045^-5) + 80,000\*(1.045^-6) + 60,000\*(1.045^-7) + 40,000\*(1.045^-8) + 20,000\*(1.045^-9) = 788,565.20

The full commission should be capitalized, so the time 0 DAC is initial premium \* policy count \* commission % = 10,000 \* 100 \* 5% = 50,000

Using the policies inforce as the amortization basis, DAC(t) = DAC(t-1) – prior period inforce \* k factor, where the k factor = DAC (t-1) / sum of projected inforce as of time (t-1).

Time 0 DAC = 50,000

Time 0 Inforce = 100

Time 0 sum of projected inforce = 100 + 90 + 80 + 70 + 60 + 50 + 40 + 30 + 20 + 10 - 550

Time 1 DAC = 50,000 – 100 \* (50,000/550) = 40,909.09

The DPL calculation can be calculated using either the retrospective or prospective method.

Retrospective method: DPL(t) = DPL(t-1) \* (1 + i) – DPL amortization percentage \* annuity benefit (t), where i is the locked-in discount rate

Prospective method: DPL(t) = LFPB(t) \* DPL amortization percentage

Under both methods the DPL amortization percentage = initial DPL / time 0 LFPB, where the initial DPL = max(0, initial policy count \* initial premium – time 0 LFPB)

To calculate the time 0 LFPB use the same method as was used for the time 1 LFPB but with the additional year of benefits.

200,000 \* (1.045^-1) + 200,000 \* (1.045^-2) +160,000\*(1.045^-3) + 140,000\*(1.045^-4) + 120,000\*(1.045^-5) + 100,000\*(1.045^-6) + 80,000\*(1.045^-7) + 60,000\*(1.045^-8) + 40,000\*(1.045^-9) + 20,000\*(1.045^-10) = 945,995.41

Initial DPL = max(0, 100 \* 10,000 – 945,995.41) = 54,004.59

k = 54,004.59 / 945,995.41 = 5.71%

Retrospective method: DPL(1) = 54,004.59 \* (1+.045) – 5.71% \* 200,000 = 45,017.28

Prospective method: DPL(1) = 788,565.20 \* 5.71% = 45,017.28

### Examiner Report

This question tested the candidates' understanding of profit emergence under GAAP accounting for payout annuities. Most candidates demonstrated an understanding of the principles behind benefit reserves, DAC, and deferred profits in a general sense. However, the written answer portion in part (c) showed less understanding of how these principles apply to specific aspects of payout annuities.

Calculations in part (a) were generally done well, though minor errors in survivorship and discount rate calculations were common, as well as errors in calculating amortization. Candidates often had challenges updating for experience in part (b).

Candidates generally did well on parts (i) and (ii). In part (i), most candidates correctly calculated the benefits during the 2-year certain period, but many candidates calculated year 3+ annuity benefits using end of year survivorship instead of beginning of year survivorship, as outlined in the product description.

Most candidates correctly deferred the full commissions at time 0 for part (ii). Common mistakes with the k factor included summing future annuity benefits instead of survivors, applying discounting to future survivors, and using the amortization base at time (t) instead of time (t-1) when calculating the k factor. Many candidates also mistakenly applied the k factor to survivors at time t instead of time (t-1). Candidates received at least partial credit for the calculation when they demonstrated the understanding of subsequent components, even if the amortization base calculation included a minor error.

Many candidates struggled with the DPL calculation in part (iii). A common error in calculating the initial DPL was to subtract commissions from the paid premium amount. The most common error was to amortize the DPL using methods appropriate for life or health insurance instead of annuities, including using the future in-force as the amortization basis instead of projected benefits. The next most common error was not including interest accretion under the retrospective method. Candidates received full credit using either the prospective or retrospective methods.

## Part b (2 points)

Based on actual experience, a revised in-force projection, and market conditions, you are given:

- The current discount rate is 6%.

| Policy year | Survivors (beginning of year, based on actual and assumed mortality) |
|---|---|
| 0 | 100 |
| 1 | 95 |
| 2 | 85 |
| 3 | 75 |
| 4 | 65 |
| 5 | 55 |
| 6 | 45 |
| 7 | 35 |
| 8 | 25 |
| 9 | 15 |
| 10 | 0 |

(i) Calculate the DPL balance at the end of year 3.

(ii) Calculate the Accumulated Other Comprehensive Income (AOCI) at the end of year 3.

### Explanation

(i)

The DPL calculation should be done in the same manner as in part A, with the only difference between the updated survivorship experience and projections. Both the initial DPL and the DPL amortization percentage must be recalculated based on the time 0 LFPB using the updated assumptions and the locked-in discount rate.

Time 0 LFPB = 200,000 \* (1.045^-1) + 200,000 \* (1.045^-2) +170,000\*(1.045^-3) + 150,000\*(1.045^-4) + 130,000\*(1.045^-5) + 110,000\*(1.045^-6) + 90,000\*(1.045^-7) + 70,000\*(1.045^-8) + 50,000\*(1.045^-9) + 30,000\*(1.045^-10) = 1,006,396.91

Initial DPL = max(0, 100 \* 10,000 – 1,006,396.91) = 0

k = 0 / 1,006,396.91 = 0%

Retrospective method:

DPL(1) = 0 \* (1+.045) – 0% \* 200,000 = 0

DPL(2) = 0 \* (1+.045) – 0% \* 200,000 = 0

DPL(3) = 0 \* (1+.045) – 0% \* 170,000 = 0

Prospective method: DPL(3) = Time 3 reserve \* 0% = 0

(ii)

AOCI = LFPB using discount rate (4.5%) at inception - LFPB using revised discount rate (6.0%). AOCI is meant to capture changes in discount rates only, so both so the LFPB must be calculated with current inforce projections.

LFPB using discount rate (4.5%) at inception = 150,000\*(1.045^-1) + 130,000\*(1.045^-2) + 110,000\*(1.045^-3) + 90,000\*(1.045^-4) + 70,000\*(1.045^-5) + 50,000\*(1.045^-6) + 30,000\*(1.045^-7) = 551,059.92

LFPB using revised discount rate (6.0%) = 150,000\*(1.06^-1) + 130,000\*(1.06^-2) + 110,000\*(1.06^-3) + 90,000\*(1.06^-4) + 70,000\*(1.06^-5) + 50,000\*(1.06^-6) + 30,000\*(1.06^-7) = 528,363.33

551,059.92 - 528,363.33 = 22,697.59

### Examiner Report

Many candidates had challenges with part (i). This question tested the candidates' understanding of the DPL, where candidates were expected to indicate that there was no profit in year 0 based on the updated assumptions and therefore no DPL to amortize. Many candidates used the current discount rate instead of the locked-in rate to recalculate the initial LFPB, which resulted in a positive DPL. Several candidates successfully calculated the correct revised LFPB at time 0, but they did not recalculate the initial profit, so they used the original DPL/the revised LFPB as the DPL amortization percentage. Partial credit was received if candidates used a min() function in excel, even if other calculations were flawed, as this demonstrated awareness of the DPL floor. Candidates also received partial credit if the initial LFPB was calculated correctly, even if subsequent steps were performed incorrectly.

Most candidates struggled with the AOCI calculation in part (ii). A common mistake was to use values other than the LFPB to calculate the AOCI, including the DPL or DAC. Maximum credit was received by demonstrating that the AOCI is the difference in LFPB from using the current discount rate vs. the locked in rate. Many candidates mistakenly compared LFPB values that used different mortality expectations.

## Part c (2 points)

Critique the following statement with regards to a payout annuity contract under the LDTI standards:

A. The reason that DPL needs to be calculated for this block of payout annuities due to their classification as investment contracts.

B. When a payout annuity liability is established upon the derecognition of a market risk benefit for a guaranteed minimum withdrawal benefit, the DPL should be calculated based on the amount of accumulated attributed fees collected that exceeds the liability for future policy benefits.

### Explanation

Statement A is false. This payout annuity contract has significant mortality risk because only the first two years are term-certain and would therefore be classified as an insurance contract. The DPL is needed because the premium is received over a limited period that is shorter than the coverage period. The DPL ensures that profit is reflected over the full coverage period.

Statement B is also false. Accumulated attributed fees are not used in the DPL calculation. The initial DPL is the excess of the fair value of the derecognized market risk benefit over the initial LFPB.

### Examiner Report

Most candidates demonstrated less understanding of statement B. Maximum credit was earned by candidates who demonstrated an understanding that the DPL is based on the difference between the derecognized MRB amount and the LFPB, not based on the amount of attributed fees. Partial credit was earned by candidates who correctly stated that attributed fees are not part of the DPL calculation.

For statement A, candidates generally identified the payout annuity contract as an insurance contract rather than an investment contract. Fewer candidates were successful in articulating the reason why the DPL is needed for limited pay contracts. In addition to identifying the contract as an insurance contract, candidates who earned the most credit explained the role of DPL in smoothing profit emergence.
