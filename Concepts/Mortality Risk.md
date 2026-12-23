---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:aa8f19e01680951e38d67f6681e9e0e08b771a9c8aeddc7cb467a4c6c0a57181
  sources:
    - "OSFI, Life Insurance Capital Adequacy Test 2025, chapter 6, pp. 132–137, and p. 200, sha256:4953dacbdecc6e2b248447bfe65ebfef59788988c6cb02f905f12eabebd459f5 — https://www.osfi-bsif.gc.ca/sites/default/files/documents/2025-licat-guideline-ligne-directrice-tsav-en.pdf"
    - "Milliman, Diversification of longevity and mortality risk, March 2016, pp. 1–6, sha256:af493ebcb8b4546bfc32f769e94d558a8900066e813ae74185f950ad229106ba — https://media.milliman.com/v1/media/edge/images/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2016/Diversification-longevity-mortality-risk.pdf"
    - "SOA, ILA 201I curated past exam solutions, PDF pp. 238–241, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Mortality Risk.md
---

**Mortality Risk** is the risk that the timing or number of deaths differs from what an insurer assumed, so that its cash flows are worse than expected. For [[Life Insurance|life insurance]] the loss comes from more or earlier deaths. The opposite risk, on annuities, is [[Longevity Risk|longevity risk]]. One year's loss from mortality on a block of policies is

> $$\text{Loss} = (\text{Actual deaths} - \text{Expected deaths}) \times \text{NAR}$$

- $\text{NAR}$ is the average net amount at risk, the death benefit less the reserve released on death.

> [!example]- What is this year's mortality loss? {Example}
> A block has $50{,}000$ policies with a death benefit of $\$100{,}000$ and an average reserve of $\$8{,}000$. The assumed mortality rate is $0.0020$. In the year, $112$ policyholders die.
>
> - Expected deaths are $50{,}000 \times 0.0020 = 100$.
> - The net amount at risk is $\$92{,}000$.
> - The loss is $12 \times 92{,}000 = \$1{,}104{,}000$.

## Components of mortality risk

1. **Level risk** is that the assumed rates are wrong today.
2. **Trend risk** is that future improvement in mortality is slower than assumed.
3. **Volatility risk** is random variation in the number and size of claims.
4. **Catastrophe risk** is a one-time event, such as a pandemic, that raises deaths across the block.

Volatility risk shrinks, relative to expected claims, as the block grows. The other three don't, because they affect all the lives together. For $n$ independent policies with the same death benefit, the relative volatility is

> $$\frac{\text{SD}(\text{claims})}{E[\text{claims}]} = \sqrt{\frac{1-q}{nq}}$$

- $q$ is the probability that a policyholder dies in the year.

> [!example]- How does the size of the block change volatility risk? {Example}
> The mortality rate is $0.002$.
>
> - For $10{,}000$ policies the ratio is $\sqrt{0.998/20} = 22.3\%$.
> - For $1{,}000{,}000$ policies it is $\sqrt{0.998/2{,}000} = 2.2\%$.
> - A block $100$ times as large has one-tenth of the relative volatility.
> - If the assumed rate should have been $0.0022$, both blocks have claims $10\%$ too high.

## Capital for mortality risk in Canada

OSFI's LICAT guideline sets required capital for each component and combines them as

> $$\text{RC} = \sqrt{\text{RC}_{\text{vol}}^2 + \text{RC}_{\text{cat}}^2} + \text{RC}_{\text{level}} + \text{RC}_{\text{trend}}$$

- $\text{RC}_{\text{vol}}$, $\text{RC}_{\text{cat}}$, $\text{RC}_{\text{level}}$ and $\text{RC}_{\text{trend}}$ are the requirements for volatility, catastrophe, level and trend risk.

The volatility requirement for a set of individual policies with basic death benefits is

> $$\text{RC}_{\text{vol}} = 2.7\,A\left(1 - \frac{V}{F}\right)$$

- $A$ is the standard deviation of next year's death claims, $\sqrt{\sum b^2 q(1-q)}$.
- $b$ is a policy's death benefit net of reinsurance, and $q$ is its best estimate mortality rate.
- $V$ is the total best estimate liability.
- $F$ is the total face amount.

The other three are the rise in the present value of cash flows under these shocks. The level requirement leaves out the first year's part, which volatility already covers.

| Component | Life supported business | Death supported business |
| --- | --- | --- |
| Level | Mortality rates raised by a factor, at most 25% | Mortality rates cut by 15% |
| Trend | Improvement cut by 75% for 25 years, then none | Improvement raised by 75% |
| Catastrophe | One more death per 1,000 lives in the first year, in Canada | The same |

The level factor for individual life supported business is

