---
id: "cia-f1ret-2025s-q2"
exam: "Exam F1RET"
topic: "Actuarial Assumptions"
learning_objective: "Professionalism and standards of practice relative to plan funding"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Actuarial+Assumptions
  - Concepts/Going-Concern+Valuation
  - Concepts/Economic+Scenario+Generator
  - Concepts/Real+Estate
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret-b
  content_hash: sha256:a596197923bf47f40e8f61fca4db813c3d33259ef6e27b6e2a129a8d71da996b
  sources:
    - "CIA, Exam FCIA-1: Retirement benefits, June 2025, exam booklet, Q2, sha256:dcd42a5b3a9a579c1dfe8d0ea3d587de4a49f456f243a48b6f85abca0375666f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Exam.pdf"
    - "CIA, F1RET June 2025 sample solutions (workbook), Q2aii, sha256:ed77c186cc64f927cb7e4dad6990fbefe3b575db43d08686ea7184cc29b70587 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=F1RET%20Sample%20Solutions.xlsx"
    - "CIA, F1RET June 2025 sample solutions (written), Q2, sha256:9b6c91da2f740eb055b28ead784655add280dd8679e67b080464725c207dbae0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Sample%20Solutions.pdf"
    - "Society of Actuaries, Economic Scenario Generators: A Practical Guide (2016), pp. 19, 55-56 and 83-85, sha256:48299317cc405120ddcde6f3823eb2d290dd29ae94974b5e721b80581e4f95dd — https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2016-economic-scenario-generators.pdf"
    - "CIA, Educational Note 220174, Setting the Accounting Discount Rate Assumption (December 2020), section 2, sha256:12b0446427564068f323022ae99bf37f14c86b40e35b3826b13e68ece8577cca — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35779&fid=15959"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/cia-f1ret-2025s-q2.md
---

You are the pension consultant of an Ontario-based pension plan. The statement of investment policy and procedures (SIPP) of this plan stipulates the target asset mix and the long-term risk premium per asset class as follows:

| Table 1: The target asset classes: Target allocation and annual risk premium Target asset mix in the SIPP | Asset allocation | Long-term annual risk premium over the long-term Canadian government bond |
|---|---|---|
| Cash equivalent | 4.00% | -0.75% |
| Canadian bonds (Universe) | 17.00% | 0.25% |
| Canadian bonds (long-term diversified) | 25.00% | 0.85% |
| Canadian equities | 30.00% | 3.50% |
| International equities | 12.00% | 3.50% |
| Alternative assets | 12.00% | 4.60% |

As the actuary for the plan sponsor of this plan, you have estimated the following investment-related items:

| Table 2: Investment-related items | |
|---|---|
| The expected annual return of the long- term Canadian government bonds | 2.50% |
| The estimated annual allowance for investment expenses | 0.25% |
| The estimated annual diversification benefits due to the SIPP asset mix | 0.60% |

## Part a (1.5 points)

**(i)** (0.75 points) Given the available information, recommend a method for estimating the best-estimate discount rate assumption for the going concern valuation, and justify your answer. Please use the textbox in Brightspace to provide your answer.

**(ii)** (0.75 points) Estimate the best-estimate discount rate assumption for the going concern valuation using the method recommended in (a) i). Please use the "F1RET Q2aii" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

**(i)** The building block approach would be the most suitable method.

Here is why:

- The discount rate is the sum/the impact of the following components:

Combine the expected return of each asset class

Adjust to reflect the diversification/correlation of returns between asset classes Adjust to reflect the investment management expenses in these asset classes Adjust for any active adjustment of the portfolio among these asset classes

The market-based approach cannot work. Here is why:

- The example gives us no information on a fixed income portfolio - There is no information on a portfolio covering the obligations for the pension benefits

- There is no information on a reference portfolio

**(ii)**

| Expected return | 0.02247 |
|---|---|
| + diversification | 0.60% |
| -investment management expenses | -0.25% |
| + expected return on LT bonds | 2.50% |

Best estimate of the rate: 5.10%

> [!quote]- Original answer (French)
>
> **(i)** L'approche modulaire serait la méthode la plus adaptée.
>
> Voici pourquoi :
>
> - Le taux d'actualisation est la somme/l'impact des composantes suivantes :
>
> Combiner le rendement attendu de chaque catégorie d'actifs
>
> Ajuster pour tenir compte de la diversification/corrélation des rendements entre catégories d'actifs Ajuster pour tenir compte des frais de gestion des placements dans ces catégories d'actifs Ajuster pour tout ajustement actif du portefeuille parmi ces catégories d'actifs
>
> L'approche axée sur le marché ne peut fonctionner. Voici pourquoi :
>
> - L'exemple ne nous donne pas d'informations sur un portefeuille à revenus fixes - Il n'y a pas d'informations sur un portefeuille couvrant les engagements liés aux prestations de retraite
>
> - Il n'y a pas d'informations sur un portefeuille de référence
>
> **(ii)**
>
> | Rendement attendu | 0.02247 |
> |---|---|
> | + diversification | 0.60% |
> | -frais de gestion de placement | -0.25% |
> | + rendement attendu de oblig LT | 2.50% |
>
> Meilleur estimation du taux: 5.10%

