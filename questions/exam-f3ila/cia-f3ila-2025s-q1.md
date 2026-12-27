---
id: "cia-f3ila-2025s-q1"
exam: "Exam F3ILA"
topic: "Risk Measure"
learning_objective: "Risk measurement and assessment"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Risk+Measure
  - Concepts/Correlation
  - Concepts/Risk+Appetite
  - Concepts/Concentration+Risk
  - Concepts/Asset+Allocation
points: 10.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us2
  content_hash: sha256:0f81d73edf69cacb1f413a5f19680fa7d6ff626da2528accf575952d5d545c78
  sources:
    - "CIA Exam F3ILA April 2025 paper, Q1, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Exam.pdf"
    - "CIA April 2025 F3ILA sample solutions, Q1, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=April%202025%20F3ILA%20Sample%20Solutions.pdf"
    - "CIA F3ILA sample solutions workbook, tabs for Q1, sha256:708e69259ea179bbb7eae8b35af22b8367f71d26564ec9bfc13b8d39d0e5cf9f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Sample%20Solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/cia-f3ila-2025s-q1.md
---

As the year-end approaches, you are updating the key risk metrics for the portfolio supporting ILA Life's product lines and developing a rebalancing strategy. The table below summarizes the asset classes, along with their respective market values, annualized returns and annualized volatility for the current portfolio as of year-end:

| | Asset class | Market value (in C\$ millions) | Annualized return | Annualized volatility |
|---|---|---|---|---|
| A | Canadian government bonds | 275 | 3.30% | 2.44% |
| B | Canadian corporate bonds (investment-grade) | 186 | 4.90% | 5.61% |
| C | Canadian corporate bonds (high-yield) | 157 | 5.30% | 9.52% |
| D | US government bonds | 105 | 4.10% | 4.26% |
| E | US corporate bonds (investment-grade) | 102 | 5.40% | 6.31% |
| F | US corporate bonds (high-yield) | 52 | 6.90% | 9.41% |
| G | Canadian equity (large-cap) | 64 | 8.10% | 14.15% |
| H | US equity (large-cap) | 59 | 7.40% | 13.36% |

Correlation matrix among asset classes

| Asset class | A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|---|
| A | 100.00% | 21.46% | 9.28% | 31.12% | 21.97% | -5.88% | -7.52% | -11.27% |
| B | 21.46% | 100.00% | 76.52% | 71.28% | 85.44% | 27.71% | 17.83% | 31.49% |
| C | 9.28% | 76.52% | 100.00% | 41.88% | 60.77% | 43.83% | 34.05% | 35.68% |
| D | 31.12% | 71.28% | 41.88% | 100.00% | 83.94% | -6.38% | -14.74% | -6.73% |
| E | 21.97% | 85.44% | 60.77% | 83.94% | 100.00% | 35.19% | 19.69% | 19.70% |
| F | -5.88% | 27.71% | 43.83% | -6.38% | 35.19% | 100.00% | 71.77% | 56.00% |
| G | -7.52% | 17.83% | 34.05% | -14.74% | 19.69% | 71.77% | 100.00% | 65.39% |
| H | -11.27% | 31.49% | 35.68% | -6.73% | 19.70% | 56.00% | 65.39% | 100.00% |

Additional information

- The annual risk-free rate is 2.50%.
- All the asset returns are assumed to be normally distributed.

You are given the following key risk metrics:

| | Asset class | Beta | Marginal VaR | Component VaR | Percentage contribution | Sharpe (beta) |
|---|---|---|---|---|---|---|
| A | Canadian government bonds | | | | | |
| B | Canadian corporate bonds (investment-grade) | | | | | |
| C | Canadian corporate bonds (high-yield) | | | | | |
| D | US government bonds | | | | | |
| E | US corporate bonds (investment-grade) | | | | | |
| F | US corporate bonds (high-yield) | | | | | |
| G | Canadian equity (large-cap) | | | | | |
| H | US equity (large-cap) | | | | | |

