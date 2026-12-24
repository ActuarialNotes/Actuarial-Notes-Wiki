---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk3
  content_hash: sha256:f8ac174f0292adfdafeddba4df3a6dd8a2b3ba539baf2a64dc6abe41f64a95af
  sources:
    - "CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), Appendix A, plan sponsor and strategic risks, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101"
    - "CAS Exam 7 Spring 2014 examiners' report, Q25, PDF pp. 95-96, sha256:2caeacb1b71970f0958ebaf5a56fb6a822eaa9d16d6d738888a310d19c1339ae — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam7_14-7.pdf"
    - "CAS Exam 7 Spring 2015 examiners' report, Q28, PDF pp. 97-98, sha256:b3ff9352d93b7aeaa7ffe531de52bc928e635bd72fae89247fb310580c99a568 — https://www.casact.org/sites/default/files/2021-03/15-7.pdf"
    - "CAS Exam 7 Spring 2016 examiner's report, Q22, Q27 and Q28, PDF pp. 90-105, sha256:e07f38dd81edc9715ef2528c1861e75c609c85b598b51b723d665cf63b745b84 — https://www.casact.org/sites/default/files/2021-03/16-7.pdf"
    - "CAS Exam 7 Spring 2017 examiner's report, Q24 and Q25, PDF pp. 93-98, sha256:c32697af25fff52e2c5e1e49de12dacd66662b78644bbb28fba827da035c03c4 — https://www.casact.org/sites/default/files/2021-01/17-7.PDF"
    - "Feldblum, Underwriting Cycles and Business Strategies, PCAS 2001, sha256:02e494fce1810157e17d5f634338c6f803d29536b990661173966bd38c90faa1 — https://www.casact.org/sites/default/files/database/proceed_proceed01_01175.pdf"
    - "CIA, Financial Condition Testing (August 27, 2025), Appendix A, section 7, Business volume and mix risk, sha256:a7000684b226d0bc23a50fb6fa1e4193da8ebfa05ea0aea619df186acb3aa3f8 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623006&fid=623007"
    - "CAS Exam 7 Spring 2018 examiner's report, Q24, PDF pp. 106-107, sha256:b5f6e6454919cfb04da8295ac4a70c89af58e770707daa4faf575bdca8a4fa6b — https://www.casact.org/sites/default/files/2021-03/18-7_0.pdf"
    - "CAS Exam 7 Spring 2019 examiner's report, Q21, PDF pp. 93-94, sha256:f6c6d52b71498f5c65eae5da824d1f74f31bf531f5059dcc64f0bfcf7c4b8416 — https://www.casact.org/sites/default/files/2021-03/19-7_0.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Business Risk.md
---

**Business Risk** is the uncertainty in a firm's operating results, and so in its value, that comes from the business it is in and the way it runs it: its markets and competitors, the pricing cycle, its strategy and its operations, before any effect of how it is financed. In [[Enterprise Risk Management|ERM]] it is the overall risk the enterprise faces, which ERM exists to manage as a whole.

A firm's return on equity is its operating return on assets $A$ multiplied by its leverage, so its return on equity is

> $$\text{ROE} = \text{ROA} \times \frac{A}{E}$$

- $\text{ROA}$ is the operating result, underwriting plus investment before financing costs and tax, divided by $A$.
- $E$ is equity.

The standard deviation of its return on equity is therefore

> $$\sigma_{\text{ROE}} = \frac{A}{E}\;\sigma_{\text{ROA}}$$

- $\sigma_{\text{ROA}}$ is the standard deviation of the operating return on assets, which measures business risk.

The multiplier $A/E$ is **financial (leverage) risk**, which converts business risk into risk to shareholders. A P&C insurer's liabilities are mostly loss reserves and unearned premium, so it is highly levered. That is why its premium-to-surplus and reserves-to-surplus ratios are watched ([[Insurance Leverage|insurance leverage]]).

