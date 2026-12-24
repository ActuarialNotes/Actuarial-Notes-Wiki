---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:9f62a52d99695cc6a971efd7d252b7d2c61a1bbd3c901bdd2bca6397a3dfb0d7
  sources:
    - "Chalke, Macro Pricing: A Comprehensive Product Development Process, sha256:53426cad8090294ecc7ba18b6f8c7d678340c4cc5b92bec9e12ea938329f5319 — https://www.soa.org/globalassets/assets/files/edu/edu-2012-c16-1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Macro Pricing.md
---

**Macro Pricing** is a method of [[Pricing|pricing]] a product by projecting the total profit of the whole block that would be sold at each possible price, and choosing the price with the greatest total. Shane Chalke set it out for life insurance in his paper *Macro Pricing: A Comprehensive Product Development Process*.

It recognizes that sales fall as the price rises. The total profit at price $P$ is

> $$\text{Total profit}(P) = Q(P)\,\left(P - ME\right) - NME$$

- $Q(P)$ is the number of policies expected to be sold at price $P$.
- $ME$ is the marginal expense per policy, including the expected cost of the benefits.
- $NME$ is the nonmarginal expense, which the insurer pays whatever it decides.

The nonmarginal expense is the same at every price, so it doesn't change which price is best.

> [!example]- Which price gives the greatest total profit for this block of term policies? {Example}
> All amounts are present values per policy. The marginal cost is $\$700$ per policy, and the insurer's overhead is $\$1.5$ million.
>
> | Price | $\$900$ | $\$1{,}000$ | $\$1{,}100$ | $\$1{,}200$ |
> |---|---|---|---|---|
> | Policies sold | 14,000 | 12,000 | 9,500 | 7,000 |
>
> > [!answer]-
> > - At $\$900$, total profit is $14{,}000(200) - 1.5\text{ million} = \$1.3$ million.
> > - At $\$1{,}000$, it is $12{,}000(300) - 1.5\text{ million} = \$2.1$ million.
> > - At $\$1{,}100$, it is $9{,}500(400) - 1.5\text{ million} = \$2.3$ million.
> > - At $\$1{,}200$, it is $7{,}000(500) - 1.5\text{ million} = \$2.0$ million.
> > - The best price is $\$1{,}100$, although $\$1{,}200$ earns more per policy and $\$900$ sells more policies.

## Unit-based pricing

**Unit-based pricing** starts from the cost of one policy or one $\$1{,}000$ of insurance, and adds a target profit per unit. Overhead is divided by the sales expected, so the price is

> $$P = ME + \frac{NME}{Q^{*}} + \pi$$

- $Q^{*}$ is the sales volume assumed when the overhead is divided.
- $\pi$ is the target profit per unit.

| | Unit-based pricing | Macro pricing |
|---|---|---|
| What is analyzed | One policy or cell | The whole project over its shelf life |
| How the price is found | Cost plus a target profit | The best of a range of prices |
| Overhead | Allocated to each unit | Left out, because it is the same at every price |
| Sales volume | Assumed | Depends on the price |
| Goal | A profit per unit | The greatest total profit |

Unit-based pricing is simple, and it shows whether each cell pays its way. It can send the insurer the wrong way when sales fall short: the overhead per policy rises, the price goes up, and sales fall again.

> [!example]- What price does unit-based pricing give in the example above, and what does it cost the insurer? {Example}
> - The insurer expects to sell 12,000 policies and wants $\$175$ of profit per policy.
> - The unit price is $700 + 1{,}500{,}000/12{,}000 + 175 = \$1{,}000$.
> - Total profit at that price is $\$2.1$ million, which is $\$0.2$ million less than at $\$1{,}100$.
> - The unit method gives no sign of this, because it never asks how many policies would be sold at another price.

## Using macro pricing

The project is modelled as a whole: the sales over the product's expected life by age, size and underwriting class, the marginal expenses, and one-time costs such as a new administration system. Actuaries supply the cost of each price, and the distribution side supplies the sales expected at it.

The hard part is the demand curve, which is a judgment tested with several sales scenarios. An insurer that prices every product on marginal cost alone also has to check that all its products together cover the overhead.

> [!trap] Leaving out an expense because it is called fixed
> An expense is marginal if any choice being considered would avoid it. A new system needed just for this product is marginal to the decision to launch, though it doesn't vary with the number of policies.
