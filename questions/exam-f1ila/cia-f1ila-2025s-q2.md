---
id: "cia-f1ila-2025s-q2"
exam: "Exam F1ILA"
topic: "Guaranteed Minimum Death Benefit"
learning_objective: "Principles of valuation – advanced topics"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Guaranteed+Minimum+Death+Benefit
  - Concepts/Stochastic+Reserving
  - Concepts/Reserve
  - Concepts/Hedging
points: 8
verification:
  status: in_review
  confidence: null
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk2-f1ila
  content_hash: sha256:c932668f142437fca96de1fbe1a60a500ee719b233835ee39d73bee342d77673
  sources:
    - "CIA, FCIA Exam 1 – Individual Life and Annuities, June 2025 paper and participants' solutions, Q2, sha256:1331621db94a21ad63e3cc2c111f2d714397df42f6b092946669757980b99ef7 — https://www.cia-ica.ca/publications/226013e/"
    - "CIA, FCIA Exam 1 – Individual Life and Annuities syllabus, learning objectives, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064"
  open_findings: 2
  open_critical: 0
  log: .verify/questions/exam-f1ila/cia-f1ila-2025s-q2.md
---

BCD Life offers various life and annuity products in Canada. Your modelling team is currently working on the model for a new variable annuity product with a guaranteed minimum death benefit (GMDB) rider. This GMDB rider offers the greater of the account value or the return of 100% of premium on death of the policyholder. Your manager has given you the following data:

- The single initial premium is 50 million.
- The stock index starts at 300.
- Policyholders can invest their premium in the equity index at inception.
- The return of the equity index is assumed to follow the lognormal distribution.
- The death rate and the lapse rate are constant at 4% and 0.5% respectively every year.
- Deaths and lapses occur at the end of each period.
- Management charge and margin offset are 2% and 0.5% respectively and charged at the beginning of each period.
- Benefits are paid at the end of each year.
- The contract matures at the end of year 10.
- The risk-free rate is continuously compounded at 3%.
- Once this model is established, it will be simulated to estimate the capital requirement for this product.

Suppose you have generated the following projection of the underlying stock index:

| Year | Equity index |
|---|---|
| 0 | 300 |
| 1 | 386 |
| 2 | 516 |
| 3 | 249 |
| 4 | 312 |
| 5 | 473 |
| 6 | 569 |
| 7 | 544 |
| 8 | 526 |
| 9 | 438 |
| 10 | 541 |

## Part a (3 points)

Calculate the present value of the GMDB liability. Please use the "F1ILA Q2a" tab in the Excel worksheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

| Initial fund = | 50000000 | margin offset | 0% |
|---|---|---|---|
| S0 | 300 | other expense | 2% |
|  |  | G | 50000000 |
| Death | 4% |  |  |
| Lapse | 0.50% |  |  |
| End of the period |  |  |  |
| Management charge at the beginning of the period |  |  |  |

| T | tpx | t^1\|qx | Ft | St | Mt | Death guarantee | CFt |
|---|---|---|---|---|---|---|---|
| 0 | 1 |  | 50000000 | 1 | 250000 |  | -250000 |
| 1 | 0.9552 | 0.04 | 63046666.67 | 1.286666667 | 315233.3333 | 0 | -301110.88 |
| 2 | 0.91240704 | 0.038208 | 82594400 | 1.72 | 412972 | 0 | -376798.5601 |
| 3 | 0.8715312046 | 0.0364962816 | 39059468 | 0.83 | 195297.34 | 10940532 | 229081.0107 |
| 4 | 0.8324866066 | 0.03486124818 | 47963144.32 | 1.04 | 239815.7216 | 2036855.68 | -128636.0449 |
| 5 | 0.7951912067 | 0.03329946427 | 71259089.48 | 1.576666667 | 356295.4474 | 0 | -283323.0068 |
| 6 | 0.7595666406 | 0.03180764827 | 84007385.79 | 1.896666667 | 420036.9289 | 0 | -319046.039 |
| 7 | 0.7255380551 | 0.03038266562 | 78710048.35 | 1.813333333 | 393550.2417 | 0 | -285535.677 |
| 8 | 0.6930339502 | 0.0290215222 | 74583558.31 | 1.753333333 | 372917.7916 | 0 | -258444.6902 |
| 9 | 0.6619860293 | 0.02772135801 | 60863586.64 | 1.46 | 304317.9332 | 0 | -201454.2202 |
| 10 | 0.6323290552 | 0.02647944117 | 73672731.42 | 1.803333333 |  | 0 | 0 |

