---
id: "cia-f3gb-2025s-q7"
exam: "Exam F3GB"
topic: "Interest-Crediting Rate"
learning_objective: "Asset and liability management"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Interest-Crediting+Rate
  - Concepts/Refund+Accounting
  - Concepts/IFRS+17+Discount+Rates
points: 7.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk2-f3gb
  content_hash: sha256:928d7f6dc07fb856501898b5260f4ecd5ecdbd30ed07af69a96156c585fa1464
  sources:
    - "CIA, Exam FCIA-3: Group benefits, April 2025, paper and sample solutions, sha256:4f1438f490f36b480c9c9d70dd74a18d7bfcc886d8ac1fcd0db20fd4c2d2a20d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427"
    - "Commission Regulation (EU) 2021/2036, IFRS 17 Insurance Contracts, paragraphs B81 to B85, sha256:995b5958e0229e3609fe5e2e0841d54f46dc17deed81af2cc8ce2f207b4ad78a — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3gb/cia-f3gb-2025s-q7.md
---

You work in the group valuation department at Gamma Insurance (Gamma), a large Canadian insurance company. Gamma is currently negotiating the annual renewal with one of its large clients, Delta Co. (Delta). Delta's coverage consists of health and dental, life and disability insurance. Delta has had a refund arrangement with Gamma for several years.

Historically, Gamma has used its own termination rate table (based on its entire block of business) in Delta's disabled life reserve model for both policyholder and statutory valuation bases. However, during these renewal negotiations, Delta has requested that the policyholder termination assumptions be updated to Delta's termination experience, given that the experience on its long-term disability (LTD) block of business is becoming increasingly credible.

You are an actuary in the group pricing department for Gamma. As stated in question 6, Gamma is negotiating its policy renewal with Delta, a large refund client. As part of the renewal process, you have been asked to review Delta's negotiated crediting interest rate.

## Part a (1.5 points)

In the Brightspace textbox, identify three items in a refund accounting statement (financial report) that would contribute to generating investment income for Gamma. Briefly explain how these items would generate investment income.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

The CSR held would generate investment income since Gamma holds these funds as a margin to pay future claims if experience is worse than expected. This reserve is held and can be invested. Similarly, any IBNR reserves held by the carrier to pay any potential claims that have been incurred but not yet reported would generate investment income as well. Finally, the DLR held by the insurer would also generate investment income, since it is needed to pay all future benefits of those members who are already disabled.

## Part b (2 points)

You are given the following 2024 year-end refund statement for Delta:

| Line item | 2024 policy year value (\$) |
|---|---|
| Premium | 150,000,000 |
| Expenses, excluding claims | -7,500,000 |
| Claims | -135,000,000 |
| Disabled life reserve at 24/01/01 | 62,600,000 |
| Disabled life reserve at 24/12/31 | 60,000,000 |
| Incurred but not reported reserve at 24/01/01 | 47,500,000 |
| Incurred but not reported reserve at 24/12/31 | 52,500,000 |
| Claims fluctuation reserve at 24/01/01 | 37,500,000 |
| Other policyholder amounts on deposit at 24/01/01 | 20,000,000 |

Assume the following:

- The claims fluctuation reserve is fully funded at the beginning of the year.
- The "other policyholder amounts on deposit" (which may also be referred to as a refund deposit account or surplus account) in the table above reflect the prior year's experience.

Last year's crediting interest rate in Delta's policy ended up being 2%, which was based on the floating 12-month Government of Canada treasury bill rate (i.e., interest was credited according to the actual interest rate of a 12-month Government of Canada treasury bill).

There was a significant market correction in 2024, which negatively impacted Gamma's investment results. Asset and Liability Management (ALM) has sent you the following table summarizing the investment performance for the group portfolio of assets:

| Asset class | Weight | 2024 return |
|---|---|---|
| Bonds | 65% | 0.3% |
| Real estate | 15% | 2% |
| Equities | 10% | -3% |
| Treasury bills (short-term cash) | 10% | 2% |

Assume that there is no segmentation within the group portfolio.

Also make the following simplifying assumptions for calculation purposes:

- No interest is credited on cash flows.
- You can ignore reserve movement during the year.

**(i)** (1 point) In the attached Excel file, estimate the gain or loss in 2024 of this provision from Gamma's perspective.

**(ii)** (1 point) In the Brightspace textbox, explain how the interest crediting provision in Delta's refund policy led to this financial result for Gamma.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)**

