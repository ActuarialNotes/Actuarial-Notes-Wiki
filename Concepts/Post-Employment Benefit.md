---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a3545932e28a4f56fe438e4b49115c1b8c9898f4226a09e08f4ff2b68d2aa6e3
  sources:
    - "IAS 19 Employee Benefits (IFRS Foundation, 2026 issued), paragraphs 5, 8, 26-27, 120-130, 135-147 and 153-162 — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ias19.html (sha256 4f81a67b8200dd707b75b034bf847f2f351a2e7dffba5d098a9785eb711113df)"
    - "SOA study note GHVR-650-23, Supplemental Calculation Note for IAS 19 (Smart, updated by Kennedy, 2023), PDF pp.3-4, 14-16 and 18-20 — https://www.soa.org/globalassets/assets/files/edu/2024/spring/study-note/ghvr-650-f23revised.pdf (sha256 526245e0f3e6563a39c5fe6606ebfdd1de80d8d8757ff37a8adee5c3fe1e7b0d)"
    - "PwC Viewpoint, Pensions and employee benefits guide, 8.4 to 8.4.5 (22 September 2026) — https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/pensions-and-employee-benefitspeb/peb_guide/Chapter-8-PEB/84_Other_postemployment_benefits_4.html (sha256 df4dbad0fe36fd4959933bf6424697024f8f8496b1fa55628b5b81dd5afac215)"
    - "ASOP No. 6, Measuring Retiree Group Benefits Obligations (ASB, May 2014), section 3.12.1(d) — https://www.actuarialstandardsboard.org/wp-content/uploads/2015/04/asop006_177-3.pdf (sha256 30b457cef15641fc02fc10514ea2f2c056348b1abc7e043a098c5f6c6fb75f4e)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Post-Employment Benefit.md
---

A **Post-Employment Benefit** is a benefit an employer owes to people who have stopped working for it, earned in exchange for their service. The term covers different benefits under international and U.S. accounting standards, so the first step in any question is to see whose standard applies.

| Benefit | IFRS (IAS 19) | U.S. GAAP |
| --- | --- | --- |
| Pension | Post-employment | Pension |
| Medical or life coverage after retirement | Post-employment | Postretirement |
| Long-term disability benefits | Other long-term employee benefit | Postemployment (ASC 712) |
| Health coverage continued during long-term disability | Other long-term employee benefit | Postemployment (ASC 712) |
| Payment for ending employment early | Termination benefit | Postemployment or termination benefit |

IAS 19 uses the word for everything payable after employment is complete, other than short-term and termination benefits. ASC 712 uses it only for benefits to former or inactive employees after employment but before retirement.

## Liability and expense

Benefits paid after retirement are measured as in a pension plan, with the cost attributed to years of service. The valuation is on [[Retiree Group Benefits#Attribution, service cost and interest cost|Retiree Group Benefits]].

A benefit paid before retirement is often the same for everyone who qualifies, however long they have worked. The accounting then depends on whether the benefit grows with service:

- If the benefit grows with service, or under ASC 712 is vested, its cost is accrued while employees earn it. A severance plan paying two weeks of salary for each year of service is an example.
- If the benefit does not depend on service, no liability arises until the event happens. Under IAS 19 the whole expected cost of a disability benefit is recognized when the employee becomes disabled. Under ASC 712 the cost is recorded when payment is probable and can be reasonably estimated.

> [!example]- What does the employer record when this employee becomes disabled? {Example}
> An employer reporting under IAS 19 pays a disability benefit of $\$600$ a month to any disabled employee, for up to 24 months and whatever their service. An employee becomes disabled on the last day of the year. The chance of still being disabled is taken as 100% through the first year and 60% through the second. Payments are treated as made mid-year, and the discount rate is 5%.
>
> > [!answer]-
> > - The first year's payments of $\$7{,}200$ are worth $7{,}200/1.05^{0.5} = \$7{,}026$.
> > - The second year's are worth $0.60 \times 7{,}200/1.05^{1.5} = \$4{,}015$.
> > - The employer records an expense and a liability of $\$11{,}042$ this year, though it has paid nothing.
> > - Nothing is recorded in advance for healthy employees, because the benefit does not grow with their service.

## Remeasurements and disclosure

For post-employment benefits, IAS 19 puts actuarial gains and losses in other comprehensive income, which keeps them out of profit. For other long-term benefits such as disability, it puts them in profit or loss as they arise.

Disclosure differs in the same way. IAS 19 requires detailed disclosure of a defined benefit post-employment plan, including its assumptions and their sensitivity, but sets no specific disclosures for other long-term benefits.

## Managing the cost

The cost rises with the number of people on benefit, how long they stay on it, and [[Medical Cost Trend|medical cost trend]] where health coverage continues. When former employees must pay part of the price to keep coverage, those who take it may have higher claims on average, which is [[Adverse Selection|adverse selection]] against the plan. An employer can limit the cost by shortening the period of coverage or raising contributions, at the price of a less valuable benefit.

> [!trap] Treating long-term disability as post-employment under IAS 19
> IAS 19 lists long-term disability with other long-term benefits, which are paid during employment. Its gains and losses go through profit or loss.
