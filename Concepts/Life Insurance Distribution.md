---
aliases:
  - Annuity Distribution
verification:
  status: in_review
  confidence: null
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1gb
  content_hash: sha256:1dbd521649f67c095d86e116f3dfd02450467cf8fd53ba2cf86b9ef26e115102
  sources:
    - "Ontario, Insurance Act, R.S.O. 1990, c. I.8, sections 392.2 and 403, sha256:0c74a6d1b0b16e041b47f39b392759c59df0a1be559a9aed9406d5fbd110663d — https://www.ontario.ca/laws/statute/90i08"
    - "Ontario, O. Reg. 347/04, Agents, sections 3 to 17, sha256:7f5e0a8635a5836901cbe0d820de9060c99756d2e9d3fce5a39580c93c49a58d — https://www.ontario.ca/laws/regulation/040347"
    - "Québec, Act respecting the distribution of financial products and services, 1998, chapter 37, sections 3, 4, 12 to 15, 31, 72, 408, 431, 440 and 441, as enacted, sha256:eb6d83b447a756b616120b8f5a7b81562cb082a302e7f4b94b5620666cc1a93f — https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/LoisAnnuelles/en/1998/1998C37A.PDF"
    - "Québec, 2018, chapter 23, sections 506 to 587, amending the distribution act, sha256:c377f8d6bb4812f8c45a6448701213319d67513eb56a2c7ecc8286edf6c68c4c — https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/LoisAnnuelles/en/2018/2018C23A.PDF"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Life Insurance Distribution.md
---
**Life Insurance Distribution** is the set of channels through which a [[Life Insurance Company|life insurer]] finds customers, sells and places [[Life Insurance|life insurance]] and [[Annuity Contract|annuity]] contracts, and keeps them in force, together with the way it pays the people who do that work. The choice of channel and of its compensation decides who the insurer reaches, how much control it has over the sale, and how much of the premium is spent before the policy has earned anything.

The main channels are:

1. **Affiliated agents.** Career agents are recruited, trained and supervised by one insurer, or by general agencies it contracts with, and sell mainly that insurer's products. Multiline exclusive agents of property and casualty insurers sell their carrier's life products alongside auto and home cover.
2. **Independent agents and brokers.** They can place business with many carriers, supported by brokerage general agencies and, for annuities and some life products, by independent marketing organizations (IMOs).
3. **Banks and broker-dealers.** They sell mainly annuities, with registered representatives selling variable products.
4. **Worksite marketing.** It sells individual or group-like products through the employer, often with payroll deduction and simplified enrollment, alongside [[Group Life Insurance|group life]].
5. **Direct and digital.** Direct response and online sales reach customers without an agent, usually for simple term products with simplified or accelerated [[Underwriting|underwriting]].

The property and casualty counterpart is described under [[Insurance Distribution Systems|insurance distribution systems]].

## Strengths and weaknesses of the channels

Affiliated channels give the insurer control over the sale and the customer, at a high fixed cost of recruiting and training agents, many of whom leave within their first years.

With independent channels the insurer pays only for the business it gets, but it competes for each case on price, underwriting and compensation. IMOs recruit producers, offer case design and contracting, and receive overrides on their producers' sales. They are the main route to market for [[Indexed Annuity|fixed indexed annuities]].

Direct and digital sales swap commission for advertising and technology costs that are largely fixed, so they need volume to pay off.

The cost of a channel includes overrides, expense allowances, bonuses and the insurer's field support, not just the producer's commission. Lapse rates also differ by channel, and a channel with heaped compensation and weak service often shows high early lapses.

## Heaped and levelized commissions

Traditional life compensation is heaped, with a large first-year commission and small renewals, plus overrides and expense allowances to the agency or IMO. A levelized scale pays the same rate every year, and annuity contracts often offer a lower upfront commission with a trail paid on the account value. Chargebacks recover part of a first-year commission from the producer when a policy lapses early.

The present value of a commission scale per policy issued is

> $$\text{PV}(C) = G\sum_{t=1}^{n} c_t\, v^{t-1}\,{}_{t-1}p^{(\tau)}$$

- $G$ is the annual premium, or the commissionable target premium on a [[Universal Life Insurance|universal life]] policy.
- $c_t$ is the commission rate paid with the premium at the start of policy year $t$.
- ${}_{t-1}p^{(\tau)}$ is the probability that the policy is still in force at the start of year $t$ after both deaths and [[Lapse|lapses]], as in a [[Multiple Decrement Model|multiple decrement model]].
- $v$ is the discount factor.

UL commissions are usually a percentage of a target premium up to that target, with a much lower rate on any excess. The level commission rate with the same present value as the scale $c_t$ is

> $$c^{*} = \frac{\sum_{t=1}^{n} c_t\, v^{t-1}\,{}_{t-1}p^{(\tau)}}{\sum_{t=1}^{n} v^{t-1}\,{}_{t-1}p^{(\tau)}}$$

> [!example]- What is the present value of this heaped scale per policy issued, and the equivalent level commission rate? {Example}
> A 10-year premium term policy has an annual premium of $\$1{,}000$. The heaped scale pays 90% of the first premium and 5% of each renewal premium. Illustratively, 10% of policies lapse in year 1 and 6% a year after that, mortality is ignored, and the insurer discounts at 6%, so the premium annuity is $\ddot{a} = 5.95634$.
>
> > [!answer]-
> > - The renewal commissions are 5% of every premium after the first, whose present value is $\ddot{a} - 1 = 4.95634$.
> > - The present value is $1{,}000(0.90 + 0.05 \times 4.95634) = \$1{,}147.82$.
> > - The level rate is $c^{*} = 1{,}147.82/(1{,}000 \times 5.95634) = 19.27\%$.
> > - The heaped scale pays $\$900$ at issue and the level scale $\$192.71$, so the heaped scale puts about $\$707$ more cash out at issue for the same expected cost.