## Part a (5 points)

Update the above table and use the delta-normal method to calculate the diversified portfolio value at risk (VaR) at the 99% confidence level. Show all work. Please use the "F3 ILA 1.a" sheet in the Excel document to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

|  | Asset class | Beta | Marginal VaR | Component VaR | Percentage contribution | Sharpe |  |
|---|---|---|---|---|---|---|---|
|  |  |  |  |  |  | (beta) |  |
| A | Canadian government bonds | 0.144214 | 0.01465980936 | \$4.03 | 3.97% | 33% | (the Sharpe ratio seems very high) |
| B | Canadian corporate bonds (investment-grade) | 1.100375 | 0.1118568431 | \$20.81 | 20.47% | 43% |  |
| C | Canadian corporate bonds (high-yield) | 1.863672 | 0.1894484948 | \$29.74 | 29.26% | 29% |  |
| D | US government bonds | 0.523936 | 0.05325987032 | \$5.59 | 5.50% | 38% |  |
| E | US corporate bonds (investment-grade) | 1.147438 | 0.1166409348 | \$11.90 | 11.70% | 46% |  |
| F | US corporate bonds (high-yield) | 1.322467 | 0.1344331952 | \$6.99 | 6.88% | 47% |  |
| G | Canadian equity (large-cap) | 1.836033 | 0.1866389538 | \$11.94 | 11.75% | 40% |  |
| H | US equity (large-cap) | 1.775401 | 0.1804754758 | \$10.65 | 10.47% | 37% |  |

the 99% VaR is (including diversification): \$101.65

