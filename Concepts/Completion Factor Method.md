---
aliases: ["Completion Factor", "Lag Method"]
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:c8a6e970825589f33e382619d6411c848b8fb8b5f69868db77ec20caeb44ee19
  sources:
    - "Lewis & Ellis for the SOA, IBNR report (2009), pp. 13-14, 23-29 and Appendix B — https://www.soa.org/globalassets/assets/files/research/projects/research-ibnr-report-2009.pdf (sha256 4068bbccd6707c147f76231bf298b212a1f0c9270b5054dd3cc324db7e742e55)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Completion Factor Method.md
---

The **Completion Factor Method** is a way of estimating a health insurer's [[Claim Reserve|claim reserve]] by dividing the claims paid so far for each month of incurral by the proportion of that month's ultimate claims expected to be paid by now. That proportion is the completion factor. The method, also called the development or lag method, is the health form of the [[Chain Ladder Method|chain ladder]] and starts from the same [[Development Triangle|triangle]] of claims by month incurred and month paid.

The completion ratio measures how much the cumulative paid claims of one incurral month grow from one duration to the next. At duration $t$, it is

> $$CR_t = \frac{CP_t}{CP_{t-1}}$$

- $CP_t$ is the cumulative claims paid through duration $t$, counted in months from the month of incurral.

The completion ratios at each duration are averaged over a chosen set of incurral months. The average may be over the last 3, 6 or 12 months, weighted by dollars, or taken without the highest and lowest. The completion factor at duration $t$ is

> $$CF_t = \frac{1}{CR_{t+1} \times CR_{t+2} \times \cdots \times CR_z}$$

- $CR_{t+1}, \dots, CR_z$ are the selected average ratios.
- $z$ is the last duration at which claims are paid.

The estimated incurred claims of the month are $CP_t/CF_t$, and its reserve is

> $$R = \frac{CP_t}{CF_t} - CP_t$$

> [!example]- What is the claim reserve at December 31? {Example}
> Claims are fully paid by duration 3. The selected completion ratios are $CR_1 = 1.60$, $CR_2 = 1.10$ and $CR_3 = 1.02$. The cumulative paid claims ($\$000$) are:
>
> | Month incurred | Duration | Paid to date |
> | :--- | ---: | ---: |
> | October | 2 | 1,650 |
> | November | 1 | 1,450 |
> | December | 0 | 900 |
>
> > [!answer]-
> > - $CF_2 = 1/1.02 = 0.9804$, $CF_1 = 1/(1.10 \times 1.02) = 0.8913$ and $CF_0 = 1/(1.60 \times 1.10 \times 1.02) = 0.5570$.
> > - October's reserve is $1{,}650 \times 1.02 - 1{,}650 = 33.0$.
> > - November's is $1{,}450 \times 1.122 - 1{,}450 = 176.9$.
> > - December's is $900 \times 1.7952 - 900 = 715.7$.
> > - The reserve is $33.0 + 176.9 + 715.7 = \$925.6$ thousand, and 77% of it comes from December.

## Recent months

The latest months have low completion factors, so their estimates are volatile. An insurer sets a credibility level, such as a completion factor of 50%, and uses the method only for months at or above it. Below that level it estimates incurred claims from exposure, as an expected [[Loss Ratio|loss ratio]] times earned premium or an expected claim cost per member per month times members. [[Claim Reserve#The completion factor method|The claim reserve page]] works an example. A [[Bornhuetter-Ferguson Method|Bornhuetter-Ferguson]] blend of the two is also used.

## Limitations and biases

The method assumes that recent months will be paid at the pace of the months behind the factors. Its limitations are:

| Situation | Effect on the reserve |
| :--- | :--- |
| Claims are paid faster than before | Too high, because more has been paid than the factor assumes |
| A backlog builds up | Too low, because less has been paid than the factor assumes |
| Slowly paid large claims in the historical months | Too high, because they lower the completion factors |
| A shift between types of service, such as inpatient to outpatient | Either way, because the services are paid at different speeds |
| A new or shrinking block | Volatile, because the data lack [[Credibility|credibility]] |

A change in premium rates doesn't affect the method, and neither should a change in deductibles or copayments that leaves the payment pattern alone. The size of the error depends on how fast claims complete. A 2009 Society of Actuaries study found lag methods to be the most common, with the highest standard deviation of the methods tested. Their mean error was in the low single digits for a fast-paying HMO Medicare block and about 28% for Medicare Supplement.

> [!example]- How far does faster claims payment bias the reserve for the latest month? {Example}
> December's incurred claims are really $\$1{,}600$ thousand. The completion factor is 0.5570, but a new claims system has already paid 70% of them.
>
> > [!answer]-
> > - Paid claims are $0.70 \times 1{,}600 = 1{,}120$.
> > - The estimate of incurred claims is $1{,}120/CF_0 = 1{,}120 \times 1.7952 = 2{,}010.6$, so the reserve is $890.6$.
> > - The reserve needed is $1{,}600 - 1{,}120 = 480$, so the method overstates it by $\$410.6$ thousand.

The remedies are to remove unusual claims before computing the ratios, to adjust the paid data for [[Claims Processing Changes|processing changes]] using counts of pending claims, and to compare past estimates with how the claims ran off.

> [!trap] Multiplying by the completion factor
> The completion factor is below 1, so paid claims are divided by it. A development factor is above 1 and multiplies.
