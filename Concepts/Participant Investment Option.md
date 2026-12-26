---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:2fb72074b45c997e72ace7c0355bedc66fbd1e12052735ad5d5e66d83e2074e8
  sources:
    - "29 CFR 2550.404c-1, sha256:14eda8949b254a3cbefa1895a71621c17736b60c5874e9263ae7dc1c371238c9 — https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-29?chapter=XXV&subchapter=F&part=2550&section=2550.404c-1"
    - "29 CFR 2550.404c-5, sha256:ed6f1cb279cc334918b790aab154214629f1ae1ba365f937dab39852ef1ac4f7 — https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-29?chapter=XXV&subchapter=F&part=2550&section=2550.404c-5"
    - "CAPSA Guideline No. 3, Guideline for Capital Accumulation Plans (September 2024), ss. 2.2, 5.2.2, 6.4, sha256:d500b957b6d72fe0f642830f47845e58e50694e3b8907fcc0a7f863e622fee3b — https://www.capsa-acor.org/Documents/View/2099"
    - "SOA RET 101 March 2026 model solutions, Q1, sha256:8c81cfcf5e69d2e634aa675b85798ee3a843c5711a5be1471bd9e11100467c73 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-ret101-solutions.pdf"
    - "Exam RET 101 curated past exam solutions, RETDAC/U Fall 2020 Q1, sha256:065244d9931f92b2dc85abcee42ac152ea0a9bfda478be480e5ce8f6f4191511 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Participant Investment Option.md
---

A **Participant Investment Option** is one of the funds or other investments that a [[Defined Contribution Plan|defined contribution plan]] or [[Savings Plan|savings plan]] lets a member choose for the money in their account. The [[Plan Sponsor|sponsor]] or administrator picks the menu, each member chooses from it, and the member bears the investment result.

The menu usually combines these types:

| Option | Role |
| :--- | :--- |
| Single asset class funds | Members build their own mix of equities, bonds and cash. |
| Balanced or target-risk fund | One diversified fund holds a fixed level of risk, chosen for the membership as a whole or by risk tolerance. |
| Target-date fund | One diversified fund lowers its risk as a stated retirement year approaches. |
| Guaranteed options | Guaranteed investment certificates or annuity contracts give a known return or income. |
| Employer securities | Members hold the employer's own shares, which ties their savings to the same company as their job. |

> [!example]- How much does the choice of option matter to this member? {Example}
> A member contributes $\$6{,}000$ at the end of each year for 30 years. Compare a guaranteed option earning 3% a year with a balanced fund earning 6%, both after fees, and then find the effect of an extra 0.5% a year in fees on the balanced fund.
>
> > [!answer]-
> > - At 3% the account reaches $6{,}000\,(1.03^{30} - 1)/0.03 = \$285{,}452$.
> > - At 6% it reaches $6{,}000\,(1.06^{30} - 1)/0.06 = \$474{,}349$, about 66% more, although a balanced fund's return is not certain.
> > - With the extra fee the return is 5.5% and the account reaches $\$434{,}613$, which is $\$39{,}736$ or 8.4% less.

## Choosing the menu

Under the Canadian Association of Pension Supervisory Authorities' (CAPSA) Guideline No. 3 for capital accumulation plans, published in September 2024, a sponsor choosing options considers:

1. the plan's purpose and the outcome intended for members
2. how many options to offer
3. the risk and return of each option
4. the level of fees, and whether members get value for them
5. the sponsor's ability to review the options, at the start and later
6. members' demographics and how they have behaved
7. diversification across the options
8. liquidity

More options mean more for the sponsor to oversee and a harder decision for members. The guideline expects a review of each option's performance, and of whether the default is still suitable, at least once a year.

In the U.S., a plan that meets Department of Labor regulation 2550.404c-1 gives its fiduciaries relief from liability for losses that result from a member's own choices. As the regulation read in December 2026, the plan must offer a broad range of investments with at least three diversified alternatives, and let members change their choice among those at least once in any three-month period.

## Default option

The default option is where contributions go when a member makes no choice. The sponsor chooses it for people who may never look at the menu, so it matters more than any other option.

The U.S. rule on defaults (Department of Labor regulation 2550.404c-5, as read in December 2026) names three long-term types that can qualify:

- a fund whose mix depends on the member's age, target retirement date or life expectancy, and becomes more conservative with age
- a balanced fund whose risk suits the plan's members as a whole
- a managed account that a professional allocates by the member's age or target retirement date

CAPSA's guideline asks for a default whose strategy fits the time horizon and purpose of the plan, and that could suit a member as a core holding even if they had chosen it.

## Target-date funds and the glide path

A target-date fund's **glide path** is the schedule by which its equity share falls over time. A **to-retirement** path changes the mix only until the target date. A **through-retirement** path keeps changing it afterward, and at many ages holds more in equities than a to-retirement path does.

| | To retirement | Through retirement |
| :--- | :--- | :--- |
| Focus | Building savings up to the retirement date | Saving and drawing down |
| Suits | Members who take their money out at retirement | Members who leave it in the plan and draw an income |
| Risk after retirement | Less exposed to a market fall, more to inflation and [[Longevity Risk|outliving savings]] | More exposed to a market fall, less to inflation and outliving savings |
| For the sponsor | Simple to explain | Better support for income in retirement, possibly at higher fees |

Target-date funds treat everyone retiring in the same year alike. *Personalization* adjusts the mix for a member's income, other savings and risk tolerance. *Segmentation* designs the mix separately for each stage of a career.

> [!example]- What does the same market fall do to a younger member and to one close to retirement? {Example}
> A target-date fund holds 90% equities for members far from retirement and 40% for those about to retire. The rest is in bonds. In one year equities lose 30% and bonds earn 2%. Each member has $\$100{,}000$.
>
> > [!answer]-
> > - The younger member's return is $0.90(-0.30) + 0.10(0.02) = -26.8\%$, leaving $\$73{,}200$.
> > - The older member's return is $0.40(-0.30) + 0.60(0.02) = -10.8\%$, leaving $\$89{,}200$.
> > - The younger member has decades of contributions and returns to recover. The glide path limits the loss for the member who does not.

## How members choose

Members' choices often differ from what an investor with full information would do. They stay with the default or an old choice, pick funds on past performance, or misjudge how much risk they are taking. [[Behavioral Finance]] describes the patterns. The design responses are a short menu, a sound default, automatic rebalancing, and clear information and estimates of income at retirement.

## Changing or removing an option

A sponsor that replaces or removes an option gives members advance notice of:

- the effective date and what is changing
- what the member must do, and by when
- how money will be moved, and into which option, if the member does nothing
- any fees or penalties
- where to find more information

> [!trap] Assuming choice moves the sponsor's responsibility to members
> Members bear the investment results. The sponsor or administrator is still responsible for selecting the menu and default, reviewing them, keeping an eye on fees and informing members.