| h (trading day a day) | 1 |  |
|---|---|---|
| Risk measure (XX%) | 99% |  |
| Z_xx% | 2.326 | 2.326347874 |

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | HERE IT IS IN ABS IF WE ARE SHORT |  | Correlation with the portfolio |  |  |  |  |  |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stock j | S_j(t) | a_j | \$ invested | Weight_i | Sigma_j | Variance | Rho_1j | Rho_2j | Rho_2j | Rho_2j | Rho_2j | Rho_2j | Rho_2j | Rho_2j | Cov_1j |  | Cov_2j |  |  |  |  | Cov_3j | Value at Risk (VaR_xx%) | Value at Risk WITHOUT DIVERSIFICATION(VaR_xx%) | Beta_i | M VaR (delta VaR) | Addition of xx\$\$ to the fund | Incremental VaR | Componental VaR (CVaR) | % of CVaR |
| 1 | 275 | 1 | 275 | 0.28 | 2.44% | 0.00059536 | 1 | 0.2146 | 0.0928 | 0.3112 | 0.2197 | -0.0588 | -0.0752 | -0.1127 | 0.00059536 | 0.000293753064 | 0.000215563264 | 0.000323473728 | 0.000338258908 | -0.000135007152 | -0.00025963552 | -0.000367383968 | \$15.61 | \$150.82 | 0.144214 | 0.01466 | \$10,000.00 | \$146.60 | \$4.03 | 3.97% |
|  | 186 | 1 | 186 | 0.19 | 5.61% | 0.00314721 | 0.2146 | 1 | 0.7652 | 0.7128 | 0.8544 | 0.2771 | 0.1783 | 0.3149 | 0.000293753064 | 0.00314721 | 0.004086718944 | 0.001703492208 | 0.003024499104 | 0.001462813671 | 0.001415372145 | 0.002360162904 | \$24.27 |  | 1.100375 | 0.11186 |  | \$0.00 | \$20.81 | 20.47% |
|  | 157 | 1 | 157 | 0.16 | 9.52% | 0.00906304 | 0.0928 | 0.7652 | 1 | 0.4188 | 0.6077 | 0.4383 | 0.3405 | 0.3568 | 0.000215563264 | 0.004086718944 | 0.00906304 | 0.001698451776 | 0.003650526824 | 0.003926431656 | 0.0045868074 | 0.004538039296 | \$34.77 |  | 1.863672 | 0.18945 |  | \$0.00 | \$29.74 | 29.26% |
|  | 105 | 1 | 105 | 0.11 | 4.26% | 0.00181476 | 0.3112 | 0.7128 | 0.4188 | 1 | 0.8394 | -0.0638 | -0.1474 | -0.0673 | 0.000323473728 | 0.001703492208 | 0.001698451776 | 0.00181476 | 0.002256357564 | -0.000255752508 | -0.00088851246 | -0.000383028528 | \$10.41 |  | 0.523936 | 0.05326 |  | \$0.00 | \$5.59 | 5.50% |
|  | 102 | 1 | 102 | 0.10 | 6.31% | 0.00398161 | 0.2197 | 0.8544 | 0.6077 | 0.8394 | 1 | 0.3519 | 0.1969 | 0.197 | 0.000338258908 | 0.003024499104 | 0.003650526824 | 0.002256357564 | 0.00398161 | 0.002089480149 | 0.001758051185 | 0.00166074152 | \$14.97 |  | 1.147438 | 0.11664 |  | \$0.00 | \$11.90 | 11.70% |
|  | 52 | 1 | 52 | 0.05 | 9.41% | 0.00885481 | -0.0588 | 0.2771 | 0.4383 | -0.0638 | 0.3519 | 1 | 0.7177 | 0.56 | -0.000135007152 | 0.001462813671 | 0.003926431656 | -0.000255752508 | 0.002089480149 | 0.00885481 | 0.009556283155 | 0.0070401856 | \$11.38 |  | 1.322467 | 0.13443 |  | \$0.00 | \$6.99 | 6.88% |
|  | 64 | 1 | 64 | 0.06 | 14.15% | 0.02002225 | -0.0752 | 0.1783 | 0.3405 | -0.1474 | 0.1969 | 0.7177 | 1 | 0.6539 | -0.00025963552 | 0.001415372145 | 0.0045868074 | -0.00088851246 | 0.001758051185 | 0.009556283155 | 0.02002225 | 0.01236158716 | \$21.07 |  | 1.836033 | 0.18664 |  | \$0.00 | \$11.94 | 11.75% |
|  | 59 | 1 | 59 | 0.06 | 13.36% | 0.01784896 | -0.1127 | 0.3149 | 0.3568 | -0.0673 | 0.197 | 0.56 | 0.6539 | 1 | -0.000367383968 | 0.002360162904 | 0.004538039296 | -0.000383028528 | 0.00166074152 | 0.0070401856 | 0.01236158716 | 0.01784896 | \$18.34 |  | 1.775401 | 0.18048 |  | \$0.00 | \$10.65 | 10.47% |
| Total Portfolio | 1000 | NA | 1000 | 1 | 4.37% | 0.0019 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | \$101.65 |  |  |  |  |  | \$101.65 | 100.00% |
|  |  |  |  |  | \$43.70 | \$1,909.39 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | NA (already for all the dollars) (otherwise makes no sense) |  |  |  |  |  | TRUE | TRUE |
|  |  |  |  |  | \$43.70 | \$1,909.39 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | \$101.65 |  |  |  |  |  |  |  |

The diversification credit corresponds to: VAR without diversification - portfolio VAR

Measures how much each asset contributes to total portfolio risk

Shows the impact of adding or removing an asset. Either we recalculate the portfolio or we use an approximation. HERE IT IS AN APPROX

Breaks down how much each asset contributes to portfolio VAR. ** Assets with negative CVARs act as hedges

| marginal risk | componant risk |
|---|---|
| 0.006301641094 | 0.001732951301 |
| 0.04808259519 |  |
| 0.0814360126 |  |
| 0.02289419863 |  |
| 0.05013907682 |  |
| 0.0577872281 |  |
| 0.080228308 |  |
| 0.07757888571 |  |
| 0 |  |

