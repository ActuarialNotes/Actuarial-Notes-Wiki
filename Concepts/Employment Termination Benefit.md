---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:ebb6e187074b000d8d5f83b1d30996bb17603fabe08a7a514cb8f1fdf298bd38
  sources:
    - "IAS 19, paragraphs 103, 105, 109 to 112 and 159 to 170, as adopted in Commission Regulation (EU) 2023/1803, sha256:277e50295f33dee5ca91bf71bb735764145f3d8c613f270ad02ac80d4c10d57c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
    - "FASB, Statement No. 88, paragraph 15, sha256:b20b1398533b0dd9954f162d6bc7de4b6e3d164656920ad0afe74f1fc21ee003 — https://storage.fasb.org/fas88.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Employment Termination Benefit.md
---

An **Employment Termination Benefit** is a benefit an employer gives in exchange for ending someone's employment, not for the work they have done. It arises when the employer decides to end the employment, or when an employee accepts an offer to leave. Severance pay, salary in place of notice and an early retirement incentive are examples. Under [[IAS 19]] the liability and the expense are recorded in full on

> $$\text{Recognition Date} = \min(t_{\text{offer}},\ t_{\text{restructuring}})$$

- $t_{\text{offer}}$ is the date the employer can no longer withdraw the offer.
- $t_{\text{restructuring}}$ is the date it records the costs of a restructuring that includes the payments.

## When the offer can't be withdrawn

- **The employee chooses.** The date is the earlier of the employee's acceptance and the date a legal or contractual restriction stops the employer from withdrawing.
- **The employer decides.** It is the date a plan of termination is announced to the affected employees. The plan must be unlikely to change much, must give the number, jobs and locations of the people leaving and the expected completion date, and must be detailed enough for employees to know what they will get.

## Benefit for leaving or pay for staying

A payment that grows if the employee keeps working is partly pay for that work. The amount an employee would get by leaving at once is the termination benefit. The extra for staying is spread over the period worked.

> [!example]- How is this plant-closure package recorded under IAS 19? {Example}
> An employer announces that a plant will close in 8 months. The plan can't be withdrawn. Each of the 100 employees will receive $\$10{,}000$ if they leave before the closure and $\$26{,}000$ if they stay until it. The employer expects 80 to stay. Everything is paid within a year, so nothing is discounted.
>
> > [!answer]-
> > - Every employee gets at least $\$10{,}000$ for the end of their job, so the termination benefit is $100 \times 10{,}000 = \$1{,}000{,}000$, recorded at the announcement.
> > - The extra for staying is $26{,}000 - 10{,}000 = \$16{,}000$ each, or $80 \times 16{,}000 = \$1{,}280{,}000$.
> > - It is a short-term benefit for service, recorded at $1{,}280{,}000/8 = \$160{,}000$ a month.
> > - Recording the whole $\$2{,}280{,}000$ at the announcement would charge the 8 months of work before it is done.

## What isn't a termination benefit

A benefit paid however the employment ends is a post-employment benefit, even if it is called a termination indemnity. The same is true of a benefit paid to someone who resigns without an offer or who reaches a mandatory retirement age. If a plan pays more to people the employer lets go than to people who resign, only the difference is a termination benefit.

## Measurement

- An improvement to a pension, such as unreduced early retirement, is measured like any post-employment benefit.
- A payment due within 12 months of the end of the reporting year is recorded undiscounted.
- A later payment is discounted, and later changes in it go to profit or loss.
- Nothing is attributed to past service, because the benefit isn't given for service.

## When a business is discontinued

Closing an operation often sets off several of these entries at once, and each is measured separately:

| Part of the event | Entry under IAS 19 |
| :--- | :--- |
| Active members stop earning benefits | [[Plan Curtailment\|Curtailment]], a [[Past Service Cost\|past service cost]] or credit |
| Severance and early retirement incentives | Termination benefits |
| [[Annuity Purchase\|Annuities]] bought or lump sums that end the obligation outside the plan's usual terms | Settlement gain or loss |

All three go to profit or loss. The timing is tied together: a curtailment is recorded no later than the related termination benefits.

> [!example]- What does the closure of this division cost in profit or loss under IAS 19? {Example}
> Amounts are in $\$$ millions. Closing a division stops future raises from counting for its members, which lowers the pension obligation by 6. Severance is 9. An early retirement incentive adds 4 to the obligation. The plan then buys annuities for 53 that settle pensions valued at 50.
>
> > [!answer]-
> > - The curtailment is a past service credit of 6.
> > - Termination benefits are $9 + 4 = 13$.
> > - The settlement loss is $53 - 50 = 3$.
> > - The total cost is $-6 + 13 + 3 = 10$.
> > - The plan's surplus or deficit changes only by the parts that touch the plan: $-6 + 4 + 3 = 1$ worse. The severance is a separate liability of the employer.

## U.S. rules

[[ASC 715]] separates two kinds. **Special termination benefits**, offered for a short time only, are recorded when employees accept and the amount can be estimated. **Contractual termination benefits**, which the plan already promises if a specified event occurs, are recorded when it is probable that employees will be entitled to them and the amount can be estimated.

> [!trap] Waiting until the severance is paid
> The expense belongs to the period when the employer is committed, which can be the year before anyone leaves or is paid.
