---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk3
  content_hash: sha256:50e850be1fa0238fa1de62b452476076d38bd1070d77cc37e7d201aea856d57c
  sources:
    - "OSFI LICAT 2025, ch. 6, sections 6.1-6.2.5 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk (sha256 af7d21da7ad0e7f016667d5c80c2a39a1f4eb93b8092bf0b614ab8d9f6fc8bb4)"
    - "Milliman, Diversification of longevity and mortality risk (2016), PDF pp. 20-21 and correlation table — https://media.milliman.com/v1/media/edge/images/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2016/Diversification-longevity-mortality-risk.pdf (sha256 af493ebcb8b4546bfc32f769e94d558a8900066e813ae74185f950ad229106ba)"
    - "SOA, Economic Capital for Life Insurance Companies (2016), p. 26 — https://www.soa.org/globalassets/assets/files/research/projects/research-2016-economic-capital-life-insurance-report.pdf (sha256 a017087358c5fdda6cb39344b052e28a4af2ad6ffeab9a8a4bcb8efda3e880a7)"
    - "CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), Appendix A, longevity and mortality, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101"
    - "CIA, 2024 Canadian Pensioner Mortality Research Project (March 2026), sections 2.3.3 and 3.4.1 (higher pension amounts, lower mortality), sha256:3d220409930741316c65160d3304c45268281573c499b4bfa704e02e74950c60 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=812883&fid=812884"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Mortality Risk.md
---

**Mortality Risk** is the risk that an insurer's cash flows differ from those expected because of when its insured lives die. For [[Life Insurance|life insurance]], the loss comes from deaths that are earlier or more numerous than assumed. For annuities, it comes from deaths that are later than assumed, which is [[Longevity Risk|longevity risk]].

Mortality risk has four components:

1. **Level risk** is that the assumed [[Mortality|mortality]] rates are too low today.
2. **Trend risk** is that mortality improves more slowly than projected.
3. **Volatility risk** is random fluctuation in the number and size of claims.
4. **Catastrophe risk** is a one-time event that causes many deaths, such as a pandemic.

Level and trend risk affect every policy together, so writing more policies doesn't remove them. Volatility risk shrinks relative to expected claims as the block grows.

## Volatility

If deaths are independent, the standard deviation of next year's claims is

> $$A = \sqrt{\sum q\,(1-q)\,b^2}$$

- $q$ is a policy's best estimate probability of death in the year.
- $b$ is its death benefit net of reinsurance.
- The sum is over all policies.

Because $b$ is squared, a few large policies can dominate. A retention limit, with the excess reinsured, reduces $A$ quickly.

> [!example]- How does the spread of the same face amount over more policies change volatility? {Example}
> Block X has 10,000 policies of $\$200{,}000$. Block Y has 100,000 policies of $\$20{,}000$. Every policy has $q = 0.002$.
>
> > [!answer]-
> > - Both blocks have $\$2$ billion of face amount and expected claims of $\$4{,}000{,}000$.
> > - For X, $A = 200{,}000\sqrt{10{,}000 \times 0.002 \times 0.998} = \$893{,}532$, or 22.3% of expected claims.
> > - For Y, $A = 20{,}000\sqrt{100{,}000 \times 0.002 \times 0.998} = \$282{,}560$, or 7.1% of expected claims.
> > - With ten times the policies, the volatility is lower by a factor of $\sqrt{10} = 3.16$.

## Required capital in Canada

OSFI's Life Insurance Capital Adequacy Test (LICAT, 2025) requires capital for all four components. For each region, the required capital is

> $$RC = \sqrt{RC_{\text{vol}}^2 + RC_{\text{cat}}^2} + RC_{\text{level}} + RC_{\text{trend}}$$

- $RC_{\text{vol}}$, $RC_{\text{cat}}$, $RC_{\text{level}}$ and $RC_{\text{trend}}$ are the requirements for volatility, catastrophe, level and trend risk.

