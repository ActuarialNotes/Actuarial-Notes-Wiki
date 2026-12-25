---
id: "cia-acia-capstone-2025s-q2"
exam: "Exam ACIA-CAPSTONE"
topic: "Delta Hedging"
learning_objective: "A3. Business, economics, and finance"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Delta+Hedging
  - Concepts/Black-Scholes+Model
  - Concepts/Option+Greeks
  - Concepts/Volatility
points: 25
verification:
  status: in_review
  confidence: null
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:b05482af408886cc41512d4fa05bac020550ca9322da7bc72d3e1ecd1c5a9187
  sources:
    - "CIA, ACIA Capstone Exam, May 2025, common part, sha256:23e10207e0a7e6ae7734e1c0566a8b87df13073d54ad21f92dccd82baee5a176 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623655&fid=623656"
    - "CIA, ACIA Capstone Exam, May 2025, sample solutions (zip of a PDF and three workbooks), sha256:6e3770d92ce6103278044e4f75a8f2d1479bfd80bcfe539140f2290b41f81c4a — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=638620&fid=638622"
  open_findings: 2
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/cia-acia-capstone-2025s-q2.md
---

*Common Question 2*

ABC Investments is considering offering a new financial product: a European-style call option written on XYZ Corporation stock. As an actuarial analyst, you are tasked with analyzing the option's price, sensitivities (option Greeks) and risk management strategies using the Black-Scholes framework.

You are given the following information:

- Current price of XYZ Corporation stock: \$50
- Strike price of the option: \$52
- Option issuance date: 2023-12-31
- Expiry date: 2024-06-30
- Risk-free interest rate: 3% per annum
- Stock dividends: None

The maturity of the option is 6 months, and the months are assumed to be of equal duration.

Please use the corresponding 'CQ2' tabs in the Excel answer sheet to provide your answers to the calculations in (a), (b), (c), (d) and (e)(i):

| Date | Prix de l'action |
|---|---|
| 2014-01-31 | 52.92 |
| 2014-02-28 | 53.32 |
| 2014-03-31 | 53.26 |
| 2014-04-30 | 53.78 |
| 2014-05-31 | 54.98 |
| 2014-06-30 | 54.84 |
| 2014-07-31 | 54.70 |
| 2014-08-31 | 55.96 |
| 2014-09-30 | 56.61 |
| 2014-10-31 | 56.28 |
| 2014-11-30 | 56.75 |
| 2014-12-31 | 56.42 |
| 2015-01-31 | 56.10 |
| 2015-02-28 | 56.33 |
| 2015-03-31 | 54.88 |
| 2015-04-30 | 53.61 |
| 2015-05-31 | 53.23 |
| 2015-06-30 | 52.52 |
| 2015-07-31 | 52.79 |
| 2015-08-31 | 52.16 |
| 2015-09-30 | 51.18 |
| 2015-10-31 | 52.28 |
| 2015-11-30 | 52.15 |
| 2015-12-31 | 52.24 |
| 2016-01-31 | 51.25 |
| 2016-02-29 | 50.90 |
| 2016-03-31 | 51.01 |
| 2016-04-30 | 50.23 |
| 2016-05-31 | 50.54 |
| 2016-06-30 | 50.15 |
| 2016-07-31 | 49.98 |
| 2016-08-31 | 49.60 |
| 2016-09-30 | 50.94 |
| 2016-10-31 | 50.96 |
| 2016-11-30 | 50.25 |
| 2016-12-31 | 50.87 |
| 2017-01-31 | 50.05 |
| 2017-02-28 | 50.23 |
| 2017-03-31 | 48.91 |
| 2017-04-30 | 48.04 |
| 2017-05-31 | 48.21 |
| 2017-06-30 | 48.75 |
| 2017-07-31 | 48.90 |
| 2017-08-31 | 48.86 |
| 2017-09-30 | 48.69 |
| 2017-10-31 | 47.73 |
| 2017-11-30 | 47.28 |
| 2017-12-31 | 47.01 |
| 2018-01-31 | 47.75 |
| 2018-02-28 | 48.01 |
| 2018-03-31 | 46.88 |
| 2018-04-30 | 47.13 |
| 2018-05-31 | 46.91 |
| 2018-06-30 | 46.50 |
| 2018-07-31 | 46.93 |
| 2018-08-31 | 47.65 |
| 2018-09-30 | 48.31 |
| 2018-10-31 | 47.78 |
| 2018-11-30 | 47.61 |
| 2018-12-31 | 47.86 |
| 2019-01-31 | 48.56 |
| 2019-02-28 | 48.27 |
| 2019-03-31 | 48.18 |
| 2019-04-30 | 47.47 |
| 2019-05-31 | 46.72 |
| 2019-06-30 | 47.29 |
| 2019-07-31 | 48.23 |
| 2019-08-31 | 48.21 |
| 2019-09-30 | 48.93 |
| 2019-10-31 | 49.21 |
| 2019-11-30 | 48.81 |
| 2019-12-31 | 49.09 |
| 2020-01-31 | 50.19 |
| 2020-02-29 | 50.20 |
| 2020-03-31 | 51.35 |
| 2020-04-30 | 49.54 |
| 2020-05-31 | 50.15 |
| 2020-06-30 | 50.25 |
| 2020-07-31 | 50.07 |
| 2020-08-31 | 50.18 |
| 2020-09-30 | 48.84 |
| 2020-10-31 | 48.72 |
| 2020-11-30 | 49.00 |
| 2020-12-31 | 50.06 |
| 2021-01-31 | 49.74 |
| 2021-02-28 | 49.21 |
| 2021-03-31 | 48.90 |
| 2021-04-30 | 49.57 |
| 2021-05-31 | 49.83 |
| 2021-06-30 | 49.50 |
| 2021-07-31 | 49.90 |
| 2021-08-31 | 50.00 |
| 2021-09-30 | 50.72 |
| 2021-10-31 | 50.26 |
| 2021-11-30 | 50.07 |
| 2021-12-31 | 49.83 |
| 2022-01-31 | 48.86 |
| 2022-02-28 | 49.09 |
| 2022-03-31 | 49.31 |
| 2022-04-30 | 49.35 |
| 2022-05-31 | 49.22 |
| 2022-06-30 | 48.29 |
| 2022-07-31 | 48.05 |
| 2022-08-31 | 47.85 |
| 2022-09-30 | 47.35 |
| 2022-10-31 | 47.28 |
| 2022-11-30 | 47.58 |
| 2022-12-31 | 48.89 |
| 2023-01-31 | 49.04 |
| 2023-02-28 | 49.26 |
| 2023-03-31 | 49.24 |
| 2023-04-30 | 47.97 |
| 2023-05-31 | 47.99 |
| 2023-06-30 | 48.07 |
| 2023-07-31 | 49.78 |
| 2023-08-31 | 49.69 |
| 2023-09-30 | 49.93 |
| 2023-10-31 | 49.95 |
| 2023-11-30 | 49.17 |
| 2023-12-31 | 50.00 |

