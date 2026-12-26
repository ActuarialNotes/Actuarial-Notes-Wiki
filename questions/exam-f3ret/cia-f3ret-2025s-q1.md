---
id: "cia-f3ret-2025s-q1"
exam: "Exam F3RET"
topic: "Financial Economics"
learning_objective: "Risk management and financial economics"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Financial+Economics
  - Concepts/Cost+of+Capital
  - Concepts/Enterprise+Risk+Management
  - Concepts/Duration
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us2
  content_hash: sha256:8019f9ab1125c1f09d414fe725f01ad4fd62a6c3974f3cad46dbd5fec15668d9
  sources:
    - "CIA, April 2025 F3RET exam, sample solutions and workbook (zip), sha256:694e6fc1ebae4ad9914b58ae9a7563b59a6298d5924bd04fe4e452aa3567d43d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816706&fid=816707"
    - "CIA, sample solutions workbook, sha256:8f37d50b9fee6e51861e0d6e0026d3e1946fb6b89d23bbd9e3e9fd8fdc776357 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816706&fid=816707#member=F3RET%20Sample%20Solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/cia-f3ret-2025s-q1.md
---

You are the pension actuary in charge of the risk management for a defined benefit pension plan. You have gathered the following information about two stocks:

| Measure | Stock X | Stock Y |
|---|---|---|
| Expected return of the stock | 13% | 9% |
| Beta of the stock | 1 | 1.5 |

Assume that the risk-free rate is 5% and the expected return of the market portfolio is 10% and that you evolve in an economy where the capital asset pricing model (CAPM) holds.

## Part a (1.25 points)

**(i)** (0.5 points) Explain how the beta of a stock is calculated. Please use the Brightspace textbox to provide your answer.

**(ii)** (0.75 points) Interpret the beta of each of the above two stocks. Please use the Brightspace textbox to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)**

The beta of a stock is calculated by dividing the stock's covariance with the market portfolio by the variance of the market portfolio

**(ii)**

Stock X has a beta of one which means that it has the same sensitivity as the market portfolio whereas stock Y has a beat above one which means that its sensitivity to the market is higher than the market portfolio

## Part b (1.25 points)

**(i)** (0.5 points) Calculate the alpha of each of the above two stocks. Please use the attached Excel file – tab Q1bi to provide your answer.

**(ii)** (0.75 points) Interpret the alpha of each of the above two stocks. Please use the Brightspace textbox to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)**

|  |  |  | r_M | 10% |
|---|---|---|---|---|
| b.i. | E® = alpha + rf + beta*(r_M-rf) |  | rf | 5% |
|  |  | E® | Beta | Alpha |
|  | Stock X | 13% | 1 | 3.00% |
|  | Stock Y | 9% | 1.5 | -3.50% |

**(ii)**

Sotck X has an alpha of 3% which means that 3% of the return is attributed to active management of the stock which is a good thing. However, a negative alpha like stock Y means that the active management of the stock lowers the return of the efficient market hypothesis (passive management).

## Part c (0.75 points)

Discuss the meaning of the capital market line (CML) and plot the CML of the above stocks. Please use the Brightspace textbox to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

The capital market line is a graphic representation that combine all portfolios that optimally combine risk-free assets with risky assets of the market portfolio.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The answer gives the meaning of the line but no plot, and it doesn't mention the two stocks. The line starts at the risk-free rate of 5% and passes through the market portfolio, which has an expected return of 10%. Its horizontal axis is total volatility, which the question doesn't give, so neither stock can be placed on it exactly. A single stock normally lies below the line, because part of its volatility can be diversified away. Beta places a stock on a different line, the security market line. There, the CAPM requires 10% for Stock X and 12.5% for Stock Y, against expected returns of 13% and 9%.

## Part d (2 points)

Explain three reasons why the CAPM may not be valid. Please use the Brightspace textbox to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

CAPM is not optimal for the following reasons:

- The risk grows with the time horizon. Since pension plans usually have longer time horizon, growing risk is not optimal for them
- CAPM fails the empirical tests. It cannot recreate the results based on real-life assumptions which is not optimal to use for pension plans
- The returns generated by CAPM are not normally nor lognormally distributed

## Part e (1.25 points)

Consider the historical returns of stock XYZ and the market portfolio as follows:

| Past annual returns | Stock XYZ | Market portfolio |
|---|---|---|
| Year 1 | 5.65% | 8.65% |
| Year 2 | 2.85% | 4.87% |
| Year 3 | -6.54% | -2.58% |

Assume that the current risk-free rate is 3.85% and that you expect the market return for this year to be at 9%.

Use the CAPM model to estimate the expected required return for stock XYZ. Please use the attached Excel file – tab Q1e to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

| r_M | 0.09 |
|---|---|
| rf | 0.0385 |
| covariance | 0.72477733333333300% |
| variance_M | 0.00979519 |

beta: 0.7399318781

E®: 7.66%

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The covariance and the variance are not on the same basis: 0.7248% is the sum of the products of deviations, while 0.0098 is 1.5 times the sum of squared deviations. On one basis, beta is 0.7248 / 0.6530 = 1.11, not 0.74, and the required return is 3.85% + 1.11 × 5.15% = 9.57%, not 7.66%.

## Part f (1.25 points)

Explain why it is important for a defined benefit pension fund to adopt an enterprise risk management framework. Please use the Brightspace textbox to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

It is important for a pension plan to have a risk framework since it addresses how to identify risks, how to asses and prioritize the risks, the responsibilities for managing the risks, the design of response to risks and the monitoring of risks. It helps the plan better control and manage the risks and costs associated with the risks.

## Part g (1.25 points)

You are reviewing the liability-driven investment strategy for the plan, where, instead of using the traditional duration matching approach, you would use the key-rate duration approach.

**(i)** (0.5 points) Explain the difference between key-rate duration matching and traditional duration matching. Please use the Brightspace textbox to provide your answer.

**(ii)** (0.75 points) Describe a scenario where traditional duration matching may not be effective. Please use the Brightspace textbox to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)**

Traditional (i.e. effective) duration only recognizes parallel shifts in the yield curves whereas key rate duration recognizes all non-parallel shifts (i.e. level, steepness, curvature) in the yield curve. Also, key rate duration can identify price sensitivity at each yield curve segment whereas effective can only do so for the whole curve. Another difference is that key rate better reflects the interest rate exposure of the curve than effective.

**(ii)**

Traditional matching might not be effective in the case that the portfolio is invested in bonds with embedded options since embedded options are known to have negative duration at some key rates and have different interest risk profile than plain bonds. Therefore if we only match the effective duration we wont be able to fully immunize because of the key rate durations.
