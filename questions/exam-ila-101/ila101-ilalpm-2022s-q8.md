---
id: "ila101-ilalpm-2022s-q8"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Embedded Option"
learning_objective: "Introduction to Assets and Risk Management"
difficulty: hard
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Embedded+Option
  - Concepts/Annuity+Contract
  - Concepts/Guaranteed+Minimum+Withdrawal+Benefit
  - Concepts/Interest+Rate+Risk
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:bb1865853f6b86b2fe3c895a6365a4f57605137242c95b960a76500d49a57e1b
  sources:
    - "ILA101 Questions, Spring 2022 LPM Question 8, p.77-80, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Spring 2022 LPM Question 8, p.144-148, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
    - "https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-excel.xlsx, tab S22 8(a) Sol, sha256:96c2a613217a6f01451009891dbc616898ad5c3ea08ae869b35625dfcc36833c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2022s-q8.md
---

MSQ Insurance Company sells only annuity products. It offers a Variable Annuity with a Guaranteed Living Withdrawal Benefit (VA with a GLWB). The withdrawal benefit base in year t ($\mathrm{WBB}_{t}$) is a lookback ratchet design equal to the greater of the account value in year t ($\mathrm{AV}_{t}$) and the prior year withdrawal benefit base ($\mathrm{WBB}_{t-1}$). The initial benefit base is equal to the premium. Withdrawals are only allowed at the end of each policy year. The table below has additional product information for a sample policy.

| Initial Premium | 100,000 |
|---|---|
| Administration Charge ($\phi ^{\mathrm{adm}}$) – charged continuously | 0.5% |
| Guarantee Charge ($\phi ^{\mathrm{guar}}$) – charged continuously | 1.2% |
| Annual Withdrawal Percentage ($x_{\mathrm{WL}}$) | 5.0% |

*Part (d) is no longer on this exam and left out.*

## Part a (2 points)

Calculate the permitted withdrawal benefit in each year for a policyholder, assuming the benefit is elected in year 1 for each of the following two scenarios' market returns on the variable subaccount.

| Year | Scenario 1 | Scenario 2 |
|---|---|---|
| 1 | 0% | 6% |
| 2 | -3% | 9% |
| 3 | 6% | -5% |
| 4 | 9% | 0% |
| 5 | -5% | -3% |

### Explanation

From the SOA's solutions workbook, tab *S22 Question 8(a) Sol*:

| Initial Premium | \$100,000 |
|---|---|
| Administration Charge (φadm) | 0.50% |
| Guarantee Charge (φguar) | 1.20% |
| Annual Withdrawal Percentage (xwl) | 5.00% |

| Year | Scenario 1 | Scenario 2 |
|---|---|---|
| 1 | 0.00% | 6.00% |
| 2 | -3.00% | 9.00% |
| 3 | 6.00% | -5.00% |
| 4 | 9.00% | 0.00% |
| 5 | -5.00% | -3.00% |

| AV(t)- = AV(t-1) * S(t+1)/S(t) * exp(-φadm - φguar) |  |  |  |  |
|---|---|---|---|---|
| AV(t)+ = AV(t)- - W(t) |  |  |  |  |
| WBB(t) = max(WBB(t-1), AV(t)), WBB(0) = Prem |  |  |  |  |
| W(t) = x(wl) x WBB(t) |  |  |  |  |
|  | SCENARIO 1 |  |  |  |
| Year | AV- | WBB | W | AV+ |
| 1 | \$98,314.37 | \$100,000.00 | \$5,000.00 | \$93,314.37 |
| 2 | \$88,989.19 | \$100,000.00 | \$5,000.00 | \$83,989.19 |
| 3 | \$87,527.85 | \$100,000.00 | \$5,000.00 | \$82,527.85 |
| 4 | \$88,439.04 | \$100,000.00 | \$5,000.00 | \$83,439.04 |
| 5 | \$77,930.93 | \$100,000.00 | \$5,000.00 | \$72,930.93 |

|  | SCENARIO 2 |  |  |  |
|---|---|---|---|---|
| Year | AV- | WBB | W | AV+ |
| 1 | \$104,213.23 | \$104,213.23 | \$5,210.66 | \$99,002.57 |
| 2 | \$106,093.79 | \$106,093.79 | \$5,304.69 | \$100,789.10 |
| 3 | \$94,135.66 | \$106,093.79 | \$5,304.69 | \$88,830.97 |
| 4 | \$87,333.61 | \$106,093.79 | \$5,304.69 | \$82,028.92 |
| 5 | \$78,226.82 | \$106,093.79 | \$5,304.69 | \$72,922.13 |

### Examiner Report

Candidates who did well on this question had a solid understanding of the various benefit designs and basic mathematical workings of the product and had a solid intuition with respect to the risk exposure of particular product features.

On the whole candidates did fairly well on this part of the question. However, candidates struggled to receive full credit on this part because they failed to correctly reflect the impact of regular withdrawals (the question mentioned to assume the benefit was elected in year 1). Partial credit was also given for the correct construction of the benefit base value and guaranteed withdrawal amount.

## Part b (4 points)

Evaluate how each of the following product changes would impact the volatility of the product cash flows and hedging of the product. Assume the same initial annual withdrawal percentage.

(i) Removal of the ratchet feature.

(ii) The addition of a remaining withdrawal benefit base ratchet.

### Explanation

(i) Removal of the ratchet reduces the GLWB upside potential and would extend the period before the AV is exhausted. Additionally, without the ratchet there would no longer be any volatility around the withdrawal benefits -- providing a known deterministic cash flow. Removal of the ratchet increases the delta because the guarantee is not adjusted when fund prices rise.

(ii) The Remaining WBB Ratchet has a higher likelihood of increasing the GLWB amount since the market only has to out perform fees instead of fees and the GLWB. Due to the increase in the GLWB amount, all else equal, this design would exhaust the AV more quickly. The higher ratchet increases the vega since the ratchet will gain in more value as volatility is increased. Increased delta or vega increases the cost of the hedges which reduces profitability.

### Examiner Report

Candidates performed poorly on part b). While most candidates were able to correctly identify the different benefit structures and describe the implications for cash flow volatility, many struggled to completely capture the hedging considerations across each benefit. Partial credit was awarded where candidates were able to identify the impact but failed to fully evaluate the impact, as well as credit for responses that only considered product cash flow volatility or only considered hedging.

## Part c (2 points)

Compare how a rising interest rate environment would impact this VA with a GLWB versus a fixed deferred annuity without a GLWB.

### Explanation

The main risk in a rising interest rate environment for fixed annuities is disintermediation risk. This is the risk that assets are sold at a loss in order to fund the cash flow needs created by excess lapses. As interest rates rise, new money rates will also rise and customers are likely to leave older policies for those higher rates. Surrender charges and MVAs provide some dampening effects to this. In contrast, for the VA with GLWBs the guarantees would be worth less as interest rates rise and therefore would be cheaper to provide/hedge for. Contracts are also less likely to be in-the-money as interest rates rise.

### Examiner Report

Candidates performed consistently well on this part of the question, however they tended to have weaker responses when considering the impacts of the rising rate environment on the VA – tending to account for the underlying investment accounts or the guarantee option value but did not consistently account for both.