> [!example]- How does this growth plan change shareholders' risk, and what $\sigma_{\text{ROA}}$ would keep it at today's level? {Example}
> An insurer has assets of $\$1{,}000$ million and equity of $\$300$ million, and its operating return on assets has a standard deviation of 3.0%. A growth plan would take assets to $\$1{,}200$ million with equity unchanged.
>
> > [!answer]-
> > - Today $\sigma_{\text{ROE}} = 3.0\% \times 1{,}000/300 = 10.0\%$.
> > - After the growth plan, $\sigma_{\text{ROE}} = 3.0\% \times 1{,}200/300 = 12.0\%$, a fifth higher.
> > - To hold $\sigma_{\text{ROE}}$ at 10.0% with $A/E = 4$, the operating volatility must fall to $10.0\%/4 = 2.5\%$, for example through a reinsurance programme.
> > - Alternatively, new equity of $0.30 \times 1{,}200 - 300 = \$60$ million holds $A/E$ at 3.33.
> > - The choice between the net cost of the reinsurance and the cost of $\$60$ million of capital is a strategic decision made with risk numbers.

## Strategic risk

Broadly, business risk is the total risk to the plan from every source in the [[Risk Taxonomies|taxonomy]]. Narrowly, it is the *strategic* category: competition, shifts in demand, the underwriting cycle, regulatory and political change, reputation, technology, and simply choosing the wrong plan. It includes industry risk, such as overcapacity, competitor risk, such as a rival's predatory pricing, stagnation and damage to the brand. Strategic risk is the risk of choosing the wrong strategy, whereas [[Operational Risk|operational risk]] is the risk of failing to carry out the chosen one. For a P&C insurer the underwriting cycle is the classic case: rates soften under competition until business written in the soft market proves inadequate.

## Strategic risk at a life insurer

A life insurer's strategic risk is mostly about how much it sells, what it sells and through whom. The CIA's guidance on [[FCT|financial condition testing]] names these causes:

| Cause | What it does |
| --- | --- |
| A distributor or a large group client leaves | Sales fall, and fixed costs aren't covered |
| A strong competitor enters | Sales and margins fall |
| The insurer's rating is cut | Sales fall and existing clients lapse |
| A product sells far better than planned | Capital is strained, and service and [[Underwriting|underwriting]] may slip |
| The mix moves, for example from life insurance to annuities | [[Longevity Risk|Longevity risk]] replaces [[Mortality Risk|mortality risk]] |

A poor choice also lasts longer than at a P&C insurer. Many life policies have premiums guaranteed for decades, so the insurer can't reprice them at the next renewal.

> [!example]- What does the loss of a distributor cost this life insurer? {Example}
> The insurer plans to sell $\$40$ million of first-year premium, and prices it so that 45% of the premium covers $\$18$ million of fixed sales and issue costs. A distributor that brings in 45% of the sales leaves. The insurer replaces a third of that volume.
>
> > [!answer]-
> > - The distributor brought in $0.45(40) = \$18$ million, and $\$6$ million is replaced.
> > - Sales fall to $40 - 18 + 6 = \$28$ million.
> > - They cover $0.45(28) = \$12.6$ million of fixed cost, a shortfall of $\$5.4$ million.
> > - Mortality and investments did as expected. The loss comes from depending on one channel.

## Strategic risk of a pension plan

CAPSA's [Guideline No. 10](https://www.capsa-acor.org/Documents/View/2101) describes external and strategic risks as the plan's sensitivity to outside factors. They come from poor strategic decisions, from carrying out a decision badly, or from being slow to respond to change. Its examples include demographics, competition, technology, political stability, a merger, and a new group of members who differ from the existing ones.

A plan depends on its sponsor, so the sponsor's business risk is also a risk to the plan ([[Plan Sponsor Risk]]). The two are worse together when the plan invests in the sponsor's own industry.

> [!example]- How do the sponsor's risk and the plan's risk combine here? {Example}
> A mining company earns $\$50$ million a year in cash. Its pension fund holds $\$80$ million of mining shares. Metal prices fall, the cash falls to $\$12$ million, and the shares lose 40%.
>
> > [!answer]-
> > - The fund loses $0.40 \times 80 = \$32$ million.
> > - If the loss is paid off over 5 years, ignoring interest, the extra contribution is $\$6.4$ million a year.
> > - It takes 53% of the cash left. In a normal year it would take 13%.
> > - The shares could be held just as well by an investor who doesn't depend on metal prices.