## Part a (4 points)

The tab 'CQ2 Data and Assumptions' shows historical stock price data in the Excel answer sheet.

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2025s-q2-1.png)

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote partly in French; their answer as the CIA published it is below.*

| Date | Stock price | Log return | Squared difference | Mean log return | -0.00048 |
|---|---|---|---|---|---|
| 2014-01-31 | 52.92 | 0.007667422142 | 0.0001 | Monthly volatility | 0.01294 |
| 2014-02-28 | 53.32 | -0.001204418409 | 0.0000 | Monthly drift | 3.92698 |
| 2014-03-31 | 53.26 | 0.009776817607 | 0.0001 |  |  |
| 2014-04-30 | 53.78 | 0.02200697841 | 0.0005 | Annualized drift | 3.92652 |
| 2014-05-31 | 54.98 | -0.002544168704 | 0.0000 | Annualized volatility | 0.04482 |
| 2014-06-30 | 54.84 | -0.002543939317 | 0.0000 |  |  |
| 2014-07-31 | 54.70 | 0.02279195978 | 0.0005 |  |  |
| 2014-08-31 | 55.96 | 0.0114498966 | 0.0001 |  |  |
| 2014-09-30 | 56.61 | -0.005832044814 | 0.0000 |  |  |
| 2014-10-31 | 56.28 | 0.008307975264 | 0.0001 |  |  |
| 2014-11-30 | 56.75 | -0.005747421445 | 0.0000 |  |  |
| 2014-12-31 | 56.42 | -0.005779725273 | 0.0000 |  |  |
| 2015-01-31 | 56.10 | 0.004108060313 | 0.0000 |  |  |
| 2015-02-28 | 56.33 | -0.02600472198 | 0.0007 |  |  |
| 2015-03-31 | 54.88 | -0.02337294562 | 0.0005 |  |  |
| 2015-04-30 | 53.61 | -0.007128818591 | 0.0000 |  |  |
| 2015-05-31 | 53.23 | -0.01342375801 | 0.0002 |  |  |
| 2015-06-30 | 52.52 | 0.005118018259 | 0.0000 |  |  |
| 2015-07-31 | 52.79 | -0.01195940692 | 0.0001 |  |  |
| 2015-08-31 | 52.16 | -0.01900513958 | 0.0003 |  |  |
| 2015-09-30 | 51.18 | 0.02120525695 | 0.0005 |  |  |
| 2015-10-31 | 52.28 | -0.002427125257 | 0.0000 |  |  |
| 2015-11-30 | 52.15 | 0.00167088907 | 0.0000 |  |  |
| 2015-12-31 | 52.24 | -0.01917901239 | 0.0003 |  |  |
| 2016-01-31 | 51.25 | -0.00687865487 | 0.0000 |  |  |
| 2016-02-29 | 50.90 | 0.002277190059 | 0.0000 |  |  |
| 2016-03-31 | 51.01 | -0.0153541468 | 0.0002 |  |  |
| 2016-04-30 | 50.23 | 0.005976599652 | 0.0000 |  |  |
| 2016-05-31 | 50.54 | -0.007664656272 | 0.0001 |  |  |
| 2016-06-30 | 50.15 | -0.003348115719 | 0.0000 |  |  |
| 2016-07-31 | 49.98 | -0.007679577151 | 0.0001 |  |  |
| 2016-08-31 | 49.60 | 0.0266071954 | 0.0007 |  |  |
| 2016-09-30 | 50.94 | 0.000538811776 | 0.0000 |  |  |
| 2016-10-31 | 50.96 | -0.01405081315 | 0.0002 |  |  |
| 2016-11-30 | 50.25 | 0.01221988927 | 0.0002 |  |  |
| 2016-12-31 | 50.87 | -0.01633008339 | 0.0003 |  |  |
| 2017-01-31 | 50.05 | 0.003645609691 | 0.0000 |  |  |
| 2017-02-28 | 50.23 | -0.02665287565 | 0.0007 |  |  |
| 2017-03-31 | 48.91 | -0.01782985813 | 0.0003 |  |  |
| 2017-04-30 | 48.04 | 0.003477914211 | 0.0000 |  |  |
| 2017-05-31 | 48.21 | 0.0110451572 | 0.0001 |  |  |
| 2017-06-30 | 48.75 | 0.003121729797 | 0.0000 |  |  |
| 2017-07-31 | 48.90 | -0.0008884301873 | 0.0000 |  |  |
| 2017-08-31 | 48.86 | -0.003479590319 | 0.0000 |  |  |
| 2017-09-30 | 48.69 | -0.01993033334 | 0.0004 |  |  |
| 2017-10-31 | 47.73 | -0.009330181056 | 0.0001 |  |  |
| 2017-11-30 | 47.28 | -0.005708594692 | 0.0000 |  |  |
| 2017-12-31 | 47.01 | 0.01549737454 | 0.0003 |  |  |
| 2018-01-31 | 47.75 | 0.005528385643 | 0.0000 |  |  |
| 2018-02-28 | 48.01 | -0.02390558601 | 0.0005 |  |  |
| 2018-03-31 | 46.88 | 0.005255454534 | 0.0000 |  |  |
| 2018-04-30 | 47.13 | -0.004652928737 | 0.0000 |  |  |
| 2018-05-31 | 46.91 | -0.008730477265 | 0.0001 |  |  |
| 2018-06-30 | 46.50 | 0.009273658908 | 0.0001 |  |  |
| 2018-07-31 | 46.93 | 0.01513239135 | 0.0002 |  |  |
| 2018-08-31 | 47.65 | 0.01373912416 | 0.0002 |  |  |
| 2018-09-30 | 48.31 | -0.01099805027 | 0.0001 |  |  |
| 2018-10-31 | 47.78 | -0.003592883799 | 0.0000 |  |  |
| 2018-11-30 | 47.61 | 0.005355765091 | 0.0000 |  |  |
| 2018-12-31 | 47.86 | 0.01435758938 | 0.0002 |  |  |
| 2019-01-31 | 48.56 | -0.005967569947 | 0.0000 |  |  |
| 2019-02-28 | 48.27 | -0.001866610962 | 0.0000 |  |  |
| 2019-03-31 | 48.18 | -0.01473018231 | 0.0002 |  |  |
| 2019-04-30 | 47.47 | -0.0159858579 | 0.0002 |  |  |
| 2019-05-31 | 46.72 | 0.01207990379 | 0.0002 |  |  |
| 2019-06-30 | 47.29 | 0.01967661154 | 0.0004 |  |  |
| 2019-07-31 | 48.23 | -0.0002787231932 | 0.0000 |  |  |
| 2019-08-31 | 48.21 | 0.01474863106 | 0.0002 |  |  |
| 2019-09-30 | 48.93 | 0.005780127218 | 0.0000 |  |  |
| 2019-10-31 | 49.21 | -0.008286140215 | 0.0001 |  |  |
| 2019-11-30 | 48.81 | 0.005776768106 | 0.0000 |  |  |
| 2019-12-31 | 49.09 | 0.02221665031 | 0.0005 |  |  |
| 2020-01-31 | 50.19 | 0.0002268363389 | 0.0000 |  |  |
| 2020-02-29 | 50.20 | 0.02258840128 | 0.0005 |  |  |
| 2020-03-31 | 51.35 | -0.03587536176 | 0.0013 |  |  |
| 2020-04-30 | 49.54 | 0.01221091363 | 0.0002 |  |  |
| 2020-05-31 | 50.15 | 0.001943604222 | 0.0000 |  |  |
| 2020-06-30 | 50.25 | -0.003450300444 | 0.0000 |  |  |
| 2020-07-31 | 50.07 | 0.002009463572 | 0.0000 |  |  |
| 2020-08-31 | 50.18 | -0.02704267411 | 0.0007 |  |  |
| 2020-09-30 | 48.84 | -0.002341835157 | 0.0000 |  |  |
| 2020-10-31 | 48.72 | 0.005716926084 | 0.0000 |  |  |
| 2020-11-30 | 49.00 | 0.02137634643 | 0.0005 |  |  |
| 2020-12-31 | 50.06 | -0.006513814157 | 0.0000 |  |  |
| 2021-01-31 | 49.74 | -0.01056877945 | 0.0001 |  |  |
| 2021-02-28 | 49.21 | -0.00628309412 | 0.0000 |  |  |
| 2021-03-31 | 48.90 | 0.01351727868 | 0.0002 |  |  |
| 2021-04-30 | 49.57 | 0.005320663241 | 0.0000 |  |  |
| 2021-05-31 | 49.83 | -0.006674350816 | 0.0000 |  |  |
| 2021-06-30 | 49.50 | 0.007898702528 | 0.0001 |  |  |
| 2021-07-31 | 49.90 | 0.002083748865 | 0.0000 |  |  |
| 2021-08-31 | 50.00 | 0.01426118153 | 0.0002 |  |  |
| 2021-09-30 | 50.72 | -0.009081605801 | 0.0001 |  |  |
| 2021-10-31 | 50.26 | -0.003850661717 | 0.0000 |  |  |
| 2021-11-30 | 50.07 | -0.004751093363 | 0.0000 |  |  |
| 2021-12-31 | 49.83 | -0.0197206568 | 0.0004 |  |  |
| 2022-01-31 | 48.86 | 0.004864749278 | 0.0000 |  |  |
| 2022-02-28 | 49.09 | 0.00437482536 | 0.0000 |  |  |
| 2022-03-31 | 49.31 | 0.0007988379181 | 0.0000 |  |  |
| 2022-04-30 | 49.35 | -0.002550229126 | 0.0000 |  |  |
| 2022-05-31 | 49.22 | -0.0190479919 | 0.0003 |  |  |
| 2022-06-30 | 48.29 | -0.005149811173 | 0.0000 |  |  |
| 2022-07-31 | 48.05 | -0.004060971571 | 0.0000 |  |  |
| 2022-08-31 | 47.85 | -0.0104819256 | 0.0001 |  |  |
| 2022-09-30 | 47.35 | -0.001526070714 | 0.0000 |  |  |
| 2022-10-31 | 47.28 | 0.00637274201 | 0.0000 |  |  |
| 2022-11-30 | 47.58 | 0.02708094983 | 0.0008 |  |  |
| 2022-12-31 | 48.89 | 0.003166572976 | 0.0000 |  |  |
| 2023-01-31 | 49.04 | 0.004325855589 | 0.0000 |  |  |
| 2023-02-28 | 49.26 | -0.0003127558088 | 0.0000 |  |  |
| 2023-03-31 | 49.24 | -0.02608144115 | 0.0007 |  |  |
| 2023-04-30 | 47.97 | 0.0003569447396 | 0.0000 |  |  |
| 2023-05-31 | 47.99 | 0.001568922389 | 0.0000 |  |  |
| 2023-06-30 | 48.07 | 0.03514350795 | 0.0013 |  |  |
| 2023-07-31 | 49.78 | -0.001960250313 | 0.0000 |  |  |
| 2023-08-31 | 49.69 | 0.004940575564 | 0.0000 |  |  |
| 2023-09-30 | 49.93 | 0.0002424047734 | 0.0000 |  |  |
| 2023-10-31 | 49.95 | -0.01560123189 | 0.0002 |  |  |
| 2023-11-30 | 49.17 | 0.01669477258 | 0.0003 |  |  |
| 2023-12-31 | 50.00 |  |  |  |  |

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The drift is wrong. The monthly log returns average -0.00048 and their standard deviation is 0.0130, so under geometric Brownian motion the annual drift is 12 × (-0.00048) + 0.0449²/2 = -0.0047, or about -0.5% a year. A drift of 3.93 would be growth of 393% a year.
> - The sample standard deviation gives an annual volatility of 0.0449. The answer's 0.0448 is a small difference that barely changes the option price.

