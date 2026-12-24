---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b8bd9cea1e9f3179f5149c8db5ac7a3b7c4a4441520f724eee1255c09eed2818
  sources: []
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

## The actuary's part

- Check that the primary scenario is reasonable, given the current scale and current experience.
- Test what happens to the policy if the rate falls. A policy sold as needing no premiums after ten years may need them again.
- Keep the software in step with the product, and check it against policy values.
- Watch the gap between illustrated and actual results on in-force policies, because illustrations help form **policyholder reasonable expectations**.

The CIA note lists point-of-sale illustrations among the sources of those expectations. An insurer that cuts its scale has to consider what it led policyholders to expect, and explain the change.

> [!trap] Showing non-guaranteed values without saying so
> A table of cash values on the current scale looks like a schedule of what will be paid. G6 calls for guaranteed and non-guaranteed values to be told apart.
