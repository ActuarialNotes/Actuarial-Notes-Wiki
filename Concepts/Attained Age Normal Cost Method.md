---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret-b
  content_hash: sha256:870dcfdb8707c4d4070ffe3b9e4da9b97aefe368a8bbdaaaaf4eceafc34c20c6
  sources:
    - "Winklevoss, Pension Mathematics with Numerical Illustrations, 2nd ed. (Pension Research Council), ch. 10, pp. 142-147, sha256:74fba6d0b52a402134af346bf0d254c1ecdecbb8cbe20a8f29ee77e7f7e6c10e — https://pensionresearchcouncil.wharton.upenn.edu/wp-content/uploads/2015/09/0-8122-3196-1-10.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Attained Age Normal Cost Method.md
---

The **Attained Age Normal Cost Method** is an [[Actuarial Cost Method|actuarial cost method]] that values past service with the [[Projected Unit Credit Method|unit credit]] method, and spreads the cost of future service evenly over the pay that members will earn from their ages today. The past service liability is amortized separately. At the start of the plan, the [[Normal Cost|normal cost]] rate is

> $$k = \frac{PVFB - AL^{UC}}{PVFS}$$

- $PVFB$ is the present value of the members' projected benefits.
- $AL^{UC}$ is the unit credit accrued liability, for service to date.
- $PVFS$ is the present value of the members' future pay.

The attained age is the member's age now, as opposed to the age of hire that the [[Entry Age Normal Cost Method|entry age normal method]] uses.

> [!example]- What does this new plan contribute in its first year? {Example}
> A plan starts today and credits past service. The projected benefits are worth $\$24$ million, of which past service accounts for $\$9$ million. Members' future pay is worth $\$125$ million and payroll is $\$12$ million. The past service liability is paid off with 10 level payments, starting now, at 6%.
>
> > [!answer]-
> > - The normal cost rate is $(24 - 9)/125 = 12\%$, so the normal cost is $0.12(12) = \$1.44$ million.
> > - The annuity-due for 10 years at 6% is $7.8017$, so the amortization payment is $9/7.8017 = \$1.154$ million.
> > - The first contribution is $\$2.594$ million.

## Later years

In later years, the method spreads whatever is not yet covered by the assets and the remaining past service payments. The rate becomes

> $$k = \frac{PVFB - F - U}{PVFS}$$

- $F$ is the plan's assets.
- $U$ is the balance still to be paid on the past service liability, from its original schedule.

A [[Actuarial Gain and Loss|gain or loss]] changes $F$ and so changes $k$. It doesn't change $U$, which is why the liability is called frozen. Some texts, such as Winklevoss's *Pension Mathematics*, use the name attained age method for a calculation done member by member, and call this group version the **frozen attained age method**.

## Comparison of the frozen and aggregate methods

| Method | Set aside at the start and amortized | Spread over future pay |
|:--|:--|:--|
| [[Aggregate Cost Method\|Aggregate]] | Nothing | All unfunded benefits |
| Attained age normal | The unit credit liability | Future service, and all gains and losses |
| Frozen initial liability | The entry age normal liability | The rest, and all gains and losses |

The unit credit liability is smaller than the entry age liability, so attained age normal amortizes less and charges a higher normal cost than the frozen initial liability method does.

The method suits a plan that starts with a lot of past service. The sponsor can choose how fast to pay for the past, and future service has a stable rate. Its weakness is that the balance $U$ says little about how well funded the plan is after a few years of gains and losses.
