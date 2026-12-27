---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:9572fadb050a914078e0affa73f5b6bd036aba76c50816a9e19ef5209e63310a
  sources:
    - "Justice Canada, Income Tax Act, sections 104(6), 111(7.3) to (7.5) and 144.1, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
    - "Ontario, Retail Sales Tax: Insurance and Benefits Plans, qualifying trusts, sha256:41acf8cbd509ab89062453ecd9f0167fec81307a7d8737f53b5e65673c860eee — https://www.ontario.ca/document/retail-sales-tax/insurance-and-benefits-plans"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Employee Life and Health Trust.md
---

An **Employee Life and Health Trust** (ELHT) is a trust, defined in section 144.1 of Canada's Income Tax Act, whose only purpose is to provide benefits to employees and their families. All or substantially all of the cost must be for **designated employee benefits**, such as group sickness or accident insurance, group term life insurance and private health services plans.

One or more employers pay into the trust, and the trust buys insurance or pays the benefits itself. The terms of the trust must meet all these conditions, among others:

| Subject | Condition |
| :--- | :--- |
| Residence | The trust must be resident in Canada, with an exception for some multinational plans |
| Beneficiaries | Current and former employees, their spouses, and relatives who live with them or depend on them |
| Trustees | Those not at arm's length from the employers can't be the majority |
| Key employees | Their rights can't be better than those of a class with at least 25% of the trust's employees, of whom at least 75% are not key employees. There are alternative tests |
| Employers | They have no right to take money back, apart from prescribed payments |
| Wind-up | What is left goes to the remaining beneficiaries other than key employees, or to another ELHT |

A **key employee** is a specified employee, who generally has a large shareholding, or someone whose pay was over five times the [[Canada Pension Plan]]'s yearly maximum pensionable earnings in two of the last five years.

## Deducting contributions

The employer deducts a contribution in the year in which the trust needs it for benefits, which can be later than the year it is paid. The deduction for year $t$ is

> $$\text{Deduction}_t = \min\big(B_t,\ C_{\le t} - D_{<t}\big)$$

- $B_t$ is the amount needed for year $t$'s insurance premiums and benefits payable, including any owed from earlier years.
- $C_{\le t}$ is the employer's total contributions up to the end of year $t$.
- $D_{<t}$ is the total already deducted in earlier years.

A report by an independent actuary, made before the contribution, can state how much the trust is expected to pay each year. That split is presumed right unless there is evidence against it. If contributions follow a formula in a collective agreement, such as an amount for each hour worked, that doesn't vary with the trust's financial experience, the whole required contribution can be deducted in the year.

> [!example]- When can this employer deduct its contribution? {Example}
> An employer pays $\$900{,}000$ into a new ELHT in year 1, with no collective agreement. The actuary's report expects the trust to pay benefits of $\$350{,}000$, $\$300{,}000$ and $\$250{,}000$ in years 1 to 3.
>
> > [!answer]-
> > - In year 1 it deducts the smaller of $\$350{,}000$ and $\$900{,}000$, which is $\$350{,}000$.
> > - In year 2 it deducts the smaller of $\$300{,}000$ and $900{,}000 - 350{,}000 = \$550{,}000$, which is $\$300{,}000$.
> > - In year 3 it deducts the last $\$250{,}000$.
> > - The cash goes out in year 1, but $\$550{,}000$ of the deduction waits.

## Tax on the trust and on members

- The trust is taxed on income that it keeps, such as interest on its fund. It can deduct what it pays out in benefits, and can carry a loss back or forward for a limited number of years.
- A designated benefit is taxed to the member under the usual rules on [[Taxation of Group Benefits|taxation of group benefits]]. A health claim is tax free, and a disability benefit funded by the employer is taxable.
- Any other payment to a person from the trust is added to that person's income.
- In Ontario, an ELHT is a qualifying trust, so [[Premium Sales Tax|retail sales tax]] applies when benefits are paid and not when contributions are made.

## When an ELHT suits an employer

| It can suit | It suits less well |
| :--- | :--- |
| Several employers in one industry with a union | A small plan, because trustees, audits and actuarial advice cost money |
| An employer handing over a retiree health promise for a fixed amount | An employer that may want the money back |
| A plan that wants a reserve for uneven claims | A plan whose benefits are mostly outside the designated list |

> [!trap] Deducting the whole contribution at once
> Prefunding is allowed, but without a fixed-formula agreement the deduction waits until the benefits are payable. A promissory note to the trust counts as a contribution only as it is paid.
