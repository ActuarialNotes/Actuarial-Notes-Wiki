---
id: "cia-f2ila-2024f-q6"
exam: "Exam F2ILA"
topic: "Guaranteed Minimum Maturity Benefit"
learning_objective: "Relationship between the product features, risks, assumptions, and modelling"
difficulty: hard
type: multi-part
no_solution: true
year: 2024
session: Fall
wiki_link:
  - Concepts/Guaranteed+Minimum+Maturity+Benefit
  - Concepts/Stochastic+Model
  - Concepts/Equity-Linked+Insurance
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-26
  last_checked_by: agent:validate-v1
  content_hash: sha256:666266399bc398732dd0110672b22f655b804dd81264ce9efee7ab5ea788e153
  sources:
    - "CIA FCIA Exam 2-ILA, November 2024, exam paper, Question 6, p.16-17, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617032&fid=617033, sha256 58651797607049a9d999192f55607e207393d83d11412a12044c3a67d582d3ba"
    - "CIA FCIA Exam 2-ILA, November 2024, Excel files, answer sheet 6a, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628787&fid=628788, sha256 d5d3edc4c9ff2852990a718fe274fa78ecd007d4ce774be893edc581f7fa052f"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/cia-f2ila-2024f-q6.md
---

You are the manager of the annuities pricing department at Lambda Life (Lambda). Lambda is introducing a new Guaranteed Minimum Maturity Benefit (GMMB) rider on its variable annuity product. This GMMB rider offers the greater of the account value or the return of 100% of premium on maturity of the policyholder at the end of five (5) years.

To support this implementation, you are developing a generalized auto-regressive conditional heteroskedastic (GARCH) model to forecast the monthly values of a fund index for five years; these values will be used to calculate the benefit payments of the new GMMB rider.

Your associate has calibrated the market data into the model and developed the following parameters for the GARCH model: $\alpha _{0}$ = 0.01%, $\alpha _{1}$ = 11%, β = 88%. In addition, the long-term monthly mean is 0.5%. The index value closed at \$500 yesterday.

GARCH model

$Y_{t}$ = μ + $\sigma _{t} \varepsilon _{t}$

$\sigma _{t}^{2}$ = $\alpha _{0}$ + $\alpha _{1}$($Y_{t-1}$ – μ$)^{2}$ + $\beta \sigma _{t-1}^{2}$

You have generated 100 sets of random numbers (RNs). This table shows the first set of random numbers.

| Month | RN | Month | RN | Month | RN | Month | RN | Month | RN | Month | RN |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | -0.60053361 | 11 | -0.29450539 | 21 | 0.27397184 | 31 | -0.26075177 | 41 | 2.38575251 | 51 | 0.04666317 |
| 2 | -1.19275643 | 12 | 1.12234602 | 22 | -2.15154859 | 32 | 0.10309309 | 42 | 1.49417516 | 52 | 0.43385907 |
| 3 | -0.54382525 | 13 | -0.20736522 | 23 | -0.26737704 | 33 | -0.41845077 | 43 | -0.55491815 | 53 | 1.69443367 |
| 4 | -0.33170831 | 14 | -0.65570338 | 24 | -0.54480091 | 34 | 1.03401728 | 44 | -1.57439970 | 54 | -1.05287796 |
| 5 | -1.02796205 | 15 | 0.48970034 | 25 | -0.71371671 | 35 | -0.55466935 | 45 | 0.48935608 | 55 | 0.59296075 |
| 6 | 0.93159050 | 16 | 2.10867274 | 26 | 0.71089425 | 36 | -1.24598929 | 46 | -1.87149162 | 56 | -0.01270266 |
| 7 | 0.06597209 | 17 | -0.63918055 | 27 | 0.66203909 | 37 | -0.42098611 | 47 | -1.54520145 | 57 | -0.07092491 |
| 8 | -0.10833125 | 18 | 0.64709182 | 28 | -1.16223662 | 38 | -0.41012614 | 48 | 1.17578415 | 58 | -0.90587699 |
| 9 | 0.40435281 | 19 | 2.74707377 | 29 | 0.89131635 | 39 | -0.47469754 | 49 | -0.05552942 | 59 | -1.80345487 |
| 10 | -0.40247253 | 20 | -0.54332016 | 30 | -0.84701254 | 40 | 1.07640726 | 50 | 0.82062571 | 60 | -1.09057655 |

Note: This table is also available in the attached Excel file.

## Part a (3 points)

Use this set of random numbers to generate the monthly values of the fund index based on the GARCH model. Please use the attached Excel file to provide your response.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part b (1 point)

You have used the GARCH model to simulate the values of the fund index and have calculated the present value of the GMMB liability. You also created a lognormal (LN) model and a regime-switching lognormal (RSLN-2) model, repeated the same exercise, and obtained the following results:

| PV(liability) | LN model | GARCH model | RSLN-2 model |
|---|---|---|---|
| Mean | 10,712,932 | 12,429,024 | 10,824,102 |
| Range | [2,715,962, 32,725,851] | [1,914,271, 38,201,421] | [3,526,248, 27,923,091] |

Explain one key advantage of the RSLN-2 as compared to the LN and GARCH models. Please use the Brightspace textbox to provide your response.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part c (2 points)

Analyze the results in the table above, which compares the various models. Use the Brightspace textbox to provide your response.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part d (1 point)

Suggest one enhancement on the GARCH model in this case. Justify your answer. Use the Brightspace textbox to provide your response.

### Explanation

No answer yet. The CIA published this paper without solutions.