> [!quote]- Original answer (French)
>
> | Date | Prix de l'action | Rendement logarithmique | Différence au carré | Rendement logarithmique moyen | -0.00048 |
> |---|---|---|---|---|---|
> | 2014-01-31 | 52.92 | 0.007667422142 | 0.0001 | Volatilité mensuelle | 0.01294 |
> | 2014-02-28 | 53.32 | -0.001204418409 | 0.0000 | Dérive mensuelle | 3.92698 |
> | 2014-03-31 | 53.26 | 0.009776817607 | 0.0001 |  |  |
> | 2014-04-30 | 53.78 | 0.02200697841 | 0.0005 | Dérive annualisée | 3.92652 |
> | 2014-05-31 | 54.98 | -0.002544168704 | 0.0000 | Volatilité annualisée | 0.04482 |
> | 2014-06-30 | 54.84 | -0.002543939317 | 0.0000 |  |  |
> | 2014-07-31 | 54.70 | 0.02279195978 | 0.0005 |  |  |
> | 2014-08-31 | 55.96 | 0.0114498966 | 0.0001 |  |  |
> | 2014-09-30 | 56.61 | -0.005832044814 | 0.0000 |  |  |
> | 2014-10-31 | 56.28 | 0.008307975264 | 0.0001 |  |  |
> | 2014-11-30 | 56.75 | -0.005747421445 | 0.0000 |  |  |
> | 2014-12-31 | 56.42 | -0.005779725273 | 0.0000 |  |  |
> | 2015-01-31 | 56.10 | 0.004108060313 | 0.0000 |  |  |
> | 2015-02-28 | 56.33 | -0.02600472198 | 0.0007 |  |  |
> | 2015-03-31 | 54.88 | -0.02337294562 | 0.0005 |  |  |
> | 2015-04-30 | 53.61 | -0.007128818591 | 0.0000 |  |  |
> | 2015-05-31 | 53.23 | -0.01342375801 | 0.0002 |  |  |
> | 2015-06-30 | 52.52 | 0.005118018259 | 0.0000 |  |  |
> | 2015-07-31 | 52.79 | -0.01195940692 | 0.0001 |  |  |
> | 2015-08-31 | 52.16 | -0.01900513958 | 0.0003 |  |  |
> | 2015-09-30 | 51.18 | 0.02120525695 | 0.0005 |  |  |
> | 2015-10-31 | 52.28 | -0.002427125257 | 0.0000 |  |  |
> | 2015-11-30 | 52.15 | 0.00167088907 | 0.0000 |  |  |
> | 2015-12-31 | 52.24 | -0.01917901239 | 0.0003 |  |  |
> | 2016-01-31 | 51.25 | -0.00687865487 | 0.0000 |  |  |
> | 2016-02-29 | 50.90 | 0.002277190059 | 0.0000 |  |  |
> | 2016-03-31 | 51.01 | -0.0153541468 | 0.0002 |  |  |
> | 2016-04-30 | 50.23 | 0.005976599652 | 0.0000 |  |  |
> | 2016-05-31 | 50.54 | -0.007664656272 | 0.0001 |  |  |
> | 2016-06-30 | 50.15 | -0.003348115719 | 0.0000 |  |  |
> | 2016-07-31 | 49.98 | -0.007679577151 | 0.0001 |  |  |
> | 2016-08-31 | 49.60 | 0.0266071954 | 0.0007 |  |  |
> | 2016-09-30 | 50.94 | 0.000538811776 | 0.0000 |  |  |
> | 2016-10-31 | 50.96 | -0.01405081315 | 0.0002 |  |  |
> | 2016-11-30 | 50.25 | 0.01221988927 | 0.0002 |  |  |
> | 2016-12-31 | 50.87 | -0.01633008339 | 0.0003 |  |  |
> | 2017-01-31 | 50.05 | 0.003645609691 | 0.0000 |  |  |
> | 2017-02-28 | 50.23 | -0.02665287565 | 0.0007 |  |  |
> | 2017-03-31 | 48.91 | -0.01782985813 | 0.0003 |  |  |
> | 2017-04-30 | 48.04 | 0.003477914211 | 0.0000 |  |  |
> | 2017-05-31 | 48.21 | 0.0110451572 | 0.0001 |  |  |
> | 2017-06-30 | 48.75 | 0.003121729797 | 0.0000 |  |  |
> | 2017-07-31 | 48.90 | -0.0008884301873 | 0.0000 |  |  |
> | 2017-08-31 | 48.86 | -0.003479590319 | 0.0000 |  |  |
> | 2017-09-30 | 48.69 | -0.01993033334 | 0.0004 |  |  |
> | 2017-10-31 | 47.73 | -0.009330181056 | 0.0001 |  |  |
> | 2017-11-30 | 47.28 | -0.005708594692 | 0.0000 |  |  |
> | 2017-12-31 | 47.01 | 0.01549737454 | 0.0003 |  |  |
> | 2018-01-31 | 47.75 | 0.005528385643 | 0.0000 |  |  |
> | 2018-02-28 | 48.01 | -0.02390558601 | 0.0005 |  |  |
> | 2018-03-31 | 46.88 | 0.005255454534 | 0.0000 |  |  |
> | 2018-04-30 | 47.13 | -0.004652928737 | 0.0000 |  |  |
> | 2018-05-31 | 46.91 | -0.008730477265 | 0.0001 |  |  |
> | 2018-06-30 | 46.50 | 0.009273658908 | 0.0001 |  |  |
> | 2018-07-31 | 46.93 | 0.01513239135 | 0.0002 |  |  |
> | 2018-08-31 | 47.65 | 0.01373912416 | 0.0002 |  |  |
> | 2018-09-30 | 48.31 | -0.01099805027 | 0.0001 |  |  |
> | 2018-10-31 | 47.78 | -0.003592883799 | 0.0000 |  |  |
> | 2018-11-30 | 47.61 | 0.005355765091 | 0.0000 |  |  |
> | 2018-12-31 | 47.86 | 0.01435758938 | 0.0002 |  |  |
> | 2019-01-31 | 48.56 | -0.005967569947 | 0.0000 |  |  |
> | 2019-02-28 | 48.27 | -0.001866610962 | 0.0000 |  |  |
> | 2019-03-31 | 48.18 | -0.01473018231 | 0.0002 |  |  |
> | 2019-04-30 | 47.47 | -0.0159858579 | 0.0002 |  |  |
> | 2019-05-31 | 46.72 | 0.01207990379 | 0.0002 |  |  |
> | 2019-06-30 | 47.29 | 0.01967661154 | 0.0004 |  |  |
> | 2019-07-31 | 48.23 | -0.0002787231932 | 0.0000 |  |  |
> | 2019-08-31 | 48.21 | 0.01474863106 | 0.0002 |  |  |
> | 2019-09-30 | 48.93 | 0.005780127218 | 0.0000 |  |  |
> | 2019-10-31 | 49.21 | -0.008286140215 | 0.0001 |  |  |
> | 2019-11-30 | 48.81 | 0.005776768106 | 0.0000 |  |  |
> | 2019-12-31 | 49.09 | 0.02221665031 | 0.0005 |  |  |
> | 2020-01-31 | 50.19 | 0.0002268363389 | 0.0000 |  |  |
> | 2020-02-29 | 50.20 | 0.02258840128 | 0.0005 |  |  |
> | 2020-03-31 | 51.35 | -0.03587536176 | 0.0013 |  |  |
> | 2020-04-30 | 49.54 | 0.01221091363 | 0.0002 |  |  |
> | 2020-05-31 | 50.15 | 0.001943604222 | 0.0000 |  |  |
> | 2020-06-30 | 50.25 | -0.003450300444 | 0.0000 |  |  |
> | 2020-07-31 | 50.07 | 0.002009463572 | 0.0000 |  |  |
> | 2020-08-31 | 50.18 | -0.02704267411 | 0.0007 |  |  |
> | 2020-09-30 | 48.84 | -0.002341835157 | 0.0000 |  |  |
> | 2020-10-31 | 48.72 | 0.005716926084 | 0.0000 |  |  |
> | 2020-11-30 | 49.00 | 0.02137634643 | 0.0005 |  |  |
> | 2020-12-31 | 50.06 | -0.006513814157 | 0.0000 |  |  |
> | 2021-01-31 | 49.74 | -0.01056877945 | 0.0001 |  |  |
> | 2021-02-28 | 49.21 | -0.00628309412 | 0.0000 |  |  |
> | 2021-03-31 | 48.90 | 0.01351727868 | 0.0002 |  |  |
> | 2021-04-30 | 49.57 | 0.005320663241 | 0.0000 |  |  |
> | 2021-05-31 | 49.83 | -0.006674350816 | 0.0000 |  |  |
> | 2021-06-30 | 49.50 | 0.007898702528 | 0.0001 |  |  |
> | 2021-07-31 | 49.90 | 0.002083748865 | 0.0000 |  |  |
> | 2021-08-31 | 50.00 | 0.01426118153 | 0.0002 |  |  |
> | 2021-09-30 | 50.72 | -0.009081605801 | 0.0001 |  |  |
> | 2021-10-31 | 50.26 | -0.003850661717 | 0.0000 |  |  |
> | 2021-11-30 | 50.07 | -0.004751093363 | 0.0000 |  |  |
> | 2021-12-31 | 49.83 | -0.0197206568 | 0.0004 |  |  |
> | 2022-01-31 | 48.86 | 0.004864749278 | 0.0000 |  |  |
> | 2022-02-28 | 49.09 | 0.00437482536 | 0.0000 |  |  |
> | 2022-03-31 | 49.31 | 0.0007988379181 | 0.0000 |  |  |
> | 2022-04-30 | 49.35 | -0.002550229126 | 0.0000 |  |  |
> | 2022-05-31 | 49.22 | -0.0190479919 | 0.0003 |  |  |
> | 2022-06-30 | 48.29 | -0.005149811173 | 0.0000 |  |  |
> | 2022-07-31 | 48.05 | -0.004060971571 | 0.0000 |  |  |
> | 2022-08-31 | 47.85 | -0.0104819256 | 0.0001 |  |  |
> | 2022-09-30 | 47.35 | -0.001526070714 | 0.0000 |  |  |
> | 2022-10-31 | 47.28 | 0.00637274201 | 0.0000 |  |  |
> | 2022-11-30 | 47.58 | 0.02708094983 | 0.0008 |  |  |
> | 2022-12-31 | 48.89 | 0.003166572976 | 0.0000 |  |  |
> | 2023-01-31 | 49.04 | 0.004325855589 | 0.0000 |  |  |
> | 2023-02-28 | 49.26 | -0.0003127558088 | 0.0000 |  |  |
> | 2023-03-31 | 49.24 | -0.02608144115 | 0.0007 |  |  |
> | 2023-04-30 | 47.97 | 0.0003569447396 | 0.0000 |  |  |
> | 2023-05-31 | 47.99 | 0.001568922389 | 0.0000 |  |  |
> | 2023-06-30 | 48.07 | 0.03514350795 | 0.0013 |  |  |
> | 2023-07-31 | 49.78 | -0.001960250313 | 0.0000 |  |  |
> | 2023-08-31 | 49.69 | 0.004940575564 | 0.0000 |  |  |
> | 2023-09-30 | 49.93 | 0.0002424047734 | 0.0000 |  |  |
> | 2023-10-31 | 49.95 | -0.01560123189 | 0.0002 |  |  |
> | 2023-11-30 | 49.17 | 0.01669477258 | 0.0003 |  |  |
> | 2023-12-31 | 50.00 |  |  |  |  |