Present value of the liability for the guarantee is the discounted value of the CFs

-19043.3542

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The present value of -19,043.35 doesn't follow from the cash flows in the table, which add to about -2.18 million before discounting.
> - The formula in the participant's worksheet multiplies by 1.03% where it needed 1.03. Discounted at 3% compounded continuously, as the question says, the cash flows have a present value of about -1.90 million.

> [!quote]- Original answer (French)
>
> | Fonds de départ = | 50000000 | margin offset | 0% |
> |---|---|---|---|
> | S0 | 300 | autre dépense | 2% |
> |  |  | G | 50000000 |
> | Décès | 4% |  |  |
> | Lapse | 0.50% |  |  |
> | Fin de la période |  |  |  |
> | Frais de gestion en début de période |  |  |  |
>
> | T | tpx | t^1\|qx | Ft | St | Mt | Garantie au décès | CFt |
> |---|---|---|---|---|---|---|---|
> | 0 | 1 |  | 50000000 | 1 | 250000 |  | -250000 |
> | 1 | 0.9552 | 0.04 | 63046666.67 | 1.286666667 | 315233.3333 | 0 | -301110.88 |
> | 2 | 0.91240704 | 0.038208 | 82594400 | 1.72 | 412972 | 0 | -376798.5601 |
> | 3 | 0.8715312046 | 0.0364962816 | 39059468 | 0.83 | 195297.34 | 10940532 | 229081.0107 |
> | 4 | 0.8324866066 | 0.03486124818 | 47963144.32 | 1.04 | 239815.7216 | 2036855.68 | -128636.0449 |
> | 5 | 0.7951912067 | 0.03329946427 | 71259089.48 | 1.576666667 | 356295.4474 | 0 | -283323.0068 |
> | 6 | 0.7595666406 | 0.03180764827 | 84007385.79 | 1.896666667 | 420036.9289 | 0 | -319046.039 |
> | 7 | 0.7255380551 | 0.03038266562 | 78710048.35 | 1.813333333 | 393550.2417 | 0 | -285535.677 |
> | 8 | 0.6930339502 | 0.0290215222 | 74583558.31 | 1.753333333 | 372917.7916 | 0 | -258444.6902 |
> | 9 | 0.6619860293 | 0.02772135801 | 60863586.64 | 1.46 | 304317.9332 | 0 | -201454.2202 |
> | 10 | 0.6323290552 | 0.02647944117 | 73672731.42 | 1.803333333 |  | 0 | 0 |
>
> Valeur présente du passif au titre est la valeur actualisée des CFs
>
> -19043.3542

## Part b (1 point)

Your manager used the maximum likelihood estimation to estimate the parameters for the lognormal model to generate the return of the equity index. You review her calculations and suggest that the regime switching lognormal-2 (RSLN-2) model should be used instead.

Explain why RSLN-2 is better than the lognormal model in this case. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

RSLN is better at modeling stochastic volatility, volatility clustering, and big drops followed by slow recovery. Long term stock market returns have been proved to follow more RSLN than simple LN. Given that the model will be used to estimate capital requiremetns for this product, it is better to use RSLN for better market consistency.

## Part c (2 points)

Your manager would like to enhance the feature of the guarantee to attract more sales. She has three proposals:

Feature #1: The guarantee increases 2% annually.

Feature #2: The guarantee increases based on the annual return of the underlying equity index. If the annual return of the underlying equity index is negative, then the return is floored at zero.

Feature #3: The guarantee increases based on the maximum of (1) the annual return of the underlying equity index and (2) an annual accumulation rate at 2%. If the annual return of the underlying equity index is negative, then the return is floored at zero.