## Part b (1 point)

You plan to use an economic scenario generator (ESG) model to project the pension deficit for another Ontario-based client, which manages a risk-shared pension plan. This pension plan invests in corporate bonds, equity and some financial derivatives. The ESG vendor is now suggesting that there are two possible calibrations to the ESG depending on the valuation objective of the user, namely market calibration and the equilibrium calibration.

Please use the textboxes in Brightspace to provide your answers to the following questions:

Compare and contrast these two types of ESG calibration models.

### Explanation

No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part.*

An ESG has a set of parameters, and calibrating it means choosing them to meet a target. The two calibrations use different targets, so they answer different questions. The SOA's guide calls them *market-consistent* and *real-world*. A real-world calibration built around long-term steady-state levels is what the vendor calls the equilibrium calibration.

| | Market calibration | Equilibrium calibration |
|---|---|---|
| Target | Prices seen in the market on the calibration date, such as the yield curve and traded derivatives | Long-term steady-state levels, volatilities and correlations, set from history and judgment |
| Question it answers | What is this cash flow or guarantee worth today? | How might the economy and the plan's deficit develop over the coming years? |
| Expected returns | Risk-neutral, so there is no reward for risk | Include risk premiums, such as the extra return expected on equity |
| Judgment | Less: the model is checked by how well it reproduces market prices | More: someone must choose the long-term levels and how fast the variables return to them |
| Changes over time | Changes with the date and with the instruments chosen | More stable from one valuation to the next |
| Weakness | Its scenarios don't give realistic probabilities, and prices may be scarce or distorted | It may not reproduce today's prices, and it can rest on a wrong long-term view |

**What they share.** Both use the same types of model for interest rates, credit spreads, equity and inflation. Both need the variables to move together in a sensible way, and both must be validated against their own targets.

**For this client.** Projecting the pension deficit is a real-world question, so the equilibrium calibration fits it. The derivatives need a market calibration to be valued. If the projection has to revalue them in future years, the ESG must be able to do both.

Sources: [Society of Actuaries, Economic Scenario Generators: A Practical Guide (2016)](https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2016-economic-scenario-generators.pdf), section 1.1 (p. 19) and section 5.1 (pp. 55-56).

## Part c (1.5 points)

Recommend the ESG calibration model that is most appropriate for each of the valuations below and justify your answer.

**(i)** (0.5 points) For funding purposes

**(ii)** (0.5 points) For solvency purposes

**(iii)** (0.5 points) For accounting purposes

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** Funding purposes: The equilibrium ESG can be used for the going-concern valuation. The actuarial value of the liabilities is sought, rather than the market value (MV).

**(ii)** Solvency purposes : The MV of these assets are available. The market calibration must be used to value the liabilities.

**(iii)** Accounting purposes: The PV of future cash flows can be used in the accounting valuation of all assets. Therefore, the equilibrium ESG can also be used.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - In (iii), the market calibration fits an accounting valuation better than the equilibrium one. Accounting standards generally set the discount rate from the market yields of high-quality corporate bonds on the measurement date ([CIA Educational Note 220174](https://www.cia-ica.ca/publications/220174e/), section 2), so the liability follows the market on that date.

## Part d (2 points)

The sponsor has clarified that the DB pension plan has been closed to new entrants for the last 10 years. The plan sponsor is deciding whether to allocate a portion of the plan's asset holdings into direct property investment.

**(i)** (1 point) Discuss two advantages and two disadvantages of direct property investment.

**(ii)** (1 point) Explain how the fact that the plan is closed to new entrants may influence the plan sponsor's investment decision above.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** Advantages of investing into direct property:

Direct property income has a lower correlation to the traditional asset mix of bonds and equity Direct property investment has a lower volatility of returns

Disadvantages of investing into direct property:

The direct property investment poses liquidity challenges

The investment requires a larger fund size than otherwise

**(ii)** The fact that the plan is closed to new entrant will impact the decision of the plan sponsor of investing into direct property because typically, the average age of closed plan is higher than open plan and since people are getting older, the plan will need to have sufficient liquidity to pay the benefits to members. IF the invest in direct property, they might have challenge with liquidity and not have sufficient liquid asset to pay the benefits promised.