## Part b (4 points)

Apply the Black-Scholes formula to calculate the price of the European call option.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote partly in French; their answer as the CIA published it is below.*

Annualized volatility

| S0 | 50 |
|---|---|
| K | 52 |
| T | 0.5 |
| r | 0.03 |
| Div | 0 |
| Annualized volatility | 0.04482070439 |
| d1 | -0.748382018 |
| d2 | -0.780075042 |

Call option price: 0.2052479566

> [!quote]- Original answer (French)
>
> Volatilité annualisée
>
> | S0 | 50 |
> |---|---|
> | K | 52 |
> | T | 0.5 |
> | r | 0.03 |
> | Div | 0 |
> | Volatilité annualisé | 0.04482070439 |
> | d1 | -0.748382018 |
> | d2 | -0.780075042 |
>
> Prix de l'option d'achat: 0.2052479566

## Part c (4 points)

ABC Investments seeks to manage the risk involved in selling a European call option on XYZ Corporation stock. The firm is evaluating two hedging strategies: delta hedging and delta-gamma hedging. The hedge will be adjusted on a monthly basis throughout the life of the option.

Assume that the stock price changes as follows after the option is sold:

- 2023-12-31: \$50
- 2024-01-31: \$53
- 2024-02-29: \$51
- 2024-03-31: \$49
- 2024-04-30: \$52
- 2024-05-31: \$53
- 2024-06-30: \$55

