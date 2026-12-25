---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:25ecc4d2b73fca924747cf2883c634cee63fae0df010f43f8ecf77251df418bc
  sources:
    - "IFRS 2, paragraphs 10 to 20 and 30 to 33D, as adopted in Commission Regulation (EU) 2023/1803, sha256:277e50295f33dee5ca91bf71bb735764145f3d8c613f270ad02ac80d4c10d57c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
    - "Canadian Coalition for Good Governance, statement on performance share units (June 2016), sha256:8a8954fa167c328585a437d725dde1aa2add2dd75ad21f557fd8403865ef4889 — https://ccgg.ca/download/4032"
    - "Justice Canada, Income Tax Act, subsection 7(1) and paragraph 110(1)(d), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://laws-lois.justice.gc.ca/eng/acts/I-3.3/"
    - "Justice Canada, Income Tax Regulations, paragraph 6801(d), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Long-Term Incentive Plan.md
---

A **Long-Term Incentive Plan** (LTIP) is a plan that pays executives for results over more than one year, usually in shares or in cash that follows the share price. Most awards **vest**, which means the executive must stay for a set period, meet performance targets, or both. The awards differ in what the holder receives:

| Award | Payout for each unit | If the share price falls |
| :--- | :--- | :--- |
| Stock option | The gain over the exercise price, by buying a share | Worth nothing below the exercise price |
| Share appreciation right | The same gain, paid in cash or shares | Worth nothing below the starting price |
| Performance share unit | The share price times a performance factor | Loses value, and may pay nothing |
| Restricted share unit | The share price | Loses value |
| Deferred share unit | The share price when the holder leaves the company | Loses value |

## Stock options

A **stock option** gives the right to buy a share at a fixed exercise price during a set period, normally after vesting. Its payoff on exercise is that of a [[Call Option|call option]],

> $$N \times \max(S - K,\ 0)$$

- $N$ is the number of options.
- $S$ is the share price at exercise.
- $K$ is the exercise price, usually the share price at grant.

The company spends no cash, but existing shareholders are diluted. The holder can't lose money, so an option may encourage risk. In Canada the gain is taxed as employment income, and half of it can be deducted if the conditions of the Income Tax Act are met.

## Stock appreciation rights

A **share appreciation right** (SAR) pays the rise in the share price over a starting price. The holder doesn't have to buy the share. When it is paid in cash there is no dilution, but the company has to find the money when the price is high.

## Performance share units

A **performance share unit** (PSU) is a promise that follows the value of a share, including dividends, over a set period, often three years. The number of units that vest depends on the company's results, such as total shareholder return compared with similar companies. The payout is

> $$N \times f \times S$$

- $N$ is the number of units granted, including units added for dividends.
- $f$ is the performance factor, commonly between 0% and 150%.
- $S$ is the share price at the end of the period.

> [!example]- What do these PSUs and options pay after three years? {Example}
> An executive receives 10,000 PSUs and 40,000 options with an exercise price of $\$20$. Ignore dividends. After three years the performance factor is 120%, or 0% if the target is missed. The share price is either $\$26$ with the target met or $\$17$ with it missed.
>
> > [!answer]-
> > - At $\$26$ the PSUs pay $10{,}000 \times 1.2 \times 26 = \$312{,}000$, and the options are worth $40{,}000 \times 6 = \$240{,}000$.
> > - At $\$17$ with the target missed, both pay nothing.
> > - With a guaranteed minimum factor of 50%, the PSUs would pay $10{,}000 \times 0.5 \times 17 = \$85{,}000$ after a poor result. That part is a restricted share unit under another name.

## Deferral plans

A deferral plan lets an executive take pay later. In Canada the common form is the **deferred share unit** (DSU). Pay is converted to units that follow the share price, and nothing is received until the holder dies, retires or leaves. Tax waits until then if the plan meets the Income Tax Regulations, which require the units to be paid by the end of the following calendar year. A DSU links the holder to the share price for as long as they serve, which suits directors as well as executives.

## Share purchase plans

A **share purchase plan** lets employees buy the company's shares, usually through payroll. The company adds to each contribution or sells the shares at a discount. A discount on newly issued shares is a taxable benefit. These plans usually cover the whole workforce, and they have no performance condition.

## Accounting

Under IFRS 2 the way an award is paid decides how it is measured:

- **Paid in shares.** The fair value on the grant date is charged over the vesting period and isn't changed when the share price moves. Only the number of awards expected to vest is updated.
- **Paid in cash.** The company has a liability, measured at fair value again at every reporting date until it is paid. The changes go to profit or loss.

Until vesting, the liability for awards paid in cash is

> $$\text{Liability}_t = N \times F_t \times \frac{t}{T}$$

- $N$ is the number of awards expected to vest.
- $F_t$ is the fair value of one award at time $t$.
- $T$ is the vesting period.

> [!example]- What is the yearly expense if this award is settled in cash, and if it is settled in shares? {Example}
> A company grants 30,000 awards that vest after 3 years, and all are expected to vest. Each is worth $\$4.00$ at grant. The fair value is $\$4.00$, $\$5.00$ and $\$3.50$ at the ends of years 1, 2 and 3.
>
> > [!answer]-
> > - Paid in cash, the liability is $30{,}000(4.00)(1/3) = \$40{,}000$, then $30{,}000(5.00)(2/3) = \$100{,}000$, then $30{,}000(3.50) = \$105{,}000$.
> > - The expense is the change each year: $\$40{,}000$, $\$60{,}000$ and $\$5{,}000$.
> > - Paid in shares, the expense is $30{,}000(4.00)/3 = \$40{,}000$ every year, for a total of $\$120{,}000$.

> [!trap] Recording no cost because no cash is paid
> Options settled in shares cost the company no cash, but their grant-date value is still an expense.
