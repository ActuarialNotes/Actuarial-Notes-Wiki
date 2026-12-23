---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:053bcbb29e78b2b8a2695a8286a923dd030592b2e6189b8bd416dead83b98c8b
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Canada Pension Plan.md
---

The **Canada Pension Plan** (CPP) is the compulsory federal [[Social Insurance|social insurance]] program that pays retirement, disability, survivor's, children's and death benefits to people who have contributed from their employment earnings. It covers almost all workers aged 18 to 70 outside Quebec, where the similar Quebec Pension Plan (QPP) applies.

Dollar amounts on this page are for 2025, from the Office of the Chief Actuary's report on the plan as at December 31, 2024.

## Contributions

Contributions are paid on earnings between limits set each year:

| Limit | 2025 |
| :--- | ---: |
| Year's Basic Exemption (YBE) | $\$3{,}500$ |
| Year's Maximum Pensionable Earnings (YMPE) | $\$71{,}300$ |
| Year's Additional Maximum Pensionable Earnings (YAMPE) | $\$81{,}200$ |

The plan has a base part and an additional part. The additional part is an enhancement phased in from 2019 to 2025. It raises the retirement benefit from 25% to 33.33% of covered earnings. The combined employer and employee rates are:

| Part | Earnings | Combined rate |
| :--- | :--- | ---: |
| Base | YBE to YMPE | 9.9% |
| First additional | YBE to YMPE | 2.0% |
| Second additional | YMPE to YAMPE | 8.0% |

The employer and the employee each pay half. A self-employed person pays both halves. For an employee earning at least the YAMPE, the employee's contribution is

> $$C = 5.95\% \times (\text{YMPE} - \text{YBE}) + 4\% \times (\text{YAMPE} - \text{YMPE})$$

> [!example]- What does an employee earning $\$80{,}000$ contribute in 2025, and what does the employer pay? {Example}
> - On earnings up to the YMPE the employee pays $0.0595 \times (71{,}300 - 3{,}500) = \$4{,}034.10$.
> - On earnings above it the employee pays $0.04 \times (80{,}000 - 71{,}300) = \$348.00$.
> - The employee pays $\$4{,}382.10$ in total, and the employer pays the same amount.
> - A raise above $\$81{,}200$ would add nothing to either contribution.

## Retirement pension

A person can start the retirement pension from age 60. The normal age is 65. The base pension is 25% of average pensionable earnings over the contributory period. Past earnings are indexed to the average YMPE of the last five years, and the 17% of months with the lowest earnings are left out. The additional pension is based on the best 40 years of contributions made since 2019.

Starting at another age changes the pension permanently. The pension paid is

> $$R_x = R_{65}\,(1 - 0.006\,m) \quad \text{or} \quad R_{65}\,(1 + 0.007\,m)$$

- $R_{65}$ is the monthly pension with no age adjustment.
- $m$ is the number of months before 65 in the first form, and after 65 in the second, up to age 70.

> [!example]- What does the maximum base pension of $\$1{,}387.08$ a month become if it starts at 62, and at 70? {Example}
> - At 62, $m = 36$ and the reduction is $21.6\%$, so the pension is $1{,}387.08 \times 0.784 = \$1{,}087.47$.
> - At 70, $m = 60$ and the increase is $42\%$, so the pension is $1{,}387.08 \times 1.42 = \$1{,}969.65$.

## Disability pension

A contributor under 65 who is not receiving a retirement pension qualifies if both of these hold:

1. **The disability is severe and prolonged.** Severe means the person is regularly unable to do any substantially gainful work. Prolonged means it is long-continuing and of indefinite duration, or likely to result in death.
2. **Contributions are recent.** They were made in at least four of the last six years, on earnings of at least 10% of the YMPE. With 25 or more years of contributions, three of the last six years are enough.

The monthly pension is

> $$D = F + 0.75\,R$$

- $F$ is a flat amount, $\$598.49$ a month in 2025.
- $R$ is the retirement pension earned by the date of disability, with no age adjustment.

It becomes a retirement pension at 65. A person disabled before 65 while already receiving the retirement pension gets the flat amount on top of it.

> [!example]- What is the disability pension of a contributor whose earned retirement pension is $\$800$ a month? {Example}
> - The earnings-related part is $0.75 \times 800 = \$600$.
> - The monthly pension is $598.49 + 600 = \$1{,}198.49$.

## Benefits for the family

| Benefit | Paid to | Amount in 2025 |
| :--- | :--- | :--- |
| Survivor's pension, under 65 | Spouse or common-law partner | $\$233.50$ a month plus 37.5% of the contributor's pension |
| Survivor's pension, 65 or over | Spouse or common-law partner | 60% of the contributor's pension |
| Children's benefit | Each dependent child under 18, or 18 to 25 in full-time study, of a disabled or deceased contributor | $\$301.77$ a month |
| Death benefit | The estate | $\$2{,}500$ once |

## Effect on group disability plans

A group [[Disability Income Insurance|long-term disability]] plan usually reduces its benefit by the CPP or QPP disability pension. Approval by CPP therefore lowers the insurer's payments and its disabled life reserve. Before approval, the reserve can use the offset multiplied by the probability that CPP will approve the claim.

CLHIA Guideline G3 limits this offset. If the group benefit has no cost-of-living adjustment, it should not be reduced for government cost-of-living increases that occur after the benefit becomes payable.

> [!example]- What does this LTD plan pay before and after a CPP cost-of-living increase? {Example}
> A plan with no cost-of-living adjustment pays $\$4{,}000$ a month less the CPP disability pension. CPP approves $\$1{,}198.49$ a month from the date the LTD benefit starts. The next January CPP rises by 2%.
>
> > [!answer]-
> > - At first the plan pays $4{,}000 - 1{,}198.49 = \$2{,}801.51$.
> > - The CPP increase is $0.02 \times 1{,}198.49 = \$23.97$.
> > - The offset is frozen under Guideline G3, so the plan still pays $\$2{,}801.51$ and the claimant keeps the increase.

> [!trap] Using the wrong index
> Past earnings are indexed with average wages, through the YMPE, up to the date the pension starts. After that the pension rises with the Consumer Price Index.
