---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:880f57079ff1a5978a60612f3aee6936ae608f031bc63b2369d0f49f979d74e4
  sources:
    - "Werner & Modlin, Basic Ratemaking, chapters 7 and 8, fixed and variable expenses in a premium, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf"
    - "CIA, educational note 226088, Valuation of Group Life and Health Policy Liabilities, sections 3, 4.6 and 8.1, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
    - "Chalke, Macro Pricing: A Comprehensive Product Development Process, marginal expense and overhead sections, sha256:53426cad8090294ecc7ba18b6f8c7d678340c4cc5b92bec9e12ea938329f5319 — https://www.soa.org/globalassets/assets/files/edu/edu-2012-c16-1.pdf"
    - "SOA ILA 201U curated past exam questions, Q3 (Spring 2023), pp. 60-61, table of expenses, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 101 curated past exam solutions, PDF pp. 85-86, 95-96, 142, 294-295, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
    - "Bahnemann, Distributions for Actuaries (2015), section 6.1, sha256:d4d172f9646852ab018ae3f0df95e5fbdbfabda4db55d6d4596977ed2eaa3ef8 — https://www.casact.org/sites/default/files/2021-03/8_Bahnemann.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Expenses.md
---

**Expenses** are an insurer's costs of providing insurance other than the loss payments themselves. They come in two kinds, **loss adjustment expense** (LAE), the cost of settling claims, and **underwriting expense**, the cost of acquiring and servicing policies, so

> $$\text{Expenses} = \text{LAE} + \text{Underwriting Expenses}$$

- $\text{LAE}$ splits into [[Allocated Loss Adjustment Expense|ALAE]] (defence and experts, charged to a specific claim) and [[Unallocated Loss Adjustment Expenses ULAE|ULAE]] (the overhead of the claims department).
- $\text{Underwriting Expenses}$ are commissions and brokerage, other acquisition, general expenses, and premium taxes, licences and fees.

Together they drive the [[Expense Ratio|expense ratio]].

## Fixed and variable expenses

In a rate, [[Variable Expenses|variable expenses]] rise with premium and [[Fixed Expenses|fixed expenses]] are a dollar amount per exposure or per policy ([[Expense Provisions]]). If variable expenses plus the loads for profit and risk are the fraction $v$ of the final premium, and fixed expenses are $f$ per exposure unit, the premium for $m$ exposure units with pure premium $p$ is

> $$P = \frac{m(p + f)}{1 - v}$$

In words, premium equals expected loss plus fixed expense, divided by one minus the sum of the variable expense, commission, tax, profit and risk percentages. With no fixed expense the premium is the expected loss times the loss-cost multiplier $1/(1 - v)$.

A load stated as a percentage of premium goes in the denominator. LAE stated as a percentage of loss multiplies the loss in the numerator, as in Bahnemann's severity $E[X; l](1 + u)$ with ALAE at $u$ of indemnity. Underwriting profit can be zero, or even negative in anticipation of investment income. A negative profit load is added back, which increases the denominator $1 - v$ and lowers the premium.

Much of the cost of servicing an account doesn't grow with its size, so the expense *ratio* falls as premium grows. Large risks get premium discounts for that reason.

> [!example]- An insurer's costs are $\$400$ per policy plus $15\%$ of premium. What is the expense ratio on a $\$5{,}000$ policy and on a $\$500{,}000$ account? {Example}
> - On the small policy the expense ratio is $400/5{,}000 + 0.15 = 23.0\%$.
> - On the large account it is $400/500{,}000 + 0.15 = 15.08\%$.
> - A flat $23\%$ load would overcharge the large account by $0.0792 \times 500{,}000 = \$39{,}600$.
> - Large-risk rating plans therefore grade the expense provision by size.

## Expenses in a retrospective rating plan

In individual risk rating what matters is which expenses move with the insured's own losses. Only those are recalculated when a policy is [[Retrospective Rating|retrospectively rated]] after it expires. The retrospective premium is

