---
id: "cia-f2ila-2024f-q5"
exam: "Exam F2ILA"
topic: "Guaranteed Minimum Accumulation Benefit"
learning_objective: "Relationship between the product features, risks, assumptions, and modelling"
difficulty: hard
type: multi-part
no_solution: true
year: 2024
session: Fall
wiki_link:
  - Concepts/Guaranteed+Minimum+Accumulation+Benefit
  - Concepts/Guaranteed+Minimum+Death+Benefit
  - Concepts/Stochastic+Model
  - Concepts/Embedded+Option
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-26
  last_checked_by: agent:validate-v1
  content_hash: sha256:9b1849ecfd53921c4117da0a87f8adbad5a85851ca9d443fbc50a93a8a671fc5
  sources:
    - "CIA FCIA Exam 2-ILA, November 2024, exam paper, Question 5, p.14-15, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617032&fid=617033, sha256 58651797607049a9d999192f55607e207393d83d11412a12044c3a67d582d3ba"
    - "CIA FCIA Exam 2-ILA, November 2024, Excel files, answer sheet 5a, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628787&fid=628788, sha256 d5d3edc4c9ff2852990a718fe274fa78ecd007d4ce774be893edc581f7fa052f"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/cia-f2ila-2024f-q5.md
---

Kappa Life (Kappa) offers a guaranteed minimum accumulation benefit (GMAB) and a guaranteed minimum death benefit (GMDB) on its variable annuity (VA) products. As a manager in the pricing area, you've been asked to build a stochastic model for estimating the guaranteed minimum accumulation benefit (GMAB) and the guaranteed minimum death benefit (GMDB) and liability for the variable annuity product.

The GMAB rider offers the greater of the account value or the return of 100% of premium accumulated at 3% per annum on maturity of the policyholder. The GMDB rider offers the greater of the account value or the return of 100% of premium accumulated at 3% per annum upon the death of the policyholder.

You are given the following information:

- The single initial premium is \$1 million.
- Policyholders can invest their premium in the equity index at inception.
- Management charge and margin offset are 3% and 0.5% respectively and charged at the beginning of each period.
- Benefits are paid at the end of each year.
- The contract matures at the end of year 10.
- The risk-free rate is continuously compounded at 4%.

Your associate assists you to build the stochastic process of the equity index. To generate the stochastic process, your associate uses an Excel spreadsheet to generate a series of random numbers and then apply them into this formula: $\mathrm{dS}_{t}$ = $\mu S_{t}$dt + $\sigma S_{t} \mathrm{dz}_{t}$ , where $S_{t}$ = the price of equity index at time t , μ is the mean return, σ is the volatility, and $z_{t}$ follows the Brownian motion. You expect that the stochastic process of the equity index should reflect the time-varying volatilities observed in the market.

Your associate assumed a flat decrement of 3.67% and developed the draft of the stochastic model of equity index, which generated the following projection to estimate the GMAB + GMDB liability, which can also be found in the provided Excel file.

| Year | Equity index | Account value | Survival | Margin offset income | Guarantee | GMDB + GMAB outgo | Liability cost | Discount factor |
|---|---|---|---|---|---|---|---|---|
| 0 | 1,000 | 1,000,000 | 1.0000 | | 1,000,000 | | 0 | 1.0000 |
| 1 | 973 | 943,810 | 0.9633 | 5,000 | 1,030,000 | | -5,000 | 0.9608 |
| 2 | 1,301 | 1,224,111 | 0.9279 | 4,546 | 1,060,900 | | -4,546 | 0.9231 |
| 3 | 1,071 | 977,473 | 0.8939 | 5,680 | 1,092,727 | | -5,680 | 0.8869 |
| 4 | 889 | 787,025 | 0.8611 | 4,369 | 1,125,509 | | -4,369 | 0.8521 |
| 5 | 744 | 638,898 | 0.8295 | 3,388 | 1,159,274 | | -3,388 | 0.8187 |
| 6 | 903 | 752,174 | 0.7990 | 2,650 | 1,194,052 | | -2,650 | 0.7866 |
| 7 | 980 | 791,823 | 0.7697 | 3,005 | 1,229,874 | | -3,005 | 0.7558 |
| 8 | 983 | 770,420 | 0.7415 | 3,047 | 1,266,770 | | -3,047 | 0.7261 |
| 9 | 1,139 | 865,903 | 0.7143 | 2,856 | 1,304,773 | | -2,856 | 0.6977 |
| 10 | 924 | 681,380 | 0.6880 | 3,092 | 1,343,916 | 455,854 | 452,761 | 0.6703 |
| | | | | | | | PV liability | 274,399 |

## Part a (4 points)

Using both the Brightspace textbox and the provided Excel file, critique your associate's model. Suggest any changes. Justify your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part b (2 points)

Your manager proposes to add a voluntary reset feature to the current GMAB and GMDB liability. Explain why the voluntary reset will constrain the risk management of the contracts. Please use the Brightspace textbox to provide your response.

### Explanation

No answer yet. The CIA published this paper without solutions.