For the whole portfolio (multiply by the dollars)

IF we want for 1 trading day (multiply by root 1/h)

| Stock j | S_j(t) | a_j | \$ invested | Weight_i | Sigma_j | Variance | Rho_1j | Rho_2j |  |  | Rho_3j |  |  |  | Cov_1j |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 275 | 1 | 275 | #REF! | 2% | 0.00059536 | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | 0.00059536 |
| 2 | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! |
| 3 | 0 | 0 | 0 | #REF! | 0 | 0 | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | 0 |
| Total Portfolio | #REF! | NA | #REF! | #REF! | #VALUE! | #VALUE! |  |  |  |  |  |  |  |  |  |
|  |  |  |  |  | #VALUE! | #VALUE! |  |  |  |  |  |  |  |  |  |
|  |  |  |  |  | #VALUE! | #VALUE! |  |  |  |  |  |  |  |  |  |

Cov_2j

0.000215563264

#REF!

0

| Cov_3j | Value at Risk (VaR_xx%) | Value at Risk WITHOUT DIVERSIFICATION(VaR_xx%) | Beta_i | M VaR (delta VaR) | Addition of xx\$\$ to the fund | Incremental VaR | Componental VaR (CVaR) | % of CVaR |
|---|---|---|---|---|---|---|---|---|
| 0 | \$15.61 | #REF! | #VALUE! | #VALUE! | \$10,000.00 | #VALUE! | #VALUE! | #VALUE! |
| 0 | #REF! |  |  | 0.00 | \$0.00 | \$0.00 | #REF! | #REF! |
| 0 | \$0.00 |  |  | 0 | \$0.00 | \$0.00 | #REF! | #REF! |
|  | #VALUE! |  |  |  |  |  | #VALUE! | #VALUE! |
|  |  |  |  |  |  |  | #VALUE! | #VALUE! |

For the whole portfolio (multiply by the dollars)

NA (already for all the dollars) (otherwise makes no sense)

IF we want for 1 trading day (multiply by root 1/h)

#VALUE!

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The table's Sharpe (beta) column divides each return over the risk-free rate by the asset class's volatility, which gives the ordinary Sharpe ratio: 0.328, 0.428, 0.294, 0.376, 0.460, 0.468, 0.396 and 0.367 for A to H. Dividing by beta, as the column's heading suggests, gives 0.055, 0.022, 0.015, 0.031, 0.025, 0.033, 0.031 and 0.028.