> $$R = (\text{BP} + \text{LCF} \times L) \times \text{TM}$$

- $L$ is the insured's actual limited losses.
- $\text{LCF}$ is the loss conversion factor. It carries the LAE, which tracks losses, so it responds to actual experience.
- $\text{TM}$ is the tax multiplier. It carries premium taxes and assessments, which are levied on whatever premium is finally charged.
- $\text{BP}$ is the basic premium. It carries the remaining expenses (acquisition and general) plus the net insurance charge for the plan's maximum and minimum, and does not respond to losses.

The basic premium is

> $$\text{BP} = e - (\text{LCF} - 1)\,E + \text{LCF} \times I$$

- $e$ is the expense provision excluding taxes.
- $E$ is expected losses.
- $I$ is the net insurance charge in loss dollars.

Subtracting $(\text{LCF}-1)E$ removes the LAE that the conversion factor will collect, so it isn't charged twice.

> [!example]- What are the basic and retrospective premiums for this plan, and which expense provisions responded? {Example}
> A retro plan has standard premium $\$500{,}000$, expected losses $E = \$325{,}000$ and an expense provision excluding taxes (LAE included) of $e = \$110{,}000$. The terms are $\text{LCF} = 1.12$, net insurance charge $I = \$30{,}000$ and $\text{TM} = 1.03$. Actual limited losses come in at $\$250{,}000$, inside the plan's limits.
>
> > [!answer]-
> > - The basic premium is $110{,}000 - 0.12 \times 325{,}000 + 1.12 \times 30{,}000 = \$104{,}600$.
> > - Before taxes, the premium is $104{,}600 + 1.12 \times 250{,}000 = \$384{,}600$.
> > - The retrospective premium is $384{,}600 \times 1.03 = \$396{,}138$.
> > - The LAE collected is $0.12 \times 250{,}000 = \$30{,}000$, against $\$39{,}000$ expected, so it responded to the good year.
> > - Taxes of $0.03 \times 384{,}600 = \$11{,}538$ responded to the lower premium. The $\$104{,}600$ basic premium was fixed at inception.
> > - On average the plan's limits remove $I$ of losses, so $E[R] = (104{,}600 + 1.12 \times 295{,}000) \times 1.03 = \$448{,}050$. That equals $(e + E) \times \text{TM}$, so the plan is balanced.

## Expenses in life insurance pricing

In life insurance pricing, each expense is attached to the unit that drives it, and first-year expenses are kept apart from renewal expenses. For a policy with face amount $F$ and annual premium $G$, the expense in policy year $t$ is

> $$E_t = a_t + b_t \times \frac{F}{1{,}000} + c_t \times G$$

- $a_t$ is the expense per policy, such as issuing it, billing and keeping its records.
- $b_t$ is the expense per $\$1{,}000$ of insurance, such as underwriting that grows with the amount.
- $c_t$ is the percentage of premium, such as commissions and [[Premium Tax|premium tax]].

The first-year amounts are much larger than the renewal ones, because commissions, underwriting and issue costs fall at the start. The insurer recovers them from later premiums, so an early [[Lapse|lapse]] can leave it with a loss.

> [!example]- What are the first-year and renewal expenses for a small and a large term policy? {Example}
> | Expense | First year | Renewal years |
> | :--- | ---: | ---: |
> | Per policy | $\$200$ | $\$40$ |
> | Per $\$1{,}000$ of insurance | $\$1.00$ | $\$0$ |
> | Percentage of premium | 90% | 5% |
>
> The small policy insures $\$250{,}000$ for a premium of $\$500$ a year. The large one insures $\$1{,}000{,}000$ for $\$2{,}000$ a year.
>
> > [!answer]-
> > - Small policy, first year: $200 + 1.00 \times 250 + 0.90 \times 500 = \$900$, or 180% of the premium.
> > - Small policy, renewal: $40 + 0.05 \times 500 = \$65$, or 13% of the premium.
> > - Large policy, first year: $200 + 1.00 \times 1{,}000 + 0.90 \times 2{,}000 = \$3{,}000$, or 150% of the premium.
> > - Large policy, renewal: $40 + 0.05 \times 2{,}000 = \$140$, or 7% of the premium.
> > - Both premium rates are $\$2$ per $\$1{,}000$, so the large policy pays more towards profit. An insurer can pass that on with a lower rate for larger amounts or a separate policy fee.