Recalculate the present value of the GMDB liability using the guarantee as described in Feature #3. Please use the "F1ILA Q2c" tab in the Excel worksheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*The CIA's answer is on a worksheet tab, "F1AIR Q2b", that the workbook it published doesn't have.*

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part. Its figures are computed from the question's own data, not typed.*

The present value of the liability is about **\$20.29 million**: expected payments of \$22,616,145 less margin offset of \$2,328,578.

**Step 1: the fund.** It is the same as in (a). The charge of 2% comes off at the start of each year, and the rest grows with the index:

> $$F_t = F_{t-1} \times (1 - 0.02) \times \frac{S_t}{S_{t-1}}$$

**Step 2: the guarantee.** It starts at the premium of \$50,000,000 and grows each year by the index return or 2%, whichever is larger:

> $$G_t = G_{t-1} \times \max\left(\frac{S_t}{S_{t-1}},\ 1 + 0.02\right)$$

The floor of zero never matters, because the guarantee already grows by at least 2%.

**Step 3: the expected payment.** Deaths and lapses happen at the end of the year, so the proportion still in force after $t-1$ years is $(0.9552)^{t-1}$, where $0.9552 = (1 - 0.04)(1 - 0.005)$. On death the insurer adds the amount by which the guarantee exceeds the fund.

| Year | Index return | Guarantee | Fund | Guarantee less fund | Probability of death in the year | Expected payment |
|---:|---:|---:|---:|---:|---:|---:|
| 1 | 28.67% | 64,333,333 | 63,046,667 | 1,286,667 | 0.040000 | 51,467 |
| 2 | 33.68% | 86,000,000 | 82,594,400 | 3,405,600 | 0.038208 | 130,121 |
| 3 | -51.74% | 87,720,000 | 39,059,468 | 48,660,532 | 0.036496 | 1,775,928 |
| 4 | 25.30% | 109,914,217 | 47,963,144 | 61,951,073 | 0.034861 | 2,159,692 |
| 5 | 51.60% | 166,632,771 | 71,259,089 | 95,373,682 | 0.033299 | 3,175,893 |
| 6 | 20.30% | 200,452,530 | 84,007,386 | 116,445,144 | 0.031808 | 3,703,846 |
| 7 | -4.39% | 204,461,581 | 78,710,048 | 125,751,532 | 0.030383 | 3,820,667 |
| 8 | -3.31% | 208,550,812 | 74,583,558 | 133,967,254 | 0.029022 | 3,887,934 |
| 9 | -16.73% | 212,721,829 | 60,863,587 | 151,858,242 | 0.027721 | 4,209,717 |
| 10 | 23.52% | 262,745,455 | 73,672,731 | 189,072,724 | 0.026479 | 5,006,540 |

**Step 4: the present value.** Discount each payment at 3% compounded continuously. The insurer also receives the margin offset, 0.5% of the fund at the start of each year for the policies in force. It is worth \$2,328,578, the same as in (a), so the liability is

\$22,616,145 - \$2,328,578 = **\$20,287,568**.

**Compared with (a).** With the guarantee fixed at the premium, the same method gives expected payments of \$427,900 and a net value of -\$1.90 million, so the margin offset more than pays for it. Feature #3 changes that. The guarantee gets the full index return in good years, and the fund gets it less the 2% charge. The guarantee also never falls. It is therefore above the fund in every year, and by year 10 it is \$262.7 million against a fund of \$73.7 million.

Assumptions: the guarantee is increased at the end of the year before that year's death benefits are paid, and nothing is paid on lapse or at maturity beyond the fund. This is one projection of the index. The value of the guarantee is the average over many.

## Part d (2 points)

Your manager would like to add Feature #3 into this variable annuity product but is concerned about the potential risks. Your associate suggests, "As long as we can charge a higher margin on this rider to offset the increased risks, we do not need to worry about the risks."

Critique your associate's suggestion. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

This is inaccurate as having the 3rd feature introduces a lot of risks without having proper hedges. Thus leading to higher liabilities and could be on the hook for too much payments in case of death or when equities are not performing well