## Who bears the lapse risk

A heaped scale creates acquisition strain, because the insurer pays out more than the first premium and recovers it only if the policy persists. Profit then depends heavily on the lapse assumption in [[Profit Testing|profit testing]]. A heaped scale also rewards a producer for replacing an existing policy with a new one. A levelized scale moves part of the lapse risk to the producer, but producers prefer heaped scales, so a carrier that levelizes alone may lose business.

> [!example]- If lapses double, what do the heaped scale and the 19.27% level scale now cost the insurer? {Example}
> In the policy above, 20% of policies lapse in year 1 and 12% a year after that, so $\ddot{a}$ falls to 4.61190.
>
> > [!answer]-
> > - The heaped scale costs $1{,}000(0.90 + 0.05 \times 3.61190) = \$1{,}080.59$, down only $\$67$, because the $\$900$ paid at issue is already spent.
> > - The level scale costs $0.19271 \times 1{,}000 \times 4.61190 = \$888.74$, down $\$259$ with the premiums it is paid from.
> > - As a share of the premiums now expected, the heaped scale costs $1{,}080.59/4{,}611.90 = 23.4\%$ against 19.3%.
> > - Under heaped compensation the insurer bears most of the lapse risk, and under levelized compensation the producer shares it.

## Licensing and regulation in Canada

Each province and territory licenses the people who sell insurance there. In Ontario the regulator is the Financial Services Regulatory Authority of Ontario (FSRA), and in Québec it is the [[Autorité des marchés financiers]] (AMF). The provincial regulators of insurance intermediaries work together in [CISRO](https://www.cisro-ocra.com/), and those that supervise insurers in the [[Canadian Council of Insurance Regulators|CCIR]].

Ontario's *[Insurance Act](https://www.ontario.ca/laws/statute/90i08)* and its [regulation on agents](https://www.ontario.ca/laws/regulation/040347) set these rules for a person who sells life insurance:

- **Qualifying.** The applicant completes the Life Licence Qualification Program and passes its examination. A new agent also needs an insurer to sponsor the application.
- **Scope.** A life licence also covers accident and sickness insurance, and the agent may act for several insurers. An agent licensed for accident and sickness insurance alone acts for one insurer.
- **Staying licensed.** The agent completes at least 30 hours of continuing education every two years, and holds errors and omissions insurance of at least $\$1{,}000{,}000$ for any one occurrence, or another approved guarantee.
- **Disclosure.** The agent tells the client in writing which insurers they represent, and about any conflict of interest.
- **Replacement.** The agent may not induce a client to let a policy lapse, surrender it or borrow heavily against it when that is contrary to the client's interests.
- **The insurer's part.** An insurer must have a system that screens its agents and is designed to see that they follow the law. It may not pay anyone for placing insurance who isn't an agent or broker.

### Québec's distribution act

Québec's *[Act respecting the distribution of financial products and services](https://www.legisquebec.gouv.qc.ca/en/document/cs/D-9.2)* covers insurance, financial planning and mortgage brokerage in one law. The AMF administers it.

| Who | What the act allows | What it asks for |
| :--- | :--- | :--- |
| Representative in insurance of persons | Sells individual life, health and annuity contracts to the public, and may enrol people in a group contract | An AMF certificate |
| Group insurance representative | Offers group insurance and group annuities | An AMF certificate for group insurance |
| Firm | Offers products through its representatives, or directly without a person involved | Registration with the AMF. Insurers and banks may register |
| Distributor | Offers an insurer's product as an accessory to another business, such as travel insurance or life insurance on a debt | No certificate, but it must explain the cover and its exclusions, and how to claim |

A few people need no certificate. They include an employer or union that enrols its own members in a group plan, and an actuary who offers group products while practising as an actuary.

A representative must ask about the client's situation, offer a product that meets the need if they can, and explain the exclusions that matter to that need. They must also name the insurers whose products they can offer. A person who sells without the certificate can't claim payment for it.

A distributor must tell the client what it is paid if that is more than 30% of the price. If the insurance was sold together with another contract, the client may cancel it within 10 days of signing, unless the cover ends within those 10 days.

> [!example]- Who may make each of these sales in Québec? {Example}
> 1. A consultant recommends an insurer for an employer's new group plan and is paid a commission.
> 2. The employer's payroll clerk helps new employees complete the enrolment form for that plan.
> 3. A travel agency sells travel insurance with a trip. The insurance costs $\$200$, and the agency keeps $\$70$.
> 4. An insurer sells individual term insurance on its website with no person involved.
>
> > [!answer]-
> > - The consultant needs a certificate in group insurance of persons. An actuary doing this in the course of actuarial practice wouldn't.
> > - The clerk needs none, because the clerk is enrolling the employer's own employees for the employer.
> > - The agency may sell as a distributor. It keeps $70/200 = 35\%$ of the price, which is over 30%, so it must tell the client what it is paid.
> > - The insurer must be registered as a firm. It still has to find out what the client needs and explain the cover, although no representative takes part.

## Market conduct

Distribution is where most sales practice risk arises, such as unsuitable sales and churning of in-force policies, so it is subject to [[Market Conduct Regulation|market conduct regulation]]. U.S. annuity sales are held to suitability and best-interest standards.

> [!trap] Comparing channels on commission rates alone
> A channel's cost includes overrides, expense allowances, bonuses and field support, and its own lapse rates. Comparing the agency or IMO channel with another on the producer's commission rate alone understates its cost.
