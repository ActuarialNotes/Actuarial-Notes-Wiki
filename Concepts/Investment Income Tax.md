---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk2-f2gb
  content_hash: sha256:a7a0a0680ca783b226d0d4584a3008da611c73c93062505ec863dd9630d2317f
  sources:
    - "Income Tax Act, sections 18, 111, 138, 140, 211 and 211.1, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
    - "Income Tax Regulations, sections 1400 to 1404, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Investment Income Tax.md
---

**Investment Income Tax** (IIT) is the 15% tax that Part XII.3 of Canada's Income Tax Act levies on a life insurer's taxable Canadian life investment income, an estimate of the investment income that builds up for its policyholders inside life insurance policies. It is a proxy tax. The holder of an exempt policy is not taxed on that build-up as it accrues, so the insurer pays a flat tax on it instead, measured by applying a prescribed net interest rate to its policy reserves.

The Canadian life investment income for the year, CLII, is

> $$\text{CLII} = r_{\text{net}} \times \frac{V_{t-1} + V_t}{2} - \text{PH} \pm \text{adj}$$

- $r_{\text{net}}$ is the net interest rate.
- $V_{t-1}$ and $V_t$ are the maximum tax reserves the Income Tax Regulations allow for the insurer's taxable life insurance policies at the end of the prior and current years.
- $\text{PH}$ is the income the policyholders of those policies must report themselves.
- $\text{adj}$ is an amount for the refund reserves of group life policies, covered in the group insurance section below. It is zero for individual insurance.

The losses of earlier years are deducted from it, so the taxable Canadian life investment income, TCLII, is

> $$\text{TCLII} = \max\left(0,\ \text{CLII} - \text{Losses carried forward}\right)$$

and the tax is

> $$\text{IIT} = 0.15 \times \text{TCLII}$$

> [!example]- What is this insurer's investment income tax for the year? {Example}
> A Canadian life insurer's maximum tax reserves for its taxable life insurance policies were \$800 million at the end of last year and \$860 million at the end of this year. Segregated funds, annuities and registered policies are already left out. The net interest rate for the year is an illustrative $2.4\%$, and the holders of its non-exempt policies reported \$1.5 million of accrued income. There are no losses carried forward, and there are no group refund reserves.
>
> > [!answer]-
> > - The rate applies to the average of the opening and closing reserves, $(800 + 860)/2 = \$830$ million.
> > - The income the policyholders reported is subtracted, so $\text{CLII} = 0.024(830) - 1.5 = \$18.42$ million.
> > - With no losses carried forward, $\text{TCLII} = \$18.42$ million.
> > - The insurer owes $\text{IIT} = 0.15(18.42) = \$2.763$ million, about 0.33% of the average reserve. The product actuary reflects this cost in the pricing of exempt savings policies.

## The net interest rate

For most policies, the Act sets the rate at 55% of a long-term bond yield:

> $$r_{\text{net}} = 0.55\,y$$

- $y$ is the average yield on Government of Canada bonds with more than 10 years to run, over the 60 months before the year begins.

Because it follows a five-year average, the tax moves slowly with interest rates.

Benefits guaranteed under a policy's terms as they stood on March 2, 1988 have another formula. Their rate is 65% of the excess of $y$ over the interest rate used to set the guarantee, or over 4% if that is higher. It is zero when $y$ is below that level.

## Policies in the base

The base covers taxable life insurance policies: life insurance policies in Canada other than annuity contracts, registered policies such as those held in a registered pension plan or a [[Registered Retirement Savings Plan|registered retirement savings plan]], certain older guaranteed policies and segregated fund policies. Annuities are excluded because their holders are taxed on accrual. Registered plans are excluded because the savings are meant to be sheltered. Including the reserves of excluded business overstates the tax.

## Why the tax exists

The holder of an exempt policy pays no tax on the investment income credited to the policy while it is held, and the death benefit is tax-free under [[Policyholder Taxation|policyholder taxation]]. The insurer deducts the growth in its reserves, which includes that income, so without IIT the income would escape tax entirely. A flat 15% charged to the insurer is a simple stand-in for the tax the policyholders would otherwise pay.

Non-exempt policyholders already report their accrued income each year, and the amounts they report are subtracted as $\text{PH}$. The insurer is therefore taxed only on the build-up that no policyholder reports, which is mainly that of exempt policies.

## Losses carried forward

CLII is negative when the policyholders report more income than the net interest rate produces on the reserves. A negative CLII produces no refund. The loss is carried forward for up to 20 years and deducted from later positive amounts.

> [!example]- What is the IIT in each of these two years? {Example}
> Another insurer sells many non-exempt policies. In the first year its average reserve is \$300 million, the net interest rate is $2.0\%$ and the policyholders report \$7.6 million of accrued income. In the second year the average reserve is \$320 million, the net interest rate is $2.1\%$ and the policyholders report \$2.0 million.
>
> > [!answer]-
> > - In the first year, $\text{CLII} = 0.020(300) - 7.6 = -\$1.6$ million, so no IIT is due and the loss is carried forward.
> > - In the second year, $\text{CLII} = 0.021(320) - 2.0 = \$4.72$ million.
> > - The loss carried forward reduces the taxable amount to $\text{TCLII} = 4.72 - 1.6 = \$3.12$ million.
> > - The IIT is $0.15(3.12) = \$0.468$ million, or \$468,000. The loss is not refunded as cash, so it is worth something only if the insurer has positive investment income within 20 years.

## Who bears the tax

IIT is a cost of the insurer, but it is priced into the products that generate it. In effect the policyholders of exempt savings-heavy policies pay it through lower crediting rates or higher premiums, and it is one of the taxes in the profit projection of a universal life or whole life product. It is levied under Part XII.3 on its own base, separately from the Part I corporate tax on the insurer's profit described under [[Life Insurance Company Taxation|life insurance company taxation]].

## Group insurance

Part of a group life block is in the base, and group health is not.

- **Health, dental and disability income** contracts aren't life insurance policies, so they bear no investment income tax.
- **One-year group term life** has no more than an unearned premium reserve, which isn't among the reserves the net interest rate applies to.
- **Refund reserves on group life** are in the base, at the full average yield $y$ and not 55% of it. Interest counted in earlier years is deducted again once it has left the reserve. Under Regulation 1401(1)(c.1), the amount counted for a policy is the least of a reasonable amount, 25% of the premium payable for the last 12 months, and the reserve the insurer reports for refunds.

> [!example]- How much investment income tax does this refund reserve cause? {Example}
> A group life policy with a yearly premium of $\$4{,}000{,}000$ has a refund reserve of $\$900{,}000$ at the start of the year and $\$1{,}200{,}000$ at the end. The average bond yield $y$ is an illustrative 2%. Treat the reported reserves as reasonable amounts, and assume that all the interest counted so far is still in the reserve.
>
> > [!answer]-
> > - The limit is $0.25 \times 4{,}000{,}000 = \$1{,}000{,}000$, so the amounts counted are $\$900{,}000$ and $\$1{,}000{,}000$.
> > - Their average is $\$950{,}000$, and the income is $0.02 \times 950{,}000 = \$19{,}000$.
> > - The tax is $0.15 \times 19{,}000 = \$2{,}850$.
> > - The same reserve on a dental contract would cause none.

> [!trap] Applying the rate to the increase in the reserve
> The net interest rate applies to the average of the opening and closing reserves, not to their change. In the first example, $0.024 \times 60$ less the \$1.5 million reported would give a CLII of $-\$0.06$ million instead of \$18.42 million.