Calculate both the delta and gamma of the option at the beginning (time 0) and at the end of each month until the option expires.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

| Date | S | K | T | r | d1 | Delta | Gamma |
|---|---|---|---|---|---|---|---|
| 2023-12-31 | 50 | 52 | 0.50000 | 0.03 | -0.748382018 | 0.2271148829 | 0.1902643846 |
| 2024-01-31 | 53 | 52 | 0.41667 | 0.03 | 1.10490503 | 0.8653996287 | 0.1413072691 |
| 2024-02-29 | 51 | 52 | 0.33333 | 0.03 | -0.3510137834 | 0.3627890039 | 0.2842280799 |
| 2024-03-31 | 49 | 52 | 0.25000 | 0.03 | -2.305733889 | 0.01056275313 | 0.02545785498 |
| 2024-04-30 | 52 | 52 | 0.16667 | 0.03 | 0.2824032547 | 0.6111828402 | 0.4028893898 |
| 2024-05-31 | 53 | 52 | 0.08333 | 0.03 | 1.67188573 | 0.9527265714 | 0.143805588 |

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The row for June 30, 2024 is missing. At expiry the option is in the money (55 against a strike of 52), so its delta is 1 and its gamma is 0.

## Part d (8 points)

ABC Investments has decided to implement a delta-hedging strategy. The portfolio begins in a delta-neutral position on the option issuance date, with stock positions rebalanced at the end of each month. A \$5 fee is charged for every share traded during the rebalancing process.