> [!quote]- Original answer (French)
>
> |  | Classe d'actifs | Bêta | VaR marginale | VaR de la composante | Contribution en pourcentage | Sharpe |  |
> |---|---|---|---|---|---|---|---|
> |  |  |  |  |  |  | (Bêta) |  |
> | A | Obligations du gouvernement du Canada | 0.144214 | 0.01465980936 | \$4.03 | 3.97% | 33% | (es sharp ratio semble très élever) |
> | B | Obligations de sociétés canadiennes (catégorie investissement) | 1.100375 | 0.1118568431 | \$20.81 | 20.47% | 43% |  |
> | C | Obligations de sociétés canadiennes (à haut rendement) | 1.863672 | 0.1894484948 | \$29.74 | 29.26% | 29% |  |
> | D | Obligations du gouvernement des É.-U. | 0.523936 | 0.05325987032 | \$5.59 | 5.50% | 38% |  |
> | E | Obligations de sociétés des É.-U. (catégorie investissement) | 1.147438 | 0.1166409348 | \$11.90 | 11.70% | 46% |  |
> | F | Obligations de sociétés É.-U. (à haut rendement) | 1.322467 | 0.1344331952 | \$6.99 | 6.88% | 47% |  |
> | G | Actions canadiennes (forte cap.) | 1.836033 | 0.1866389538 | \$11.94 | 11.75% | 40% |  |
> | H | Actions américaines (forte cap.) | 1.775401 | 0.1804754758 | \$10.65 | 10.47% | 37% |  |
>
> la VaR 99% est de (incluant la diversification): \$101.65
>
> | h (trading day a day) | 1 |  |
> |---|---|---|
> | Mesure de risque (XX%) | 99% |  |
> | Z_xx% | 2.326 | 2.326347874 |
>
> |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ICI CEST EN ABS SI ON SHORT |  | Corrélation avec le portefeuille |  |  |  |  |  |
> |---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
> | Stock j | S_j(t) | a_j | \$ investi | Weight_i | Sigma_j | Variance | Rho_1j | Rho_2j | Rho_2j | Rho_2j | Rho_2j | Rho_2j | Rho_2j | Rho_2j | Cov_1j |  | Cov_2j |  |  |  |  | Cov_3j | Valeur a Risque (VaR_xx%) | Valeur a Risque SANS DIVERSIFICATION(VaR_xx%) | Beta_i | M VaR (delta VaR) | Ajout de xx\$\$ dans le fonds | Incremental VaR | Componental VaR (CVaR) | % de CVaR |
> | 1 | 275 | 1 | 275 | 0.28 | 2.44% | 0.00059536 | 1 | 0.2146 | 0.0928 | 0.3112 | 0.2197 | -0.0588 | -0.0752 | -0.1127 | 0.00059536 | 0.000293753064 | 0.000215563264 | 0.000323473728 | 0.000338258908 | -0.000135007152 | -0.00025963552 | -0.000367383968 | \$15.61 | \$150.82 | 0.144214 | 0.01466 | \$10,000.00 | \$146.60 | \$4.03 | 3.97% |
> |  | 186 | 1 | 186 | 0.19 | 5.61% | 0.00314721 | 0.2146 | 1 | 0.7652 | 0.7128 | 0.8544 | 0.2771 | 0.1783 | 0.3149 | 0.000293753064 | 0.00314721 | 0.004086718944 | 0.001703492208 | 0.003024499104 | 0.001462813671 | 0.001415372145 | 0.002360162904 | \$24.27 |  | 1.100375 | 0.11186 |  | \$0.00 | \$20.81 | 20.47% |
> |  | 157 | 1 | 157 | 0.16 | 9.52% | 0.00906304 | 0.0928 | 0.7652 | 1 | 0.4188 | 0.6077 | 0.4383 | 0.3405 | 0.3568 | 0.000215563264 | 0.004086718944 | 0.00906304 | 0.001698451776 | 0.003650526824 | 0.003926431656 | 0.0045868074 | 0.004538039296 | \$34.77 |  | 1.863672 | 0.18945 |  | \$0.00 | \$29.74 | 29.26% |
> |  | 105 | 1 | 105 | 0.11 | 4.26% | 0.00181476 | 0.3112 | 0.7128 | 0.4188 | 1 | 0.8394 | -0.0638 | -0.1474 | -0.0673 | 0.000323473728 | 0.001703492208 | 0.001698451776 | 0.00181476 | 0.002256357564 | -0.000255752508 | -0.00088851246 | -0.000383028528 | \$10.41 |  | 0.523936 | 0.05326 |  | \$0.00 | \$5.59 | 5.50% |
> |  | 102 | 1 | 102 | 0.10 | 6.31% | 0.00398161 | 0.2197 | 0.8544 | 0.6077 | 0.8394 | 1 | 0.3519 | 0.1969 | 0.197 | 0.000338258908 | 0.003024499104 | 0.003650526824 | 0.002256357564 | 0.00398161 | 0.002089480149 | 0.001758051185 | 0.00166074152 | \$14.97 |  | 1.147438 | 0.11664 |  | \$0.00 | \$11.90 | 11.70% |
> |  | 52 | 1 | 52 | 0.05 | 9.41% | 0.00885481 | -0.0588 | 0.2771 | 0.4383 | -0.0638 | 0.3519 | 1 | 0.7177 | 0.56 | -0.000135007152 | 0.001462813671 | 0.003926431656 | -0.000255752508 | 0.002089480149 | 0.00885481 | 0.009556283155 | 0.0070401856 | \$11.38 |  | 1.322467 | 0.13443 |  | \$0.00 | \$6.99 | 6.88% |
> |  | 64 | 1 | 64 | 0.06 | 14.15% | 0.02002225 | -0.0752 | 0.1783 | 0.3405 | -0.1474 | 0.1969 | 0.7177 | 1 | 0.6539 | -0.00025963552 | 0.001415372145 | 0.0045868074 | -0.00088851246 | 0.001758051185 | 0.009556283155 | 0.02002225 | 0.01236158716 | \$21.07 |  | 1.836033 | 0.18664 |  | \$0.00 | \$11.94 | 11.75% |
> |  | 59 | 1 | 59 | 0.06 | 13.36% | 0.01784896 | -0.1127 | 0.3149 | 0.3568 | -0.0673 | 0.197 | 0.56 | 0.6539 | 1 | -0.000367383968 | 0.002360162904 | 0.004538039296 | -0.000383028528 | 0.00166074152 | 0.0070401856 | 0.01236158716 | 0.01784896 | \$18.34 |  | 1.775401 | 0.18048 |  | \$0.00 | \$10.65 | 10.47% |
> | Total Portefeuille | 1000 | NA | 1000 | 1 | 4.37% | 0.0019 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | \$101.65 |  |  |  |  |  | \$101.65 | 100.00% |
> |  |  |  |  |  | \$43.70 | \$1,909.39 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | NA (déjà pour tout les dollars) (sinon fait aucun sens) |  |  |  |  |  | TRUE | TRUE |
> |  |  |  |  |  | \$43.70 | \$1,909.39 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | \$101.65 |  |  |  |  |  |  |  |
>
> Le crédit de diversification Correspond a  : VAR sans difersification - VAR portefeuille
>
> Measures how much each asset contributes to total portfolio risk
>
> Shows the impact of adding or removing an asset. Soit qu'on recalcule le portefeuille ou qu'on utilise une approximation. ICI C'EST UNE APPROX
>
> Breaks down how much each asset contributes to portfolio VAR. ** Assets with negative CVARs act as hedges
>
> | marginal risk | componant risk |
> |---|---|
> | 0.006301641094 | 0.001732951301 |
> | 0.04808259519 |  |
> | 0.0814360126 |  |
> | 0.02289419863 |  |
> | 0.05013907682 |  |
> | 0.0577872281 |  |
> | 0.080228308 |  |
> | 0.07757888571 |  |
> | 0 |  |
>
> Pour l'ensemble du portefeuille (multiplie par le dollars)
>
> SI on veut pour 1 trading day (multiplie par racine 1/h)
>
> | Stock j | S_j(t) | a_j | \$ investi | Weight_i | Sigma_j | Variance | Rho_1j | Rho_2j |  |  | Rho_3j |  |  |  | Cov_1j |
> |---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
> | 1 | 275 | 1 | 275 | #REF! | 2% | 0.00059536 | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | 0.00059536 |
> | 2 | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! |
> | 3 | 0 | 0 | 0 | #REF! | 0 | 0 | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | #REF! | 0 |
> | Total Portefeuille | #REF! | NA | #REF! | #REF! | #VALUE! | #VALUE! |  |  |  |  |  |  |  |  |  |
> |  |  |  |  |  | #VALUE! | #VALUE! |  |  |  |  |  |  |  |  |  |
> |  |  |  |  |  | #VALUE! | #VALUE! |  |  |  |  |  |  |  |  |  |
>
> Cov_2j
>
> 0.000215563264
>
> #REF!
>
> 0
>
> | Cov_3j | Valeur a Risque (VaR_xx%) | Valeur a Risque SANS DIVERSIFICATION(VaR_xx%) | Beta_i | M VaR (delta VaR) | Ajout de xx\$\$ dans le fonds | Incremental VaR | Componental VaR (CVaR) | % de CVaR |
> |---|---|---|---|---|---|---|---|---|
> | 0 | \$15.61 | #REF! | #VALUE! | #VALUE! | \$10,000.00 | #VALUE! | #VALUE! | #VALUE! |
> | 0 | #REF! |  |  | 0.00 | \$0.00 | \$0.00 | #REF! | #REF! |
> | 0 | \$0.00 |  |  | 0 | \$0.00 | \$0.00 | #REF! | #REF! |
> |  | #VALUE! |  |  |  |  |  | #VALUE! | #VALUE! |
> |  |  |  |  |  |  |  | #VALUE! | #VALUE! |
>
> Pour l'ensemble du portefeuille (multiplie par le dollars)
>
> NA (déjà pour tout les dollars) (sinon fait aucun sens)
>
> SI on veut pour 1 trading day (multiplie par racine 1/h)
>
> #VALUE!

