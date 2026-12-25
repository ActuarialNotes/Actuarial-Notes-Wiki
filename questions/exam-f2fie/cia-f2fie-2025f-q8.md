---
id: "cia-f2fie-2025f-q8"
exam: "Exam F2FIE"
topic: "Two-Factor Gaussian Model"
learning_objective: "Advanced option pricing"
difficulty: hard
type: multi-part
year: 2025
session: Fall
wiki_link:
  - Concepts/Two-Factor+Gaussian+Model
  - Concepts/Interest+Rate+Model
  - Concepts/European+Option
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:d67b621a85116947ab9163415a3e4388ff39d538381aa28ebae8a48d399e887c
  sources:
    - "CIA, Exam F2FIE, Fall 2025: exam paper p.14-15; sample solutions p.13; sample solutions workbook, sha256:f1c3f0c544d147c2e64ca20247bf091aa5833eb51084bac81ec8f069178e2afb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837781&fid=837782"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-f2fie/cia-f2fie-2025f-q8.md
---

GHI Life is conducting a review of its interest rate risk management framework as part of its long-term asset-liability management strategy. The treasury team is requested to model the evolution of interest rates to support accurate pricing of option derivatives used in risk management.

Historical analyses of Canadian yield curves show that their variability is largely driven by three key factors: level, slope and curvature. GHI Life recognizes the limitations of its current one-factor short-rate model (Vasicek), which cannot adequately capture the realistic dynamics of the yield curve. To address this shortcoming, the treasury team is evaluating a transition to a two-factor short-rate framework. You have reviewed the team's interest rate model and suggested using a two-factor additive Gaussian (G2++) model for this case.

Here is the instantaneous-short-rate process of the G2++:

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2fie-2025f-q8-1.png)

where:

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2fie-2025f-q8-2.png)

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2fie-2025f-q8-3.png)

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2fie-2025f-q8-4.png)

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2fie-2025f-q8-5.png)

## Part a (1 point)

Explain the motivation for using two-factor short-rate models over one-factor models for life insurance liabilities. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

The big advantage of using 2 factor models over one factor models is that these models can capture slope/curvature changes in the yield curve (as they do not just assume that yields of different maturities are perfectly correlated, which is what happens in the case of 1 factor interest rate models).

## Part b (1 point)

Explain how the G2++ model can fit the initial term structure of interest rates observed in the market. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

The G2++ model cna be used to fit short rates that are observed in the market via its use of its time varying parameter, ϕ(t).

## Part c (1 point)

Compare the two-factor additive Cox-Ingersoll-Ross (CIR2++) model to the G2++ model in terms of analytical tractability. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

The CIR2++ model has its analytical tractability destroyed when the correlation between the 2 weiner processes are anything other than 0, which is not the case for the G2++ model.

## Part d (3 points)

As part of this transition, the team aims to strengthen its understanding of European option pricing on zero-coupon bonds within the G2++ framework, in order to develop more effective hedging strategies and enhance risk management capabilities.

Your associate has calibrated the market data to the G2++ model and developed the following parameters:

![Table, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2fie-2025f-q8-6.png)

| | Price |
|---|---|
| Zero-coupon bond price at time 1 | 0.9615 |
| Zero-coupon bond price at time 4 | 0.8763 |

Where $f^{M}$(0,T) is the instantaneous forward rate at time 0 for a maturity T.

Calculate the risk-neutral probability of negative rates at time 0 under the G2++ model. Show all work. Please use the "F2FIE Q8d" tab in the Excel answer sheet to provide your answer.

| Parameters | Values |
|---|---|
| Mean reversion rate (a) | 0.0800 |
| Mean reversion rate (b) | 0.0300 |
| Volatility (σ) | 0.0150 |
| Volatility (η) | 0.0120 |
| Correlation (ρ) | -0.4000 |
| fM(0,T ) | 0.0393 |

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

| a | b | σ | n | p |
|---|---|---|---|---|
| 0.0300 | 0.0150 | 0.0120 | -0.4000 | 0.0393 |

| t | fM(0,0.5) | 1-(e^-at) | 1-(e^-bt) | (n^2)/(2b^2) | p*σ*n/(ab) | σ^2/(2a^2) | (1-(e^-at))^2 | (1-(e^-bt))^2 | mu | σ^2/2a | n^2/2b | 2*p*σ*n/(a+b) | 1-(e^-2at) | 1-(e^-2bt) | 1-(e^-(a+b)t) | variance | standard deviation | probability of negative rates |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 0.0000 | 0.02955446645 | 0.0148880604 | 355.5555556 | -0.4192 | 0.08 | 0.0008734664872 | 0.0002216543424 | 0.07869585853 | 0.0024 | 5.333333333 | -0.008384 | 0.05823546642 | 0.02955446645 | 0.04400251817 | 0.1573946691 | 0.39672997 | 0.4213812108 |

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The parameters are entered one column to the left: *a* is 0.08, but the first table shows 0.03 (the value of *b*) under *a*, 0.0150 under *b*, and so on. The forward rate is then taken as zero. The method is right.
> - With the parameters in their own columns and *t* = 1, the mean of the short rate is 3.94%, its standard deviation is 1.45%, and the probability of a negative rate is N(-2.711) = 0.34%, not 42.14%.

## Part e (2 points)

Calculate the price of a European call option with a maturity of 1 year and a strike of 0.9, written on a zero-coupon bond with a unit face value and a maturity of 4 years at time 0. Show all work. Please use the "F2FIE Q8e" tab in the Excel answer sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

|  | P(t,T) => Opt Mat | P(t,S) => Bond Mat |
|---|---|---|
| a | 0.0800 | 0.08 |
| b | 0.0300 | 0.03 |
| sigma | 0.0150 | 0.015 |
| eta | 0.0120 | 0.012 |
| rho | -0.4000 | -0.4 |
| t | 0.0000 | 0 |
| T , S | 1 | 4 |
| P^M(0,t) | 1 | 1 |
| P^M(0,T), P^M(0,S) | 0.9615 | 0.8763 |
| K | 0.9 |  |

| r(t) = x(t) + y(t) + phi(t) |  |  |
|---|---|---|
| x(t) | 0 | 0 |
| y(t) | 0 | 0 |

| T-t , S-t | 1 | 4 |
|---|---|---|
| M(t,T) | 0 | 0 |
| V(t,T) | 0.00715% | 0.39978% |
| V(0,t) | 0.00000% | 0.00000% |
| V(0,T) | 0.00715% | 0.39978% |
| A(t,T) | 0 | 0 |
| P(t,T) , P(t,S) | 0.9615 | 0.8763 |

| Option Price Calc |  |
|---|---|
| S-T | 3 |
| T-t | 1 |
| SIGMA^2 | 0.001586057482 |
| SIGMA | 0.03982533718 |

ZBC Price: 0.0199935942