## ERM tools and business strategy

Some risks *are* the business. Underwriting risk is what the insurer is paid to take, and ERM's job is to take it efficiently and exploit it. Others are incidental, like most operational risk, and should simply be reduced. ERM's contribution is to see them together, so that strategy is chosen with its risk known.

ERM tools change business risk, and therefore strategy. [[Reinsurance]], hedging and diversification lower $\sigma_{\text{ROA}}$, and more capital lowers $A/E$. Either creates room to grow, to hold price, or to take a risk the firm could not previously afford. Each has a cost and may create another risk: reinsurance swaps insurance risk for [[Credit Risk|credit risk]]. The tools are described under [[Risk Mitigation|risk mitigation]], and their use in planning under [[Business Strategy|business strategy]].

## Managing the underwriting cycle

The [[Underwriting Cycle|underwriting cycle]] is the strategic risk a P&C insurer lives with most visibly. Feldblum traces it to competition rather than to ratemaking. An insurer's capacity is limited only by financial and psychological constraints, not by plant and equipment, so supply expands quickly when profits look good.

The naive strategy is to **maintain market share**: the firm keeps its premium volume, or its plan target, constant through the cycle by cutting prices or loosening terms so as not to lose customers. In a soft market that means writing more business at inadequate rates, and the losses only show when that business develops. Feldblum finds that following rates downward is no remedy. At the bottom of the cycle prices cascade to well below marginal cost, and he cites Best's finding that about 81% of insolvencies occurred in companies growing outside industry norms.

The better strategies are these:

1. **Agency theory.** Managers are the agents of the owners, and the two can want different things. The goal of agency theory is to align management's interests with the owners'. An incentive plan paid on top-line growth and the calendar-year combined ratio rewards aggressive growth and underpricing, while the cost, adverse development in long-tailed lines, falls on the owners years later.
2. **Intellectual property.** A firm's franchise value lies mostly in its underwriting and actuarial talent, systems, data and models, reputation and market relationships. Keep investing in them through a soft market, so that the firm can write again when prices recover.
3. **Underwriter incentives.** Tie incentives to the portfolio's profitability goals rather than to growth alone, so that an underwriter is not penalized for writing less when market prices are inadequate.
4. **Owner education.** Owners need to understand that a soft market brings lower premium volume and a higher expense ratio, so that they do not push management to cut prices to win back share.
5. **Avoiding overreaction.** A firm that shrinks in the soft market keeps the surplus to write aggressively at higher prices when the market hardens.

The asset mix can also be tilted against the cycle to smooth earnings. In a soft market, when underwriting income is weak, the insurer takes more investment risk for higher yield in equities, high-yield bonds and taxable bonds. In a hard market, when underwriting profit is high, it moves toward conservative, lower-yield assets such as Treasuries. Tax-exempt municipal bonds pay lower interest than comparable taxable securities because their interest is excluded from federal gross income, so they are worth most to an insurer with hard-market underwriting profit to shelter. The price of the strategy is more asset risk in the soft-market years.

## Modelling the underwriting cycle

There are three approaches to modelling the cycle.

**Soft approaches** rest on judgment. In the **Delphi method**, experts answer a questionnaire, see the combined answers, and revise their own or explain why they disagree, until they reach a consensus. In **competitor analysis**, information from trade publications, rate filings, agents and financial statements is combined to see whether an unusually large number of competitors look financially distressed, or unusually profitable, which signals a turn in the cycle. **Scenario testing** writes out descriptions of possible future states of the insurance environment, to prepare management to think through its responses.

**Technical approaches** are time-series models of an industry measure such as the combined ratio. An **autoregressive model** of order $n$ projects the ratio from its last $n$ values, usually two or three, plus a random disturbance. In the **general factor model**, a latent market factor $Z_t$ follows its own autoregression, which is

> $$Z_t = a + b\,Z_{t-1} + \sigma\,\varepsilon_t$$

- $b$ sets how persistent the latent factor is.
- $\varepsilon_t$ is a standard normal disturbance and $\sigma$ its scale.