## Part b (2 points)

You will meet with the senior management and the trading team to propose a year-end rebalancing strategy tomorrow. In the previous meeting, senior management suggested a \$40-million reduction in one asset class, with the intention of reallocating this amount to another asset class to minimize transaction expenses. They anticipate that the allocation will optimize the total Sharpe ratio while fulfilling the risk and return objectives and adhering to the risk appetite statements. ILA Life has established the following risk and return objectives along with its risk appetite statements:

Risk and return objectives

1. The target annualized return for the portfolio should be at least 4.50%.

2. The target annualized volatility for the portfolio should not exceed 4.25%.

Risk appetite statements

1. The portfolio VaR at a 99% confidence level should not exceed \$100 million.

2. No single asset class should contribute more than 25% of the total portfolio VaR to reduce concentration risk.

Evaluate the current portfolio with regards to the risk and return objectives and risk appetite statements. Please use the "F3 ILA 1.b" sheet in the Excel document to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

| return | 4.95% | ok |
|---|---|---|
| volatility | 4.37% | no |
| VaR 99% | \$101.65 | no |
| contribution | (1 asset with more than 25%) | no |

currently the expected return is 4.5%, which is higher than the objective's 4.5%

the volatility is too high. We have a volatility of 4.37% and we want it to be below 4.25%

