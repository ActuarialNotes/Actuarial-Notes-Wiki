---
id: "ila201u-ilalfmu-2022s-q9"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Valuation"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Valuation
  - Concepts/GAAP
  - Concepts/Statutory+Accounting+Principles
  - Concepts/Tax+Reserve
  - Concepts/Equity-Linked+Insurance
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:124865defbaf6afe59798a0565c8b6dbf139122da2a8bc79a18447a0da6ef85b
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 112-113, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 166-170, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2022s-q9.md
---

DJS Life insurance company sells variable deferred annuities with a Guaranteed Minimum Income Benefit (GMIB) rider which has a waiting period of 10 years. Some policyholders have exercised their options and annuitized their contracts.

You are given the following information for a policyholder at the time of annuitization:

- Year of annuitization: 2016
- Age at annuitization: 65
- Fund available for annuitization: 200,000
- Benefit payment: 1,000 per month
- Acquisition expense: 0
- Maintenance expense: 50 per year
- Best-estimate mortality: A2000
- Prescribed mortality: 1994 GAR
- Statutory interest rate: 3.0%
- Current portfolio yield: 6.0%

Annual annuity factors table:

| Age | GAAP factors @ 3% | @ 6% | Statutory factors @ 3% | @ 6% |
|---|---|---|---|---|
| 65 | 15.00 | 14.76 | 16.45 | 16.15 |
| 66 | 14.20 | 13.96 | 15.65 | 15.35 |
| 67 | 13.50 | 13.26 | 14.95 | 14.65 |
| 68 | 12.80 | 12.56 | 14.25 | 13.95 |
| 69 | 12.10 | 11.86 | 13.55 | 13.25 |
| 70 | 11.40 | 11.16 | 12.85 | 12.55 |

## Part a (2 points)

Describe the considerations in setting the following policyholder behavior assumptions for valuing guaranteed minimum income benefits:

(i) Annuitization rates

(ii) Lapse rates

### Explanation

(i) Annuitization rates (Annuitization = GMIB Utilization)

Any four for maximum credit:

1. Policy vs Market performance – If AV recovery unlikely, higher annuitization

2. Volatility – When market volatility high, seek safety of a guaranteed payout

3. Mortality – Poor health/low mortality, lower annuitization

4. Age – Before attained ages with tax effects, lower annuitization

5. Other income sources – When wealthier, lower annuitization

6. Commissions – If commission is paid, higher annuitization

7. Taxes – Benefit amounts > exclusion level are taxed, lower annuitization

(ii) Lapse rates (Lapse includes both full surrender and 1035 exchange)

Any four for maximum credit:

1. Performance/In-the-moneyness (ITM) – If GMIB ITM, lower lapse

2. Surrender charges – Low during surrender charge schedule, shock at end

3. Competitors - Availability & price of contract options/guarantees

4. Contract - Richness of guarantees in existing contract

5. Age - Withdrawal before a certain age of 59.5, Low lapse

6. Distribution channel - Recommendations may be commission-driven

7. Tax - NQ: Tax excess of benefit over net premium, Q: Tax entire benefit

8. Q vs NQ - More restrictions on qualified plans

### Examiner Report

This question tested the candidates' knowledge of variable annuity assumption setting and calculation of various reserve values. Candidates who perform well understood the GMIB and how it works as an optional benefit in a deferred variable annuity that becomes a fixed payout annuity after GMIB exercise. Details are provided in the specific commentary for each part.

Candidates generally received partial credit for this part of the question. The intent was to describe considerations in assumption setting for variable deferred annuities with GMIBs attached, where some may have been exercised. A GMIB exercise is a form of life contingent annuitization; no lapse thereafter (no cash value to surrender after a GMIB exercise). Considerations will relate only to prior to GMIB exercise where both annuitization and lapse might be potential decrements. Prior to GMIB exercise, there are three concurrent values: Continue current deferred contract (account value); Move to a different deferred contract (lapse for cash value); and GMIB exercise in current contract (annuitization, implicitly assuming GMIB exercise benefits exceed regular annuitization benefits in current or competing contract). Some candidates incorrectly answered from a generic GMxB perspective, focused nearly exclusively on the waiting period, or answered lapse is possible after GMIB exercise/annuitization.