| Premium | 150,000,000 | Invested \$ | 167,600,000 |
|---|---|---|---|
| Expenses, excluding claims | -7,500,000 |  |  |
| Claims | -135,000,000 |  |  |
| Change in DLR | 2,600,000 |  |  |
| Change in IBNR | -5,000,000 |  |  |
| CSR | 37,500,000 |  |  |
| Other policyholder amounts on deposit at 24/01/01 | 20,000,000 |  |  |
| Investment Income | 662,020 |  |  |
| Interest Credited to PH | -3,352,000 |  |  |
| G/L on Interest crediting provision | -2,689,980 |  |  |

**(ii)**

Under their agreement, Gamma has to credit the policyholder with 2% interest on all amounts that are held by them on behalf of the policyholder. Since the investment returns were a lot lower than expected (2%), there was a loss on the interest crediting provision.

## Part c (2 points)

The manager of underwriting at Gamma forwards you the following email they received from the representative at Delta:

Subject: Proposal to hold our own medical claim reserves

Dear Manager,

We would like to discuss the option to manage our own medical claim reserves to help us with cash-flow and liquidity challenges that we are having within the business. However, I don't know how this would impact our agreement. Would you be open to this discussion?

In the Brightspace textbox, explain how such a change would impact:

**(i)** (1 point) The pricing of the policy.

**(ii)** (0.5 points) The investment income and market risk from Gamma's perspective.

**(iii)** (0.5 points) The investment income and market risk from Delta's perspective.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

**(i)**

If Delta manages its own reserves, the premiums paid will obviously be lower, because Gamma will not need to include the reserves component in the pricing formula. However, Delta will have to pay any terminal premium when the contract terminates if the contract is in a deficit position, which can be risky.

**(ii)**

From Gamma's perspective, market risk will be reduced, because Gamma will not be exposed to the risk of the return credited on the reserves.

**(iii)**

From Delta's perspective, it will be exposed to a risk of return on the assets backing the reserve that it will hold.

> [!quote]- Original answer (French)
>
> **(i)**
>
> Si Delta gère ses propres réserves, les primes payées seront évidemment plus basses, car Gamma n'aura pas besoin d'inclure la composante des réserves dans la formule de tarification. Toutefois, Delta devra payer toute prime terminale au moment de la terminaison du contrat si le contrat est en situation de déficit, ce qui peut être risqué.
>
> **(ii)**
>
> Du point de vue de Gamma, le risque de marché sera atténué, car Gamma ne sera pas exposé au risque de rendement crédité sur les réserves.
>
> **(iii)**
>
> Du point de vue de Delta, il sera exposé à un risque de rendement sur les actifs appuyant la réserve qu'il conservera.

## Part d (2 points)

Following 2024's poor investment results, as outlined above, Gamma's chief financial officer sent an email stating that one of the key objectives in Gamma's five-year strategic plan is to enhance investment income. At the lunch table, your colleague in asset-liability management (ALM) makes the following statement:

I heard our assistant vice-president talking on the phone earlier this morning, and she said that we will likely have to take on more credit risk exposure to increase our returns.

Assuming that Gamma uses its own asset portfolio as its reference portfolio, compare the impact of adding credit spread to Gamma's portfolio on the development of its IFRS 17 discount rate curve under a top-down versus bottom-up approach. Use the Brightspace textbox to provide your response.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

The top-down approach consists of determining the appropriate discount rates for insurance contracts based on a yield curve that reflects the current market rates of return implicit in a fair value measure-ment of a reference portfolio of assets adjusted for factors not relevant to the insurance con-tract. Therefore, If using the top-down approach via a replicating corporate bond portfolio, widening spreads increase the yield, thereby raising the discount rate.

The bottom-up approach consists of determining discount rates by adjusting a liquid risk-free yield curve to reflect the difference between the liquidity characteristics of the financial instruments that un-derlie the rates observed in the market and the liquidity characteristics of the insurance contracts. The effect will not be affected because the risk-free yield curve reflect the change.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - Under the top-down approach, the part of a bond's spread that pays for credit risk is taken out of the reference portfolio's yield (IFRS 17, paragraphs B81, B83 and B85). Taking on more credit risk raises the discount rate only by the part of the added spread that is not for credit risk, such as illiquidity.
> - The bottom-up curve is a liquid risk-free curve adjusted for the liquidity of the insurance contracts (paragraph B80). It does not change because it does not depend on the assets Gamma holds.
