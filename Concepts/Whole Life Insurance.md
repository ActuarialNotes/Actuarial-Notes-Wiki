---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:70b77ecb9fa9e81aa4b20b4b805954023c26659b027d9285151f7f8f6b46a92b
  sources:
    - "Struppeck, Life Contingencies Study Note for CAS Exam S (revised 9/19/2015), ch.3 pp.5-8 (whole life = unlimited term; $1 at the end of the year of death; recursion and sum; term, endowment and pure endowment; 1 = d ä_x + A_x; level premium; second moment at double the force of interest), ch.5 p.10 (the premium is fixed for future years), appendix p.14 (P = 0.010888), sha256:8ea3f762df47e0c143b217219e7aa7033709e55f2a6378de25ed385673e3a849 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Struppeck.pdf"
    - "CAS Exam MAS-I Tables, Illustrative Life Table at i = 0.06, PDF p.4 (read as an image), sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf"
    - "Slud, Actuarial Mathematics and Life-Table Statistics (Univ. of Maryland, (c)2001), §4.1 pp.98-100 (whole life, term, pure endowment nEx = v^n npx, endowment insurance), §4.2 p.108 eq.(4.24) (benefit at the moment of death), sha256:dccaca6b0e9f58a2f472390538e901660d0a45eb816e2869657718735c2b80bb — https://www.math.umd.edu/~slud/s470/BookChaps/01Book.pdf"
    - "SOA Exam MLC Sample Solutions (MLC-09-16, 2016), Q2 p.2 (Ā_x = μ/(μ+δ); whole life as term plus nEx A_{x+n}), Q14 p.10 (²Ā_x = μ/(μ+2δ)) and Q16 p.10 (1000P_40 = 10.89), sha256:791e13b42b926bfe8abe54f489fa6767aa508c9c0419bfa2340a24e9a2ea37f7 — https://www.soa.org/globalassets/assets/files/edu/edu-2014-spring-mlc-sol.pdf"
    - "Hartman, Stat 344 Life Contingencies I, Chapter 6 (BYU), slides 2 and 5-7 (net premiums; universal life's flexible payments; equivalence principle: EPV of benefits = EPV of net premiums), sha256:b7bfa80a3eaef1aa9c7b1418eb85c4e8a534c63b059ef057b1495587668cbfe8 — https://hartman.byu.edu/docs/344Files/Stat344_Chapter6.pdf"
    - "Hartman, Stat 344 Life Contingencies I, Chapter 7 (BYU), slide 7 (the premium basis is the set of assumptions used originally to calculate the premiums), sha256:cbbe5557144ffe76b2b98796597a9451819a8eadc3fc8bfd46614233c431d6da — https://hartman.byu.edu/docs/344Files/Stat344_Chapter7.pdf"
    - "NAIC, Life Insurance Buyer's Guide (c)2026, p.5 (whole life: set premium schedule; universal life: flexible premium pattern), sha256:c7439cde01522328eca7eab1a7323e5ca193ed8af7d21deb80bda6ae9f36837a — https://content.naic.org/sites/default/files/publication-lig-lp-consumer-life.pdf"
    - "NAIC Life Insurance Buyer's Guide as adopted at Ill. Admin. Code tit. 50, pt. 930, exh. B (LII), sections Cash Value Life Insurance (premium above term at the start builds the cash value; policy loans; unpaid loan and interest subtracted), Whole Life (covers for life if premiums are paid; generally the same premium), Universal Life (policy account), sha256:63fd04a11145a404600bda86539dfb0b5d0ca3d26d2ccba09323a3ff7f261ab7 — https://www.law.cornell.edu/regulations/illinois/Ill-Admin-Code-tit-50-930-Exhibit-B"
    - "NAIC Standard Nonforfeiture Law for Life Insurance (Model 808, January 2014), Section 2A-C pp.1-2 (paid-up nonforfeiture benefit on default; cash surrender value after 3 full years of premiums, ordinary insurance), sha256:627c7440efe9047fbd0e941b19c90efe0e39a3920cc95ec960db2e9e9cd416b9 — https://content.naic.org/sites/default/files/model-law-808.pdf"
    - "CAS Exam MAS-I Content Outline 2026, Domain A tasks 1-6 and readings (p.3), reading list (p.6: Ross A1-A6, including sections 9.1-9.6; Struppeck A5-6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Whole Life Insurance.md