Some candidates answered the questions from the assumption review and unlocking perspective and focused on the experience and credibility, instead of the initial assumption setting.

## Part b (5 points)

Calculate the following reserves for the policy when the policyholder attains age 69.

(i) US GAAP reserves

(ii) US statutory reserves

(iii) Tax reserves

### Explanation

(i) GAAP Reserve

| Pol Yr | Age | Premium (BOY) | Benefit (EOY) | Expense (EOY) | Factor @6% | Benefit Reserve | Expense Reserve | DPL | GAAP Reserve |
|---|---|---|---|---|---|---|---|---|---|
| 0 | 65 | 200,000 | 0 | 0 | 14.76 | 177,120 | 739 | 22,142 | 200,000 |
| 1 | 66 | | 12,000 | 50 | 13.96 | 167,520 | 698 | 20,942 | 189,160 |
| 2 | 67 | | 12,000 | 50 | 13.26 | 159,120 | 663 | 19,892 | 179,675 |
| 3 | 68 | | 12,000 | 50 | 12.56 | 150,720 | 628 | 18,842 | 170,190 |
| 4 | 69 | | 12,000 | 50 | 11.86 | 142,320 | 593 | 17,792 | 160,705 |

Benefit Reserve (n) = 12,000 \* Factor (n)

Expense Reserve (n) = 50 \* Factor (n)

DPL (0) = 22,142 = Premium – Benefit Reserve (0) – Expense Reserve (0)

K-Factor = 12.50% = 22,142 / 177,120 = DPL (0) / Benefit Reserve (0)

DPL (n) where n>0 = K-Factor \* Benefit Reserve (n)

GAAP Reserve (n) = Benefit Reserve (n) + Expense Reserve (n) + DPL (n)

GAAP Reserve (4) = 160,705 = 142,320 + 593 + 17,792

(ii) STAT & Tax Reserve

| Pol Yr | Age | Benefit (EOY) | Factor @3% | STAT Reserve | Tax Factor | Tax Reserve |
|---|---|---|---|---|---|---|
| 0 | 65 | 0 | 16.45 | 197,400 | .9281 | 183,207 |
| 1 | 66 | 12,000 | 15.65 | 187,800 | .9281 | 174,297 |
| 2 | 67 | 12,000 | 14.95 | 179,400 | .9281 | 166,501 |
| 3 | 68 | 12,000 | 14.25 | 171,000 | .9281 | 158,705 |
| 4 | 69 | 12,000 | 13.55 | 162,600 | .9281 | 150,909 |

STAT Reserve (n) = Benefits (n+1) \* Factor (n)

STAT Reserve (4) = 162,600 = 12,000 \* 13.55

(iii)

Tax Reserve (n) = Tax Factor \* STAT Reserve (n)

Tax Reserve (4) = 150,909 = .9281 \* 162,600

Note: Immediate annuity has no CV. By using tax factor Tax &lt; STAT.

Reasonableness checks: STAT => GAAP => TAX ✓

Reserves somewhat close to provided fund value ✓

### Examiner Report

Most candidates received partial credit for this part of the question. For GAAP reserve, some candidates correctly calculate a benefit reserve and an expense reserve using the 6% GAAP factors. Few candidates correctly calculate a DPL (Deferred Profit Liability) which ensures no gain or loss at issue. Some candidates incorrectly attempt to accumulate a fund value (there is no fund value or cash value after GMIB exercise/annuitization). For STAT reserve, many candidates correctly use only benefits and the 3% statutory factors. For Tax reserve, many candidates correctly use the 92.81% factor. Some candidates use only a 1,000 annual benefit instead of 12x1,000 or 1,000 a month.