> $$\min\left(25\%,\ 11\% + 20\% \times \frac{\text{RC}_{\text{vol}}}{\text{Next year's expected claims}}\right)$$

> [!example]- What mortality capital does this block require? {Example}
> A Canadian block of life supported term insurance has $10{,}000$ policies of $\$200{,}000$ each, all with $q = 0.002$. The best estimate liability is $\$100$ million. The level and trend shocks raise the liability by $\$14$ million and $\$3$ million after the first-year adjustment.
>
> > [!answer]-
> > - The standard deviation is $A = 200{,}000\sqrt{10{,}000(0.002)(0.998)} = \$893{,}532$.
> > - The face amount is $\$2$ billion, so $\text{RC}_{\text{vol}} = 2.7(893{,}532)(1 - 0.05) = \$2.29$ million.
> > - Expected claims are $\$4$ million, so the level factor is $11\% + 20\%(2.29/4) = 22.5\%$, below the $25\%$ limit. The $\$14$ million was found with it.
> > - One more death per $1{,}000$ is $10$ deaths. Each costs about $200{,}000 - 10{,}000$, so $\text{RC}_{\text{cat}} \approx \$1.9$ million.
> > - The requirement is $\sqrt{2.29^2 + 1.9^2} + 14 + 3 = \$20.0$ million.

## Life supported and death supported business

Some policies become more profitable when people live longer, and some less. A product is **life supported** if longer lives help the insurer, as with most term insurance. It is **death supported** if longer lives hurt it. This can happen on an endowment whose maturity value is much larger than its death benefit. The LICAT test cuts mortality rates by $15\%$ and raises improvement by $75\%$. If the present value of the insurer's net outflow rises, the set is death supported.

The two kinds offset, so LICAT gives a credit on their level and trend requirements for individually underwritten business:

> $$\text{Credit} = L + D - \sqrt{L^2 + D^2 - 1.5\,L\,D}$$

- $L$ is the level and trend requirement for life supported business.
- $D$ is the same for death supported business.

The $1.5$ comes from an assumed correlation of $-75\%$. No credit of this kind applies to volatility or catastrophe risk, which are already measured for both together.

> [!example]- How much capital does the offset save? {Example}
> The level and trend requirement is $\$80$ million for life supported business and $\$30$ million for death supported business.
>
> - Without the offset, the total is $\$110$ million.
> - The combined amount is $\sqrt{6{,}400 + 900 - 3{,}600} = \$60.8$ million.
> - The credit is $\$49.2$ million.

Annuities give a similar offset, covered at [[Longevity Risk#The mortality offset|the mortality offset]]. It is only partial, because the insured lives and the annuitants differ in age, sex and country, and their mortality doesn't improve together. An insurer can measure it by simulating both blocks with correlated mortality, and comparing the tail result with the sum of the two alone.

## Deterioration after a premium increase

When level term insurance reaches the end of its level period, the premium jumps and many policyholders [[Lapse|lapse]]. Healthy people can buy a new policy, so those who stay have higher mortality. If the total number of deaths is unchanged by the lapses, the mortality rate of those who stay is

> $$q^{\text{stay}} = \frac{q - w\,q^{\text{lapse}}}{1 - w}$$

- $q$ is the rate for the whole group before the increase.
- $w$ is the proportion that lapses.
- $q^{\text{lapse}}$ is the rate for those who lapse.

The larger the premium jump, the higher the lapse rate and the greater the deterioration.

> [!example]- How much does mortality rise among those who stay? {Example}
> A group has $q = 3.0$ per $1{,}000$. At renewal $80\%$ lapse, and their mortality is $2.4$ per $1{,}000$.
>
> - Those who stay have $(3.0 - 0.8 \times 2.4)/0.2 = 5.4$ per $1{,}000$.
> - That is $180\%$ of the rate before the increase.
> - A model that keeps $3.0$ for them understates claims by $44\%$.

## Managing mortality risk

An insurer controls mortality risk through [[Underwriting|underwriting]], limits on the amount it keeps on one life, [[Yearly Renewable Term Reinsurance|yearly renewable term reinsurance]], regular [[Experience Study|experience studies]] and a spread of business. A right to raise cost of insurance charges or premiums also passes part of the risk to policyholders.

> [!example]- Which control deals with each risk? {Example}
> - A few very large policies: reinsure the amount above a retention limit, which cuts volatility.
> - A pandemic: catastrophe reinsurance, since more policies don't reduce it.
> - An assumption based on old data: an experience study, followed by repricing of new business.

> [!trap] Expecting a larger block to remove mortality risk
> Size reduces only random variation. The cost of a wrong table, a wrong trend or a pandemic grows with the block.