## Marginal expense

The **marginal expense** of a decision is the change in the insurer's total expenses that the decision causes. An expense that stays the same whichever choice is made is **overhead** for that decision. The profit that a decision adds is therefore

> $$\Delta\,\text{Profit} = Q\,(P - \text{ME}) - D$$

- $Q$ is the number of policies the decision adds.
- $P$ is the present value of premiums and investment income less benefits, per policy.
- $\text{ME}$ is the present value of the marginal expense per policy.
- $D$ is any one-time cost that the decision causes, such as a new administration system.

Allocated overhead isn't in the formula, because turning the product down wouldn't save it. An expense can be overhead in one decision and marginal in another. The head office rent is overhead for one new rider, and it is marginal when the choice is whether to close the whole company.

This is the treatment in Shane Chalke's paper [*Macro Pricing: A Comprehensive Product Development Process*](https://www.soa.org/globalassets/assets/files/edu/edu-2012-c16-1.pdf), which the [[Macro Pricing]] page covers. A fully allocated unit expense answers a different question, which is whether all the products together cover all the insurer's costs. They still have to, since the margins of all the products are the only money that pays the overhead.

> [!example]- Should the insurer launch this term product? {Example}
> The insurer expects to sell 10,000 policies. All amounts are present values.
>
> - Each policy brings in $\$430$ after benefits and before expenses, and adds $\$280$ of expenses.
> - The usual allocation also charges each policy $\$180$ of head office cost, which wouldn't change if the product were launched.
> - A new system for the product costs $\$900{,}000$.
>
> > [!answer]-
> > - The system is marginal, because it is bought only if the product is launched.
> > - The added profit is $10{,}000 \times (430 - 280) - 900{,}000 = \$600{,}000$, so the launch makes the insurer better off.
> > - With the allocated cost, the result would be $10{,}000 \times (430 - 280 - 180) - 900{,}000 = -\$1{,}200{,}000$. Turning the product down for that reason would lose $\$600{,}000$ and save none of the head office cost.
> > - The insurer still needs enough margin from all its products to pay the head office cost.

## Expenses in group insurance

A group insurer loads its claim cost so that each group pays the expenses it causes. The model has a term for each driver of cost:

> $$P = \frac{C + a + b\,N + c\,K}{1 - v}$$

- $C$ is expected claims.
- $a$ is a fixed amount for each policy, such as underwriting and the renewal.
- $b$ is the cost per employee a year on $N$ employees, such as enrolment and billing.
- $c$ is the cost to settle a claim on $K$ claims.
- $v$ is the share of premium for commissions, premium tax, risk and profit.

> [!example]- What premium does each of these dental groups need? {Example}
> Claims are $\$700$ an employee, and each employee makes 5 claims a year. Expenses are $\$2{,}000$ a policy, $\$30$ an employee and $\$3$ a claim. Commissions, premium tax and margin are 10% of premium.
>
> > [!answer]-
> > - A group of 25 needs $(17{,}500 + 2{,}000 + 750 + 375)/0.90 = \$22{,}917$, or $\$917$ an employee.
> > - A group of 1,000 needs $(700{,}000 + 2{,}000 + 30{,}000 + 15{,}000)/0.90 = \$830{,}000$, or $\$830$ an employee.
> > - The policy charge is $\$80$ an employee for the small group and $\$2$ for the large one.

The drivers differ by benefit. Dental and drug plans have many small claims, so the cost per claim matters. Long-term disability has few claims, but each needs years of case management and is charged per open claim. Life insurance has little of either, and its largest expenses are commissions and tax. Under [[Self-Insurance#Administrative services only|administrative services only]], the same expenses are charged as a fee.