Level and trend risk are added in full, and the other two are combined as independent. The level and trend requirements are increases in the present value of cash flows under a shock:

| Component | Business that loses when deaths rise | Business that loses when deaths fall |
| :--- | :--- | :--- |
| Level | Rates rise by 11% plus 20% of the ratio of $RC_{\text{vol}}$ to next year's expected claims, to a maximum of 25% | Rates fall by 15% |
| Trend | Improvement is 75% lower for 25 years, then zero | Improvement is 75% higher |

The level requirement is reduced by the part that comes from the first year, because volatility already covers that year.

The catastrophe requirement is the increase in present value when extra deaths occur in the next year. The extra deaths per thousand lives are 1.0 in Canada, 1.2 in the U.S. and the U.K., 1.5 in the rest of Europe, and 2.0 in Japan and elsewhere.

The volatility requirement for a set of basic death policies is

> $$RC_{\text{vol}} = 2.7 \times A \times \left(1 - \frac{V}{F}\right)$$

- $V$ is the best estimate liability of the set.
- $F$ is its total face amount.

> [!example]- What are the LICAT volatility requirement and level shock for Block X? {Example}
> Block X above is the insurer's only business and has a best estimate liability of $\$200$ million.
>
> > [!answer]-
> > - $V/F = 200/2{,}000 = 0.10$.
> > - $RC_{\text{vol}} = 2.7 \times 893{,}532 \times 0.90 = \$2{,}171{,}284$.
> > - Its ratio to expected claims is $2{,}171{,}284/4{,}000{,}000 = 54.3\%$.
> > - The level shock is $11\% + 20\% \times 54.3\% = 21.9\%$, below the maximum of 25%.

## Pension plans

A pension plan's main mortality risk is the reverse of a life insurer's: its members may live longer than assumed. CAPSA's [Guideline No. 10](https://www.capsa-acor.org/Documents/View/2101) calls this longevity risk and describes the result for each kind of plan:

- A **defined benefit** plan has experience losses and needs more funding.
- A **target benefit** plan may have to reduce benefits, which can be unfair between generations.
- In a **defined contribution** plan, the members may outlive their savings if they don't buy an annuity.

Deaths before retirement can work the other way, when a death benefit or a survivor's pension is worth more than the pension the member had earned.

A plan's experience is weighted by pension amount. Members with large pensions tend to live longer, and they account for more of the liability than their number suggests ([[Longevity Risk]]).

> [!example]- What do fewer deaths cost this plan? {Example}
> A plan expected 50 of its pensioners to die in the year, and 42 died. The liability for each pensioner of that age is $\$200{,}000$.
>
> > [!answer]-
> > - Eight more pensioners than expected are alive.
> > - The loss is $8 \times 200{,}000 = \$1.6$ million.
> > - One year may be chance. A run of such years suggests that the mortality table is wrong, and correcting it raises the liability for every pensioner.

## Managing mortality risk

[[Underwriting]] keeps actual mortality near the rates assumed, and reinsurance transfers the rest:

- A quota share cedes a fixed share of every policy and suits small blocks.
- Surplus and excess of loss cover cap the loss on a life or an event.
- Mortality swaps and bonds pass the risk to investors, with basis risk if payment follows an index.

There is little market price data for mortality, so it is treated as a non-hedgeable risk beside interest rate or equity risk.

An insurer that sells both life insurance and annuities has a partial [[Longevity Risk#The mortality offset|mortality offset]], since longer lives delay death claims and lengthen annuity payments. The offset is incomplete because the two groups differ in age. In U.S. population data from 1960 to 2010, the correlation between annual mortality improvement at ages 35 and 75 was 1.8% for men and 25.4% for women.

> [!trap] Relying on size to remove mortality risk
> A larger block diversifies volatility only. A wrong level or trend assumption costs the same proportion of claims at any size.