---

![[Media/Figures/Whole_Life_Insurance.svg|340]]

A **Whole Life Insurance** is a life insurance contract with no fixed term that pays a benefit on the death of the insured, whenever death occurs. For a benefit of 1 paid at the end of the year of death of $(x)$, the actuarial present value, $A_x$, is

> $$A_x = \sum_{k=0}^{\infty} v^{k+1}\,{}_kp_x\,q_{x+k}$$

- $v = 1/(1+i)$ is the discount factor at the annual interest rate $i$.
- ${}_kp_x\,q_{x+k}$ is the probability that $(x)$ survives $k$ years and dies in the following year, when the benefit is paid at time $k + 1$.

$A_x$ is the expected value of the present value $Z = v^{K_x + 1}$, where the curtate future lifetime $K_x$ is the number of whole years $(x)$ lives. A benefit of $B$ has actuarial present value $B\,A_x$. On the exam $A_x$ is often read from a table, such as the Illustrative Life Table at $i = 0.06$.

> [!example]- A life table has $l_{60} = 1{,}000$, $l_{61} = 950$, $l_{62} = 870$, $l_{63} = 740$ and $l_{64} = 0$. The interest rate is $i = 0.05$. What is $A_{60}$? {Example}
> - The probabilities of death in years 1 to 4 are $d_{60+k}/l_{60}$: $0.05$, $0.08$, $0.13$ and $0.74$.
> - Each is discounted from the end of its year, so $A_{60} = 0.05v + 0.08v^2 + 0.13v^3 + 0.74v^4$ with $v = 1/1.05$.
> - $A_{60} = 0.8413$.

## Recursion for whole life insurance

Conditioning on the first year, either $(x)$ dies and 1 is paid at time 1, or $(x)$ survives and then holds a whole life insurance on $(x+1)$. The actuarial present value therefore satisfies

> $$A_x = v\,q_x + v\,p_x\,A_{x+1}$$

When the interest rate differs by year, $v$ is the discount factor for the first year. When the mortality of one year changes, the recursion gives the new value from the unchanged value at the next age.

> [!example]- The Illustrative Life Table at $i = 0.06$ gives $1000q_{40} = 2.78$ and $1000A_{41} = 168.69$. What is $A_{40}$? {Example}
> - The survival probability is $p_{40} = 1 - 0.00278 = 0.99722$.
> - $A_{40} = \frac{0.00278 + 0.99722 \times 0.16869}{1.06} = 0.16132$, which is the table's $1000A_{40} = 161.32$.

## Relation to the life annuity-due

A unit invested now earns interest $d$ at the start of each year while $(x)$ is alive and is returned at the end of the year of death. Its value of 1 is therefore $d\,\ddot{a}_x + A_x$, where $\ddot{a}_x$ is the [[Life Annuity|whole life annuity-due]]. The whole life insurance is

> $$A_x = 1 - d\,\ddot{a}_x$$

- $d = i/(1+i)$ is the annual discount rate.

Equivalently, $\ddot{a}_x = (1 - A_x)/d$.

> [!example]- With $A_{60} = 0.8413$ at $i = 0.05$, what is $\ddot{a}_{60}$? {Example}
> - The discount rate is $d = 0.05/1.05 = 0.047619$.
> - $\ddot{a}_{60} = (1 - 0.8413)/0.047619 = 3.333$.

## Level annual premium

A level premium $P$ paid at the start of each year while $(x)$ is alive has actuarial present value $P\,\ddot{a}_x$. By the equivalence principle, the actuarial present value of the premiums equals that of the benefit, so the net premium for a benefit $B$ is

> $$P = \frac{B\,A_x}{\ddot{a}_x}$$

