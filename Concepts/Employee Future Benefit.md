---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:4cc908bc852c7e2bbac672873db938b0f61910d1d4d5430c7f5a792b76879623
  sources:
    - "Commission Regulation (EU) 2023/1803, IAS 19, paragraphs 8 to 157, sha256:262cc31ac894ae7813cd1102bce8ec8b852307be358b8c64fb461c33cdfabb07 — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
    - "CIA, Standards of Practice (April 1, 2026), Part 6000, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Employee Future Benefit.md
---

An **Employee Future Benefit** is a benefit that an employer promises for its employees' service and pays later, often after they stop working. Examples are pensions, health and life insurance in retirement, long-term disability benefits paid by the employer, and sick days that can be saved. Canadian accounting and actuarial standards use the term for the whole group, so it is wider than [[Post-Employment Benefit|post-employment benefits]].

The employer's liability for a benefit earned over years of service is the **defined benefit obligation**. For one employee it is

> $$\text{DBO} = \text{EPV} \times \frac{s}{S}$$

- $\text{EPV}$ is the expected present value of all the benefits, allowing for deaths, departures, cost increases and interest.
- $s$ is the service given to date.
- $S$ is the service that earns the full benefit.

The cost of one more year of service, the **current service cost**, is $\text{EPV}/S$. This is the [[Projected Unit Credit Method|projected unit credit method]].

> [!example]- What are the obligation and next year's cost for this retiree health promise? {Example}
> An employee joined at 45 and is now 55. The plan pays for health cover from age 60 to anyone with 15 years of service. At 60 the cover is worth $\$80{,}000$. The chance of still being employed at 60 is 85%, and interest is 5%. Take the service cost at the start of the year.
>
> > [!answer]-
> > - $\text{EPV} = 0.85 \times 80{,}000 / 1.05^5 = \$53{,}280$.
> > - The obligation is $53{,}280 \times 10/15 = \$35{,}520$.
> > - The current service cost is $53{,}280/15 = \$3{,}552$.
> > - Interest is $0.05 \times (35{,}520 + 3{,}552) = \$1{,}954$.
> > - The obligation expected in a year is $\$41{,}025$, the sum of the three.

A benefit that is the same whatever the service, such as many disability benefits, is not spread this way. Its whole cost is recorded when the event that triggers it happens.

## IAS 19

Canadian employers that report under international standards, including public companies, use IAS 19, *Employee Benefits*. It sorts benefits into four groups:

| Group | Examples | Gains and losses |
| :--- | :--- | :--- |
| Short-term | Wages, health claims of active employees | Not measured with actuarial assumptions |
| Post-employment | Pensions, retiree health and life | Other comprehensive income, never moved to profit later |
| Other long-term | Long-term disability, long-service awards | Profit or loss at once |
| Termination | Payments for ending employment early | Depends on the kind of benefit |

For post-employment benefits:

- The [[Discount Rate|discount rate]] is the market yield on high-quality corporate bonds of similar currency and term.
- Benefits are attributed to service until further service earns no material extra benefit.
- Service cost and net interest go to profit or loss. Net interest is the discount rate times the obligation less plan assets.
- A change to the plan that alters benefits already earned, a **past service cost**, is an expense at once.
- Medical cost assumptions include both inflation and the change in the use of services with age.

> [!example]- Where does each part of this year's change go under IAS 19? {Example}
> An unfunded retiree health plan has an obligation of $\$5{,}000{,}000$ at the start of the year and a discount rate of 5%. Service cost is $\$300{,}000$, taken at the year end, and benefits of $\$200{,}000$ are paid at the year end. At that date, a new trend assumption makes the obligation $\$5{,}600{,}000$.
>
> > [!answer]-
> > - Net interest is $0.05 \times 5{,}000{,}000 = \$250{,}000$.
> > - The expense in profit or loss is $300{,}000 + 250{,}000 = \$550{,}000$.
> > - The expected obligation is $5{,}000{,}000 + 550{,}000 - 200{,}000 = \$5{,}350{,}000$.
> > - The actuarial loss is $5{,}600{,}000 - 5{,}350{,}000 = \$250{,}000$, which goes to other comprehensive income.

## Other accounting standards

| Standard | Used by | Actuarial gains and losses on retiree benefits |
| :--- | :--- | :--- |
| Section 3462 | Private enterprises in Canada | Recognized at once, in net income |
| Section 3463 | Not-for-profit organizations in Canada, such as universities | Recognized at once, directly in net assets |
| PS 3250 and PS 3255 | Canadian governments, school boards and municipalities | Spread over the expected average remaining service life of the employees |
| ASC 715 and ASC 712 | U.S. reporters | Usually other comprehensive income, then moved to income over time |

Until 2014, private enterprises could spread gains and losses too. Section 3462 ended that, so a change in discount rates now reaches their earnings in the year it happens. PS 3250 covers retirement benefits, and PS 3255 covers benefits after employment but before retirement, such as disability.

> [!example]- How does each employer record an actuarial loss of $\$12$ million? {Example}
> A private company, a university and a city each have a retiree health plan with this loss. The city's employees have an average remaining service life of 12 years, and it starts spreading the loss next year.
>
> > [!answer]-
> > - The private company's net income falls by $\$12$ million this year, before tax.
> > - The university reduces net assets by $\$12$ million this year. The loss doesn't pass through its yearly result.
> > - The city adds $12/12 = \$1$ million to expense in each of the next 12 years.
> > - At the end of this year the city's reported liability is $\$12$ million below its obligation, and the notes show the gap as an unamortized loss.

## The actuary's work

Part 6000 of the CIA's Standards of Practice covers plans of this kind that are not pensions, whether funded or not. It doesn't apply where an insurance contract has moved all future payments to an insurer. For financial reporting, the preparers of the financial statements may choose the assumptions, and the actuary's report says on whose judgment they rest.

> [!trap] Discounting with the return on the employer's assets
> An unfunded plan still needs a discount rate, and under IAS 19 it comes from corporate bond yields. The employer's own expected return would make the promise look cheaper than it is.