our 99 % VaR is 101.65, which is too high compared with the desired maximum VaR of 100m

we have one asset  (Canadian corporate bond) that makes up 29% of our VaR, which is too much

Solution

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The expected return is 4.95%, as the answer's own table says, not 4.5%. It meets the target of 4.50%.
> - The asset class behind 29% of the VaR is high-yield Canadian corporate bonds (29.26%). Investment-grade Canadian corporate bonds contribute 20.47%, which is under the 25% limit.

> [!quote]- Original answer (French)
>
> | rendement | 4.95% | ok |
> |---|---|---|
> | vlatilité | 4.37% | non |
> | VaR 99% | \$101.65 | non |
> | contribution | (1 actif avec plus que 25%) | non |
>
> présentement le rendement espéré est de 4.5% ce qui est suppérieur au 4.5% de l'objectif
>
> la volatilité est trop élevé. On a une volatilité de 4.37% et on veut quelle soit inférieur a 4.25%
>
> notre VaR 99 % est de 101.65 ce qui est trop élever comparer a la VaR max voulu de 100m
>
> on a un actif  (obligation a société canadienne) qui fait 29% de notre VaR. ce qui est trop
>
> Solution

## Part c (3.5 points)

Recommend and justify a course of action to ILA Life based on the data in part (a) to achieve their objectives. Show the outcome of your recommendation. Please use the textbox in Brightspace to provide your answer.

### Explanation

No solutions deemed sufficient were available.