Calculate the total hedging cost, which is the sum of the rebalancing costs and the transaction costs, for this delta-hedging strategy.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

| Date | Shares traded | Rebalancing cost | Transaction cost | Total hedging cost |
|---|---|---|---|---|
| 2024-01-31 | -0.6382847459 | -33.82909153 | 3.191423729 | -30.6376678 |
| 2024-02-29 | 0.5026106248 | 25.63314186 | 2.513053124 | 28.14619499 |
| 2024-03-31 | 0.3522262508 | 17.25908629 | 1.761131254 | 19.02021754 |
| 2024-04-30 | -0.6006200871 | -31.23224453 | 3.003100435 | -28.22914409 |
| 2024-05-31 | -0.3415437312 | -18.10181776 | 1.707718656 | -16.3940991 |

*A negative figure indicates that we sold shares, so we made a profit

*A positive figure indicates that we bought shares, so we made a loss

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The signs are reversed. ABC sold the call, so it holds delta shares to hedge it. When delta rises from 0.227 to 0.865 in January, it buys 0.638 shares; it doesn't sell them.
> - With the right signs, the rebalancing costs from January to May are \$33.83, -\$25.63, -\$17.26, \$31.23 and \$18.10, a net cost of \$40.27. The transaction costs, \$5 for each share traded, add \$12.18.
> - The total the question asks for is missing. It is \$52.45 for each call sold, or \$55.28 if the hedge is also topped up to one share at expiry (\$2.60 and a fee of \$0.24).