The observed combined ratio $X_t$ depends on its gap from the factor's previous value. It is

> $$X_t = d + c\,(Z_{t-1} - X_{t-1}) + \tau\,\delta_t$$

- $c$ sets how strongly the combined ratio responds to that gap.
- $\delta_t$ is a standard normal disturbance and $\tau$ its scale.

**Behavioral (econometric) approaches** are the middle ground. Individual components of the process, namely capital, the supply of insurance, the demand for it and profit flows, are built on economic and behavioral theory, and their interactions determine the equilibrium price and quantity. Like a soft approach, an econometric model builds in the structural and human factors behind the cycle and needs a large quantity and variety of data. Like a technical model, it uses mathematical formalism and can be tested for statistical validity.

In the behavioral model, profits and capital infusions raise industry capital, and losses, shocks and exits lower it. More capital means more capacity, so the supply curve shifts out. Customers who value a lower probability of default also demand more from better-capitalized insurers, so demand shifts out too. Varying the key inputs (capital, shock events, inflation, capital flows) and re-solving for where the curves cross traces out the price path and its turns. When both curves shift, the effect on one of price or quantity can typically be determined but not on both. After an industry-wide capital infusion moves both curves out, the equilibrium quantity rises, while the equilibrium price may rise or fall depending on the relative size of the two shifts.

## Planning: the bridging model and scenario planning

In the **bridging model**, the plan loss ratio for the coming year and the expected loss ratios of recent immature years are projected from the loss ratios of older, mature years, adjusted for loss cost trend and rate level changes since. For one mature year the bridged expected loss ratio is

> $$\text{ELR} = \frac{\text{LR}_{\text{mature}} \times (1 + t)^n}{\prod_j (1 + r_j)}$$

- $\text{LR}_{\text{mature}}$ is the mature year's loss ratio.
- $t$ is the annual loss cost trend and $n$ the number of years bridged.
- $r_j$ is the rate change in year $j$ since the mature year.

The results are the expected loss ratios in a [[Bornhuetter-Ferguson Method|Bornhuetter-Ferguson]] estimate for the recent years. The model's operational problem is **autocorrelation**. Every recent year inherits the older years' estimates, so an optimistic old loss ratio makes the plan optimistic, and a deterioration in the older years, discovered late, carries into the plan and the recent years' reserves at once.

> [!example]- What does this bridge give for 2023, before and after accident year 2021 develops to 70%? {Example}
> An insurer's accident year 2021 has matured at a 64% loss ratio. Loss costs trend at 5% a year, and rates rose 3% in 2022 and 2% in 2023.
>
> > [!answer]-
> > - The bridge factor is $1.05^2/(1.03 \times 1.02) = 1.0494$.
> > - The 2023 expected loss ratio is $0.64 \times 1.0494 = 67.2\%$.
> > - After 2021 develops to 70%, it is $0.70 \times 1.0494 = 73.5\%$.
> > - Six points of development in the old year become 6.3 points of plan loss ratio, and the same shift reaches every other year bridged from 2021 and its Bornhuetter-Ferguson reserve.

A single, unilateral plan has two drawbacks. Underwriters pressured to "make plan" when conditions worsen may write business at inadequate prices. Organizational inertia, management's reluctance to revise the plan's loss ratios when actual results deviate, lets booked losses drift from reality, because optimistic plan loss ratios feed into reserving through the Bornhuetter-Ferguson method.

**Scenario planning** replaces it in three steps:

1. Define a set of plausible future scenarios for the market, possibly with likelihoods.
2. Agree in advance, for each scenario, on action plans and targets, such as premium volume and loss ratio by line, in enough detail to implement.
3. Monitor the environment and put into effect the plan of the scenario that emerges.

Because the responses were agreed beforehand, management can act quickly rather than devise a strategy on the fly. Because the alternative plans and incentives are already sanctioned, the pressure to make plan and the organizational inertia both fall away.

> [!trap] Holding volume in a soft market
> Keeping premium volume constant through a soft market means cutting price to keep customers, and the losses on that business show only years later when it develops. Shrinking in the soft market keeps the surplus to grow when prices harden.
