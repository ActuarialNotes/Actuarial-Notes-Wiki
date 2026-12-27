---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:757760710fa3e7eb13b072ce2da260efe0aa4a14fbbffcae2c4ad3dd1b3214ed
  sources:
    - "CLHIA, Guideline G6: Illustrations, sections 3, 7-9, 11, 13, 14, 16 and 17 (whole document read), sha256:78722ba7f5e72173feb5045df939eb5a9b0497e379619d93018f167122a35a94 — https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/G6.pdf"
    - "Investment Executive, The illustration standard we promised in 1996 — https://www.investmentexecutive.com/inside-track_/the-illustration-standard-we-promised-in-1996/"
    - "SOA ILA 101 curated past exam solutions, PDF pp. 274-278, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Policy Illustration.md
---

A **Policy Illustration** is a projection, given to a customer when a life insurance policy is sold or while it is in force, that shows how premiums, death benefits and cash values could develop year by year. It is needed for policies whose results depend on [[Non-Guaranteed Element|non-guaranteed elements]], such as [[Policyholder Dividend|dividends]] or a [[Universal Life Insurance|universal life]] credited rate. An illustration is not a forecast or a promise.

In Canada, the insurance industry's guidance is the Canadian Life and Health Insurance Association's **Guideline G6, Illustrations**. It covers illustrations at the point of sale and for in-force policies. It calls for:

1. A clear statement of which values and features are guaranteed and which are not.
2. An explanation of how, and in what circumstances, the non-guaranteed values may vary, and of the effect on the policy.
3. At least two scenarios of the non-guaranteed values. The **primary scenario** comes from a range that the insurer judges reasonable, and the second is less favourable.
4. The key assumptions behind each scenario.
5. Words that a reasonable consumer can understand, with a plain description of the product.

An in-force illustration starts from the policy's current values, including any loan. The insurer reviews its range of reasonable scenarios at least once a year.

The Canadian Institute of Actuaries' educational note on dividend determination refers actuaries to G6 for dividend illustrations and gives no guidance of its own on them.

## Showing that values can vary

One projection makes a non-guaranteed value look certain. The less favourable scenario, set beside the guaranteed values, shows how sensitive the policy is.

A cash value with a level premium, a yearly charge and interest at rate $i$ grows as

> $$CV_t = \left(CV_{t-1} + G - c\right)(1 + i)$$

- $CV_t$ is the cash value at the end of year $t$.
- $G$ is the premium.
- $c$ is the year's charge for insurance and expenses.

> [!example]- How much of the illustrated 20-year value depends on the assumed credited rate? {Example}
> A universal life policy has a premium of $\$5{,}000$ and a charge of $\$900$ each year. The current credited rate is 5%, the alternate illustration uses 4%, and the guaranteed rate is 2%.
>
> > [!answer]-
> > - At 5%, the value after 20 years is $\$142{,}349$.
> > - At 4%, it is $\$126{,}974$, or 10.8% less.
> > - At the guaranteed 2%, it is $\$101{,}612$.
> > - The customer should be told that $\$40{,}737$ of the first figure isn't guaranteed.

## Sales concepts and policy loans

A **supplementary illustration** takes values from a policy's illustration to show one use of the insurance, such as borrowing against the cash value to pay for retirement. G6 calls for it to:

- come with the illustration that its values are taken from, and carry a prominent warning that it is incomplete without it
- state which clients the concept suits, its assumptions and its risks
- use comparable cash flows from the client, and a reasonable rate of return, in any comparison with another investment.

If the concept uses a loan from a lender with the policy as security, the loan rate has to be reasonable beside the policy's rate. The presentation shows any extra security needed in every year. It also explains what happens if the loan rate is higher than assumed, if the lender calls the loan early, if the insured lives longer than expected, and if the loan passes the lender's limit.

The guideline has rules for the document too. Every page of an illustration shows its number and the total number of pages. The document names the client, the insurer and the date, and at the point of sale the advisor. If the insurer's range of reasonable scenarios changes, new illustrations should use it within about 90 days.

> [!example]- When does this loan need more security than the policy provides? {Example}
> A client borrows $\$20{,}000$ at the start of each year, with interest added to the loan. The lender accepts a loan of up to 80% of the policy's cash value. After five years the cash value is $\$150{,}000$ in the primary scenario and $\$135{,}000$ in the less favourable one. The loan rate is 5% in the first and 7% in the second.
>
> > [!answer]-
> > - Primary: the loan is $20{,}000 \times 1.05 \times \frac{1.05^5 - 1}{0.05} = \$116{,}038$, and the limit is $0.80 \times 150{,}000 = \$120{,}000$. The policy is enough.
> > - Less favourable: the loan is $20{,}000 \times 1.07 \times \frac{1.07^5 - 1}{0.07} = \$123{,}066$, and the limit is $\$108{,}000$. The client has to find another $\$15{,}066$ of security.
> > - The presentation should show both results, because the primary scenario alone hides the risk.

## The actuary's part

- Check that the primary scenario is reasonable, given the current scale and current experience.
- Test what happens to the policy if the rate falls. A policy sold as needing no premiums after ten years may need them again.
- Keep the software in step with the product, and check it against policy values.
- Watch the gap between illustrated and actual results on in-force policies, because illustrations help form **policyholder reasonable expectations**.

The CIA note lists point-of-sale illustrations among the sources of those expectations. An insurer that cuts its scale has to consider what it led policyholders to expect, and explain the change.

> [!trap] Showing non-guaranteed values without saying so
> A table of cash values on the current scale looks like a schedule of what will be paid. G6 calls for guaranteed and non-guaranteed values to be told apart.