> [!quote]- Original answer (French)
>
> | Date | Actions échangées | Coût du rééquilibrage | Coût de la transaction | Coût otal couverture |
> |---|---|---|---|---|
> | 2024-01-31 | -0.6382847459 | -33.82909153 | 3.191423729 | -30.6376678 |
> | 2024-02-29 | 0.5026106248 | 25.63314186 | 2.513053124 | 28.14619499 |
> | 2024-03-31 | 0.3522262508 | 17.25908629 | 1.761131254 | 19.02021754 |
> | 2024-04-30 | -0.6006200871 | -31.23224453 | 3.003100435 | -28.22914409 |
> | 2024-05-31 | -0.3415437312 | -18.10181776 | 1.707718656 | -16.3940991 |
>
> *Chiffre négatif indique que nous avons vendu des actions, donc que nous avons fait un profit
>
> *Chiffre positif indique que nous avons acheté des actions, donc que nous avons fait une perte

## Part e (5 points)

One of your colleagues, Tim, suggests that the annualized stock volatility will change to 0.1 over the next 6 months.

**(i)** Calculate the option price under this new assumption using the Black-Scholes formula. Please use the 'CQ2ei' tab in the Excel answer sheet to provide your answer.

**(ii)** Write a memo (maximum 200 words) to the chief actuary addressing the following items. Please use the textbox in Brightspace to provide your answer:

- Discuss the implication of this assumption change on the option price.
- Without performing any additional calculations, discuss how this change in volatility would impact the overall cost of delta hedging.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

**(i)** Revised annualized volatility

| S0 | 50 |
|---|---|
| K | 52 |
| T | 0.5 |
| r | 0.03 |
| Div | 0 |
| Annualized volatility | 0.1 |
| d1 | -0.3071772713 |
| d2 | -0.3778879494 |

Call option price: 0.8974484575

**(ii)**

Hello Chief Actuary,

Following the concerns about the effect of inflation, I performed a sensitivity analysis by adjusting the inflation assumption to compare it with our results using the current assumptions. The annual gross premium currently charged is 1498,69\$ if we use inflation of 3% annually. On the other hand, if inflation turns out to be 5% instead of 3%, the annual gross premiums should be 2617,46\$, which represents an increase of 1118,77\$ (an increase of 74.7%). This represents a very large increase in the premium, and it would generate enormous losses for us if we use inflation of 3% annually but actual inflation is 5% annually. If we have doubts about this very important assumption, since we offer long-term insurance, I suggest increasing inflation to take into account our vulnerability and the risk that this assumption carries.

Please contact me with any questions.

Regards,

[Participant]

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The memo in (ii) is about the inflation assumption of Question 1. It doesn't discuss the option price or the cost of delta hedging.

> [!quote]- Original answer (French)
>
> **(i)** Volatilité annualisée révisée
>
> | S0 | 50 |
> |---|---|
> | K | 52 |
> | T | 0.5 |
> | r | 0.03 |
> | Div | 0 |
> | Volatilité annualisé | 0.1 |
> | d1 | -0.3071772713 |
> | d2 | -0.3778879494 |
>
> Prix de l'option d'achat: 0.8974484575
>
> **(ii)**
>
> Bonjour actuaire en chef,
>
> À la suite des inquiétudes par rapport à l'effet de l'inflation, j'ai fait une analyse de sensibilité en ajustant l'hypothèse d'inflation pour la comparer avec nos résultats utilisant les hypothèses ac-tuelles. La prime brute annuelle qui est présentement chargée est 1498,69\$ si nous utilisons une inflation de 3% annuellement. En revanche, si l'inflation s'avère être 5% au lieu de 3%, les primes brutes annuelles devraient être de 2617,46\$, ce qui représente une hausse de 1118,77\$ (augmen-tation de 74.7%). Cela représente une très grande hausse de la prime et cela nous générerait énor-mément de pertes si nous utilisons une inflation de 3% annuellement, mais que l'inflation réel est 5% annuellement. Si nous avons des doutes sur cette hypothèse très importante puisque nous of-frons une assurance long terme, je suggère d'augmenter l'inflation pour tenir compte de notre vul-nérabilité et du risque que comporte cette hypothèse.
>
> Veuillez me contacter pour toute question.
>
> Cordialement,
>
> [Participant]

*Solution by Actuarial Notes (not yet checked by a person). The memo the CIA published under (ii) answers another question. Its figures are computed from the question's own data, not typed.*

**(ii)**

To: Chief Actuary

From: Actuarial Analyst

Subject: XYZ call option if volatility is higher

**Price.** If annualized volatility is 10% instead of 4.5%, the call is worth about \$0.90 instead of \$0.21. The buyer's loss is limited to the premium, so a wider range of stock prices only adds to the expected payoff. If we sell at the old price, we charge too little.

**Hedging cost.** I expect the total to rise. After selling the call, we buy shares when the price goes up and sell when it goes down, so every rebalancing loses a little. Larger monthly moves make each loss larger. Before fees, the expected cost of the hedge is close to the option's price, which is higher.

The \$5 fees are less certain. Prices move more, but at a higher volatility delta changes less for the same move, so the number of shares traded may change little. The actual cost depends on the path the price takes.

**Recommendation.** We should agree on the volatility assumption before we sell, and consider buying options to offset some of the gamma, since delta hedging doesn't protect us against a change in volatility.
