---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b972d71dac17ec08748a5af60d59108a0f9a30f40efb1593cf344039d7fa08fa
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Completion Factor Method.md
---

The **Completion Factor Method** estimates the claims incurred in each past month by dividing the claims paid to date for that month by the share expected to have been paid by now. It is the usual method for [[Claim Reserve|claim reserves]] on short-term medical, dental and drug benefits, and it is also called the *lag* or *development* method.

The share of a month's ultimate claims paid by the end of lag $k$ is its completion factor. If claims are complete at lag $n$, so that $CF_n = 1$, the completion factor at lag $k$ is

> $$CF_k = \frac{CF_{k+1}}{f_k}$$

- $f_k$ is the age-to-age factor, the cumulative claims paid by lag $k+1$ divided by the cumulative claims paid by lag $k$.

The estimated ultimate claims of incurral month $m$, now at lag $k$, is

> $$\hat{C}_m = \frac{P_m}{CF_k}$$

- $P_m$ is the claims incurred in month $m$ and paid to date.

The reserve for the month is $\hat{C}_m - P_m$, and the reserve for the block is the sum over the incurral months.

> [!example]- What is the claim reserve for this dental block at the end of April? {Example}
> Cumulative paid claims ($\$000$) by incurral month and lag are below. Claims are complete at lag 3. Age-to-age factors are dollar-weighted.
>
> | Incurred | Lag 0 | Lag 1 | Lag 2 | Lag 3 |
> | :--- | ---: | ---: | ---: | ---: |
> | January | 300 | 540 | 594 | 600 |
> | February | 310 | 565 | 620 | |
> | March | 290 | 520 | | |
> | April | 320 | | | |
>
> > [!answer]-
> > - The age-to-age factors are $f_0 = 1{,}625/900 = 1.8056$, $f_1 = 1{,}214/1{,}105 = 1.0986$ and $f_2 = 600/594 = 1.0101$.
> > - Working back from $CF_3 = 1$, the completion factors are $CF_2 = 0.9900$, $CF_1 = 0.9011$ and $CF_0 = 0.4991$.
> > - February's reserve is $620/0.9900 - 620 = 6.3$.
> > - March's reserve is $520/0.9011 - 520 = 57.1$.
> > - April's reserve is $320/0.4991 - 320 = 321.2$.
> > - January is complete, so the total reserve is $\$384.5$ thousand.

## Selecting the age-to-age factors

Each lag has several observed factors, one per incurral month. The actuary smooths them before multiplying:

| Choice | What it does |
| :--- | :--- |
| Average of the latest months, such as six | Follows recent payment speed |
| Average excluding the highest and lowest | Removes the effect of one unusual month |
| Dollar-weighted average | Gives months with more claims more weight |
| Factors from claims per member | Removes the effect of changing membership |

> [!example]- How do the simple and dollar-weighted averages differ for this shrinking block? {Example}
> A block is losing members. For three incurral months, oldest first, claims paid by lag 0 were $\$10{,}000$, $\$6{,}000$ and $\$2{,}000$. Claims paid by lag 1 were $\$15{,}000$, $\$9{,}600$ and $\$3{,}600$.
>
> > [!answer]-
> > - The observed factors are $1.50$, $1.60$ and $1.80$.
> > - The simple average is $(1.50 + 1.60 + 1.80)/3 = 1.633$.
> > - The dollar-weighted average is $28{,}200/18{,}000 = 1.567$.
> > - The dollar-weighted factor leans on the older, larger months. If the rise from $1.50$ to $1.80$ is a real slowdown in payment, it understates the reserve.

## The most recent months

A recent month has a low completion factor, so a small change in its paid claims moves the estimate a lot. SOA solutions replace or blend the estimate for months whose completion factor is below roughly 40% to 70%. Two replacements are common:

- A projection takes the claims per member per month (PMPM) of mature months, applies [[Trend|trend]] from the midpoint of that period to the midpoint of the recent month, and multiplies by current members.
- A [[Loss Ratio|loss ratio]] estimate multiplies earned premium by the expected loss ratio.

Blending the two with the completion factor as the credibility gives the [[Bornhuetter-Ferguson Method|Bornhuetter-Ferguson]] estimate, which is

> $$\hat{C}_m = CF_k \cdot \frac{P_m}{CF_k} + (1 - CF_k)\, E_m = P_m + (1 - CF_k)\, E_m$$

- $E_m$ is the expected claims of month $m$ from the projection or the loss ratio.

> [!example]- What is the latest month's reserve before and after blending? {Example}
> The latest month has paid claims of $\$1{,}200{,}000$ and a completion factor of $0.40$. The projection is $\$230$ PMPM on $12{,}000$ members.
>
> > [!answer]-
> > - The completion factor estimate is $1{,}200{,}000/0.40 = \$3{,}000{,}000$, a reserve of $\$1{,}800{,}000$.
> > - The projected claims are $12{,}000 \times 230 = \$2{,}760{,}000$.
> > - The blended reserve is $(1 - 0.40) \times 2{,}760{,}000 = \$1{,}656{,}000$.

## Completion factors above 1

Payments can exceed the ultimate amount when recoveries such as [[Coordination of Benefits|coordination of benefits]] or provider refunds arrive late. The completion factor is then above 1 and the reserve for that month is negative. An SOA solution accepts such a factor only when both of these hold:

1. The pattern has been consistent over time.
2. Any changes in business practices or provider contracts have been taken into account.

> [!example]- A month has paid claims of $\$505{,}000$ and a completion factor of $1.01$. What is its reserve? {Example}
> - The estimated ultimate claims are $505{,}000/1.01 = \$500{,}000$.
> - The reserve is $500{,}000 - 505{,}000 = -\$5{,}000$, the recoveries still expected.

## When the method fits

The method assumes that claims will be paid at the speed seen in the past. It works well when:

- both the incurred date and the paid date of each claim are recorded,
- the lag pattern is consistent,
- the incurral periods are short compared with the run-out,
- each valuation cell has enough claims, and
- earned premium or exposure is available to test the result.

It does not fit [[Provider Reimbursement|capitated]] services, because no claims are processed for them. Another product's completion factors do not fit a new line whose claims are paid at a different speed. [[Actuarial Standards of Practice|ASOP 5]] suggests checking the result against earned premium or exposure, as a loss ratio or a PMPM.

## Limitations and biases

A change such as [[Claims Processing Changes|faster claims processing]] or [[Seasonality|seasonality]] makes the historical factors wrong for the current months:

| Change | Effect on payment | Reserve from historical factors |
| :--- | :--- | :--- |
| Claims are processed faster | Recent months are more complete | Too high |
| A backlog builds up | Recent months are less complete | Too low |
| More inpatient claims, which take longer to settle | Recent months are less complete | Too low |
| An unusually large claim is paid early | Paid claims are unusually high | Too high |
| Deductibles make claims seasonal | Early and late months of the year complete differently | Depends on the month |

> [!example]- How large is the error when claims start to be paid faster? {Example}
> The historical completion factor at lag 1 is $0.60$. A new system pays claims faster, and the true completion is now $0.66$. The month's true ultimate claims are $\$1{,}000$ thousand.
>
> > [!answer]-
> > - Claims paid to date are $0.66 \times 1{,}000 = 660$.
> > - The method estimates $660/0.60 = 1{,}100$ and a reserve of $440$.
> > - The true reserve is $340$, so the method holds $\$100$ thousand too much.

> [!trap] Multiplying by the completion factor
> A completion factor is a share already paid, so paid claims are divided by it. Paid claims of $320$ at a factor of $0.4991$ give $641$, not $160$.
