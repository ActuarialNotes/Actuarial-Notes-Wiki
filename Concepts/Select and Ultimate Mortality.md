---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:6006fda729305274fae71fdb021ab71b80256b88b8d7d0d960b2440c901b1de9
  sources:
    - "Howard, CIA2014 mortality tables (CIA, 2022), p. 6 and sections 4.3 and 6, sha256:31208251761d2a9499fd7f4dc83795b61a9177febd6f1747f61757b36862d72a — https://www.cia-ica.ca/publications/rp222040e/"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Select and Ultimate Mortality.md
---

**Select and Ultimate Mortality** is a mortality basis in which the rate depends on the age at issue and on the time since issue, until the effect of underwriting has worn off. The *select* rates apply during a fixed select period, and the *ultimate* rates, which depend on attained age alone, apply after it. For a select period of $s$ years, the mortality rate in policy year $t + 1$ is

> $$q_{[x]+t} = \begin{cases} \text{select rate for issue age } x & t < s \\ q_{x+t} & t \ge s \end{cases}$$

- $[x]$ is the age at which the life was selected, normally the issue age.
- $t$ is the number of years since issue.

A person who has just passed [[Underwriting|underwriting]] is less likely to die in the next year than someone of the same age who was underwritten long ago. During the select period, therefore, $q_{[x]+t} < q_{x+t}$ in general.

## Reading a table

A select table has one row per issue age. The row is read across for the select years and then down the ultimate column. The probability that a life selected at $x$ survives $n$ years is

> $${}_np_{[x]} = \prod_{t=0}^{n-1}\left(1 - q_{[x]+t}\right)$$

> [!example]- What is the chance that a new policyholder aged 40 dies within four years? {Example}
> The table has a select period of three years. All rates are per $1{,}000$.
>
> | Issue age | $q_{[x]}$ | $q_{[x]+1}$ | $q_{[x]+2}$ | $q_{x+3}$ | Age at $x + 3$ |
> | :---: | :---: | :---: | :---: | :---: | :---: |
> | 38 | 0.3 | 0.5 | 0.8 | 1.4 | 41 |
> | 39 | 0.3 | 0.6 | 0.9 | 1.5 | 42 |
> | 40 | 0.4 | 0.7 | 1.0 | 1.6 | 43 |
>
> > [!answer]-
> > - Read across the row for issue age 40. The four rates are $0.4$, $0.7$, $1.0$ and $1.6$ per $1{,}000$.
> > - The survival probability is $(0.9996)(0.9993)(0.9990)(0.9984) = 0.996305$.
> > - The probability of death within four years is $1 - 0.996305 = 0.003695$.
> > - The fourth rate is the ultimate rate at age 43, the same as for anyone else aged 43 who is past the select period.

## Choosing the select period

The effect of selection is measured by the ratio of the select rate to the ultimate rate at the same attained age, $q_{[x]+t}/q_{x+t}$. It starts well below $1$ and rises toward $1$ as the policy ages. The select period is a compromise:

- If it is too short, policies still showing some effect of selection enter the ultimate data. The ultimate rates may then be too low, and reserves on older business inadequate.
- If it is too long, less data is left to support the ultimate rates.

The Canadian Institute of Actuaries' CIA2014 table, built from the experience of policy years 2009 to 2019, uses a select period of 20 years. The earlier CIA life insurance tables, from C.A. 1969–75 to CIA9704, used 15. In the study behind CIA2014, the effect of selection continued past 15 years and grew smaller. [[Mortality Table Construction]] covers how the rates themselves are graduated.

## Effect on a valuation

A valuation needs each policy's issue age and issue date, as well as its attained age, to find the right rate. Two uses of the wrong column are common:

- Ultimate rates on recently issued policies overstate the expected claims, which overstates the [[Fulfilment Cash Flows|fulfilment cash flows]] of new business and can make a profitable group look [[Onerous Contract|onerous]].
- Select rates on lives that were never underwritten, or were underwritten long ago, understate the claims. Policyholders who keep a renewable [[Term Life Insurance|term]] policy through a large premium increase are an example, because the healthy ones tend to leave.

> [!example]- What does ignoring the select rates do to the expected claims on this new block? {Example}
> A block of $2{,}000$ new policies for $\$500{,}000$ each covers lives aged 45 at issue. The first-year select rate is $0.6$ per $1{,}000$, and the ultimate rate at age 45 is $1.5$ per $1{,}000$.
>
> - With the select rate, expected first-year claims are $2{,}000(500{,}000)(0.0006) = \$600{,}000$.
> - With the ultimate rate, they are $2{,}000(500{,}000)(0.0015) = \$1{,}500{,}000$.
> - The ultimate rate gives $2.5$ times the claims expected from newly underwritten lives.

> [!trap] Reading down the select column
> The second-year rate for a life selected at 40 is $q_{[40]+1}$, which is across the row. The entry below $q_{[40]}$ is $q_{[41]}$, the rate for a different person who has just been underwritten at 41.