For a benefit of 1, $P + d = 1/\ddot{a}_x$. If premiums are paid for at most $n$ years, $\ddot{a}_x$ is replaced by the temporary annuity-due $\ddot{a}_{x:\overline{n}|}$. Net premiums are fixed at issue on the pricing basis.

> [!example]- What is the level annual net premium for a whole life insurance of 1,000 on $(40)$? {Example}
> The Illustrative Life Table at $i = 0.06$ gives $A_{40} = 0.16132$ and $\ddot{a}_{40} = 14.8166$.
>
> > [!answer]-
> > - The actuarial present value of the benefit is $1{,}000 \times 0.16132 = 161.32$.
> > - The premium is $P = 161.32/14.8166 = 10.89$.

## Variance of the present value

The second moment of $Z = v^{K_x+1}$ is $A_x$ calculated at the discount factor $v^2$, that is, at double the force of interest. It is written ${}^2A_x$, and the variance of the present value is

> $$\text{Var}(Z) = {}^2A_x - (A_x)^2$$

${}^2A_x$ satisfies the same recursion as $A_x$ with $v^2$ in place of $v$. For a benefit of $B$, the variance is $B^2$ times this.

> [!example]- With the first example's life table at $i = 0.05$, what is the variance of the present value of whole life insurance of 1 on $(60)$? {Example}
> - The second moment is ${}^2A_{60} = 0.05v^2 + 0.08v^4 + 0.13v^6 + 0.74v^8 = 0.70904$.
> - The variance is $0.70904 - 0.8413^2 = 0.00128$.

## Benefit paid at the moment of death

If the benefit is paid at the moment of death, its present value is $e^{-\delta T_x}$, where $\delta$ is the force of interest, and its actuarial present value is

> $$\bar{A}_x = \int_0^\infty e^{-\delta t}\,{}_tp_x\,\mu_{x+t}\,dt$$

Under a constant force of mortality $\mu$, $\bar{A}_x = \mu/(\mu + \delta)$. The second moment ${}^2\bar{A}_x$ is $\bar{A}_x$ at $2\delta$.

> [!example]- What are $\bar{A}_x$ and the variance of the present value? {Example}
> A life has a constant force of mortality $\mu = 0.02$, and the force of interest is $\delta = 0.05$.
>
> > [!answer]-
> > - $\bar{A}_x = 0.02/(0.02 + 0.05) = 0.2857$.
> > - ${}^2\bar{A}_x = 0.02/(0.02 + 0.10) = 0.1667$.
> > - The variance is $0.1667 - 0.2857^2 = 0.0850$.

## Related insurances

A [[Term Life Insurance|term insurance]] $A^{1}_{x:\overline{n}|}$ pays only on death within $n$ years. A [[Pure Endowment|pure endowment]] pays 1 at time $n$ if $(x)$ is alive then, and its actuarial present value is

> $${}_nE_x = v^n\,{}_np_x$$

A whole life insurance is a term insurance for $n$ years followed by a whole life insurance bought at age $x + n$ if $(x)$ survives, so $A_x = A^{1}_{x:\overline{n}|} + {}_nE_x\,A_{x+n}$. An [[Endowment Insurance|endowment insurance]] is a term insurance plus a pure endowment.

## Whole life insurance as a product

Whole life insurance provides coverage for life as long as premiums are paid. Its premiums follow a fixed schedule and are usually level, so they are higher than the premiums for the same amount of term insurance at the same age, and the excess builds a cash value. The owner can borrow against the cash value, and an unpaid loan with its interest is deducted from the death benefit. If premiums stop, the Standard Nonforfeiture Law requires a paid-up benefit, and after premiums have been paid for at least three full years, a cash surrender value. [[Universal Life Insurance|Universal life insurance]] differs in having flexible premiums and an account value.

> [!trap] Using $i$ in place of $d$
> The relation is $A_x = 1 - d\,\ddot{a}_x$ with $d = i/(1+i)$, not $i$. At $i = 0.06$ with $\ddot{a}_{40} = 14.8166$, $A_{40} = 1 - 0.056604 \times 14.8166 = 0.1613$, not $1 - 0.06 \times 14.8166 = 0.1110$.
