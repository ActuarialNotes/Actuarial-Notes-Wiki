---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:c248c27fe4f5c0f25023d2ef68c3f70a8e7a3a32cda44a2863e4e9e5e33a5570
  sources:
    - "IAS 19 Employee Benefits, in Commission Regulation (EU) 2023/1803, paras 8, 51, 57-68, 83-85, 101-108, 120-126, 135-147 — https://publications.europa.eu/resource/celex/32023R1803 (sha256 7dfd2c91324df9fb8d188a42228c0529c402a97ffdaf4f07577c5916e9af3941)"
    - "FASB Statement No. 87 (codified in ASC 715-30), paras 16-37, 44 — https://storage.fasb.org/fas87.pdf (sha256 35bde2a2b7adcf57dce79808360293746155e03c0a748bacfe360a901b56dc1d)"
    - "FASB Statement No. 158 (codified in ASC 715), paras 1-6 — https://storage.fasb.org/fas158.pdf (sha256 4c9a0827c9de6b51c4079f5e35dfe9026dc42aa4f2712928567bd3ee5a62ccfe)"
    - "PwC, IFRS and US GAAP: similarities and differences, 5.1, 5.1 — https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/ifrs_and_us_gaap_sim/ifrs_and_us_gaap_sim_US/chapter_5_expense_re_US/51_expense_recogniti_US.html (sha256 5c5ec5e2c9352f27c27af9433c25cfc878dd7231f2237db47278602578bbc585)"
    - "PwC, IFRS and US GAAP: similarities and differences, 5.13 Asset ceiling — https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/ifrs_and_us_gaap_sim/ifrs_and_us_gaap_sim_US/chapter_5_expense_re_US/512_asset_ceiling_US.html (sha256 50d2ff631dac1b701ebe76e2b525e85a32c641cf1eccea2c5baa1799dec404ba)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Pension Accounting.md
---

**Pension Accounting** is the measurement and reporting of an employer's [[Pension Plan|pension plan]] in its own financial statements. The rules differ between the international standard, [[IFRS|IAS 19]], and the U.S. standard, ASC 715 under [[GAAP|U.S. GAAP]]. Under both, the balance sheet of an employer with a [[Defined Benefit Plan|defined benefit plan]] shows the plan's funded status, which is

> $$\text{Funded Status} = \text{Plan Assets} - \text{Benefit Obligation}$$

- $\text{Plan Assets}$ are measured at [[Fair Value|fair value]] at the reporting date.
- $\text{Benefit Obligation}$ is the present value of benefits earned to date, including expected pay increases. It is the defined benefit obligation under IAS 19 and the projected benefit obligation (PBO) under ASC 715.

A negative funded status is a liability. Under IAS 19, the discount rate follows the yields on high-quality corporate bonds. Under ASC 715, it is the rate at which the benefits could be settled, and yields on high-quality fixed-income investments are used to estimate it. The [[Funding|funding]] valuation that sets contributions is separate. In a [[Defined Contribution Plan|defined contribution plan]], the expense is the contribution due for the period.

The ASC 715 rules on this page were read in FASB Statements 87 (1985) and 158 (2006), the originals later moved into ASC 715, and in PwC's comparison of the two frameworks dated April 2025. The current ASC text was not read.

The two standards differ mainly on profit or loss:

| Item | IAS 19 | ASC 715 |
| :--- | :--- | :--- |
| Return on assets in profit or loss | At the discount rate | At the expected long-term return |
| Gains and losses | Other comprehensive income, never moved to profit or loss | Usually other comprehensive income, then amortized into cost |
| Past service cost of an [[Plan Amendment\|amendment]] | Expensed at once | Other comprehensive income, then amortized |
| Surplus | Limited by an asset ceiling | No asset ceiling |

## Cost under IAS 19

The defined benefit cost in profit or loss is

> $$\text{Cost} = \text{Service Cost} + i\,(\text{DBO}_0 - A_0)$$

- $\text{Service Cost}$ is the value of benefits earned in the year, plus any past service cost and settlement gain or loss.
- $i$ is the discount rate at the start of the year.
- $\text{DBO}_0$ and $A_0$ are the obligation and the assets at the start of the year. The net interest is adjusted for contributions and benefits paid during it.

Actuarial gains and losses, and the asset return above or below $i$, are **remeasurements**. They go to [[Comprehensive Income|other comprehensive income]] (OCI).

A surplus is recognized only up to the **asset ceiling**, the present value of refunds and reduced contributions available to the employer.

## Cost under ASC 715

The net periodic pension cost is

> $$\text{Cost} = \text{SC} + \text{IC} - \text{EROA} + \text{Amortization}$$

- $\text{SC}$ is the service cost.
- $\text{IC}$ is the interest cost, the discount rate times the PBO.
- $\text{EROA}$ is the expected return on assets, the expected long-term rate times the market-related value of assets. That value may smooth gains and losses over up to five years.
- $\text{Amortization}$ moves prior service cost and past gains and losses out of accumulated OCI.

Gains and losses need amortizing only when they fall outside a **corridor**. The minimum amortization is

> $$\frac{G_0 - 0.10\,\max(\text{PBO}_0,\ \text{MRV}_0)}{n}$$

- $G_0$ is the size of the net gain or loss in accumulated OCI at the start of the year, leaving out asset gains and losses not yet in the market-related value.
- $\text{MRV}_0$ is the market-related value of assets.
- $n$ is the average remaining service of the active members, or their remaining life expectancy if almost all are inactive.

> [!example]- What is this plan's cost under each standard? {Example}
> Amounts are in $\$$ millions. The obligation is 100 and the assets are 90, with no smoothing. The service cost is 5, the discount rate 5%, the expected return 7% and the actual return 2%. Accumulated OCI holds a net loss of 16, and the average remaining service is 12 years. Contributions and benefits are paid at year-end.
>
> > [!answer]-
> > - Under IAS 19, net interest is $0.05(100 - 90) = 0.5$, so the cost is $5 + 0.5 = 5.5$.
> > - The IAS 19 asset loss in OCI is $0.05(90) - 0.02(90) = 2.7$.
> > - Under ASC 715, interest cost is $0.05(100) = 5$ and the expected return is $0.07(90) = 6.3$.
> > - The corridor is $0.10 \times 100 = 10$, so the amortization is $(16 - 10)/12 = 0.5$.
> > - The ASC 715 cost is $5 + 5 - 6.3 + 0.5 = 4.2$.
> > - The ASC 715 asset loss in OCI is $6.3 - 1.8 = 4.5$, less the $0.5$ amortized.
> > - Cost plus OCI is $8.2$ under both. The standards divide the same total differently.

## Disclosures

IAS 19 requires a reconciliation of the opening and closing obligation and assets. It also requires the significant [[Actuarial Assumptions|actuarial assumptions]] and the sensitivity of the obligation to each.

> [!trap] Using the expected return on assets under IAS 19
> IAS 19 credits assets with the discount rate, whatever they are invested in. Only ASC 715 uses an expected long-term return.
