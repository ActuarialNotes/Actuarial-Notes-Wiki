---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:29e34c74d986cf0c003b24c6e8f0c1d2b494e831ed57eb2269e579af7e5bafec
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Provider Contracting.md
---

**Provider Contracting** is the process by which a health plan agrees with hospitals, physicians and other providers on the services they will give its members, the payment for them, and the standards of quality and access they must meet. Providers under contract form the plan's network.

A contract sets out:

1. the covered services and the term of the contract,
2. the [[Provider Reimbursement|reimbursement]] method and rates, with their increase each year,
3. special terms, such as outlier payments, carve-outs for specialty drugs and implants, or a stop-loss on a single case,
4. any bonus, withhold or shared savings, with the quality measures that trigger it, and
5. protection of the member, such as a ban on balance billing.

> [!idea] The idea
> A plan gives a provider more patients in return for a lower price, so its bargaining power depends on how many members it can direct to that provider or away from it.

## Building the network

The parties want different things from a network:

| Party | Goal |
|---|---|
| Health plan | Stable costs, and enough desirable providers to sell the plan |
| Employer | Lower cost without upsetting employees who would have to change doctor |
| Consumer | Their own providers in the network and no surprise bills |
| Provider | A fair payment and a reliable flow of patients |

A narrow network can get larger discounts, since each provider expects more patients. It also gives members fewer choices.

State rules limit how narrow it can be. Under the National Association of Insurance Commissioners' model rules, an insurer files an access plan. The regulator reviews the number and mix of providers, the access members have to them, and consumer protection. One access standard is two primary care physicians within 15 miles or a 15-minute drive for 95% of members.

Some providers have little reason to sign. Anesthesiologists, radiologists and pathologists based in a hospital are not chosen by the patient, so a contract brings them no extra business.

## Negotiating a contract

Each side prices the other's proposals with its own data. The first year agreed is the base year, and later years usually rise by a set percentage. The plan's actuary restates each proposal as a total cost for the same expected services, since two methods can't be compared by their rates alone.

> [!example]- Which of these two proposals costs the plan less? {Example}
> A hospital expects 800 medical admissions averaging 4.5 days and 300 surgical admissions averaging 6 days from a plan. It is paid per diems of $\$3{,}000$ and $\$4{,}000$. It proposes case rates of $\$13{,}000$ and $\$25{,}000$ instead.
>
> > [!answer]-
> > - The per diems cost $800 \times 4.5 \times 3{,}000 + 300 \times 6 \times 4{,}000 = \$18.0$ million.
> > - The case rates cost $800 \times 13{,}000 + 300 \times 25{,}000 = \$17.9$ million.
> > - The case rates cost less at today's length of stay.
> > - If the average stays fell by half a day anyway, the per diems would cost $800 \times 4.0 \times 3{,}000 + 300 \times 5.5 \times 4{,}000 = \$16.2$ million, and the per diems would be cheaper.
> > - The plan should compare the proposals at the length of stay it expects under each one.

## Who bears which risk

The payment method moves risk between the plan and the provider:

| Risk | Fee-for-service | Case rate | Global capitation |
|---|---|---|---|
| Utilization: the incentive on volume | More services raise profit | More admissions raise profit, longer stays reduce it | Fewer services raise profit |
| Insurance: patients sicker than expected | Mostly the plan | The provider, for long stays and outliers | The provider |
| Technical: hard terms to write and run | Low | Fairly low | High |
| Performance: quality and results | Mostly the plan and patient | Early discharge can lead to readmission | The provider |

A provider with few cases can lose a lot on one patient, so a contract that shifts insurance risk often limits it with a stop-loss or an outlier payment.

## Contracts tied to cost and quality

- In a pay-for-performance contract, the provider earns a bonus or recovers a withhold by meeting quality targets.
- In a shared savings contract, the provider keeps a share of the amount by which cost falls below a benchmark. If it also pays a share of any excess, the contract is two-sided. An [[Accountable Care Organization|accountable care organization]] is usually paid this way.
- In a bundled payment contract, one price covers an episode. The parties must define when the episode starts and ends, who bears a catastrophic case, and how the price is divided among the providers.

In a one-sided shared savings contract, the provider's payment is

> $$\text{Payment} = s \times \max(B - A,\ 0)$$

- $B$ is the benchmark, the expected cost of the attributed members.
- $A$ is their actual cost.
- $s$ is the provider's share.

The contract must say how the benchmark is trended and [[Health Risk Adjustment|risk adjusted]]. Without risk adjustment, a provider whose patients become sicker is penalized for it. A benchmark weighted to the latest year rewards a provider for raising its costs in that year.

> [!example]- What does the provider earn before and after risk adjustment of the benchmark? {Example}
> A provider keeps 50% of savings. The benchmark is $\$480$ PMPM for 10,000 members and actual cost is $\$484$. The members' average risk score rose 3% over the benchmark period.
>
> > [!answer]-
> > - Without adjustment, cost is above the benchmark and the provider earns nothing.
> > - The adjusted benchmark is $480 \times 1.03 = \$494.40$.
> > - Savings are $494.40 - 484 = \$10.40$ PMPM.
> > - The provider earns $0.5 \times 10.40 \times 120{,}000 = \$624{,}000$.

## Tiered networks

A tiered network puts the providers with better cost and quality in a preferred tier with lower member cost sharing. The rate of savings for a service category is

> $$\text{Savings} = N\,\big[M + \text{Shift} \times (P - M)\big]$$

- $N$ is the share of claims at non-preferred providers.
- $M$ is the fall in the plan's payment to a non-preferred provider from higher member cost sharing.
- $\text{Shift}$ is the share of non-preferred use that moves to preferred providers.
- $P$ is one minus the ratio of the preferred to the non-preferred cost per unit.

> [!example]- How much does tiering save on this service? {Example}
> Non-preferred providers have 30% of claims, and preferred providers cost 20% less per unit. Higher cost sharing cuts the plan's payment to non-preferred providers by 10%. Half of the non-preferred use is expected to move.
>
> > [!answer]-
> > - Use that stays saves $M = 10\%$, and use that moves saves $P = 20\%$.
> > - The savings are $0.30\,[0.10 + 0.50(0.20 - 0.10)] = 0.045$.
> > - Tiering saves 4.5% of the plan's cost for the service.
> > - With no shift at all, savings would be $0.30 \times 0.10 = 3\%$, all of it paid by members in higher cost sharing.

Tiers rest on a cost profile, the provider's actual cost for its episodes divided by the expected cost for the same mix of episodes. A score below 1 means lower cost than its peers. The reliability of the score is

> $$\text{Reliability} = \frac{\sigma^2_{\text{between}}}{\sigma^2_{\text{between}} + \sigma^2_{\text{error}}}$$

- $\sigma^2_{\text{between}}$ is the variance of true cost between physicians.
- $\sigma^2_{\text{error}}$ is the variance from chance in the physician's own episodes, which falls as the number of episodes grows.

A study of four Massachusetts plans found that 59% of physicians had a reliability below 0.70. It estimated that 22% would be put in the wrong tier of a two-tier network. A plan can require a minimum number of episodes, compare physicians only within a specialty, and use quality measures beside cost.

> [!trap] Reading a low score from a few episodes
> A score of 0.50 on 3 episodes is weaker evidence than 0.95 on 50. Check the number of episodes before placing a provider in a tier.
