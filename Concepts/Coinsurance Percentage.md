---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:0367085927522bd602fefb8e21ed4cba6853cac40fbfec56212485ca3f2b6921
  sources:
    - "SOA Probability Exam (Exam P) syllabus, January 2027, Topic 2 outcomes e and f: amount an insurance company pays given deductibles, coinsurance percentages, benefit limits and inflation; moments of the loss and payment random variables (PDF p.3); 'Risk and Insurance' concepts expected (PDF pp.1, 7), sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf"
    - "Anderson & Brown, Risk and Insurance (SOA study note P-21-05), policyholder or designated beneficiary, premiums (PDF pp.2-3); losses reasonably independent, stores in one area against fire (PDF p.6); §VI coinsurance, deductibles: 500 deductible, 2000 loss pays 1500, reasons incl. expense, premium savings, incentive to prevent losses (PDF p.7); benefit limits: upper bound on how much the insurer will pay for any loss; health policy 80% of the lesser of 5000 and cost, 6000 -> 4000; maximum claim payment 12,500 (PDF pp.8-9), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf"
    - "Frees et al., Loss Data Analytics (open text), Ch.3 Modeling Loss Severity, §3.4.1 ordinary deductible, moral hazard, Y^L=(X-d)+, Y^P, F_YL, E(Y^L)=int_d^inf S, E(Y^P)=E(Y^L)/(1-F(d)), LER, exponential memoryless per payment; §3.4.2 X^u, Pr(Y=u)=1-F(u), E[(X^u)^k]=int_0^u x^k f + u^k(1-F(u)) = int_0^u k x^(k-1) S; §3.4.3 coinsurance alpha after deductible and limit, Y^L=alpha[(X^u)-(X^d)], maximum payment alpha(u-d) with u the maximum covered loss; inflation (1+r)X with d and u unchanged; exercise 'maximum covered loss of 25 (policy limit 20)' with deductible 5, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL), Thm 6.2 E(X+Y)=E(X)+E(Y), E(cX)=cE(X) (PDF p.239); Thms 6.7-6.8 V(cX)=c^2V(X), V(X+Y)=V(X)+V(Y) for independent (PDF p.267); Thm 6.9 V(Sn)=n sigma^2, V(An)=sigma^2/n (PDF p.268); Ex. 6.3.17 cov(X,Y)=E(XY)-E(X)E(Y), cov=0 if independent, converse not always true, V(X+Y)=V(X)+V(Y)+2cov (PDF p.289), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), Ch.11 coinsurance clause: notation I, L (loss after deductible), F, V, c, a, e; a=min(F/cV,1) (PDF p.221); I=L x F/(cV), I<=F, I<=L; e = L-I if L<=F, F-I if F<L<cV, 0 if cV<=L; 500,000 home insured 300,000 at 80%: 200,000 loss pays 150,000 (e 50,000), 350,000 loss pays 262,500 (e = F - I = 37,500) (PDF p.222), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf"
    - "CAS DISC-IA course outline, 3.d Applying Coinsurance and other Insurance to Value Provisions; 3.e Applying Property Insurance Limits and Deductibles; 5.e Examining HO-3 Property Conditions (PDF pp.2-3), sha256:e9ce8e88d95d49d9154b6aac841f04fec43c68392171d59ca1fca10b058dd50b — https://www.casact.org/sites/default/files/2022-12/DISC_IA.pdf"
    - "SOA Probability Exam (Exam P) syllabus, November 2026, Topic 2 outcome: amount an insurer pays given policy information incl. deductibles, coinsurance percentages, benefit limits, inflation (PDF p.3); Topic 3 Multivariate Random Variables outcomes (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Coinsurance Percentage.md
---

![[Media/Figures/Coinsurance_Percentage.svg|340]]

A **Coinsurance Percentage** is the share of each covered loss, after any [[Deductible|deductible]], that the [[Insurer|insurer]] pays. For a loss $X$, a deductible $d$ and a coinsurance percentage $\alpha$, the insurer's payment is

> $$Y = \alpha\,(X - d)_+$$

- $(X - d)_+$ is the excess of the loss over the deductible: $X - d$ when $X > d$, and 0 otherwise.
- $0 < \alpha \le 1$, and $\alpha = 1$ means no coinsurance.

The insured pays the deductible and the remaining share $1 - \alpha$ of the excess. The deductible comes off first, and the coinsurance percentage applies to what is left.

> [!example]- On a loss of 350, how much does the insurer pay, and how much does the insured keep? {Example}
> A policy has a deductible of 200 and a coinsurance percentage of 80%.
>
> > [!answer]-
> > - The excess over the deductible is $350 - 200 = 150$.
> > - The insurer pays $0.8 \times 150 = 120$.
> > - The insured keeps the deductible and 20% of the excess, $200 + 30 = 230$.

## Mean and variance of the payment

The payment is a fixed multiple of the excess, so its mean is

> $$E[Y] = \alpha\,E[(X - d)_+]$$

and its variance is

> $$\text{Var}(Y) = \alpha^2\,\text{Var}\big((X - d)_+\big)$$

With no deductible, the expected payment is $\alpha\,E[X]$. The standard deviation of the payment scales by $\alpha$.

> [!example]- What are the mean and variance of its payment? {Example}
> The excess over a deductible of 500 has mean 1,200 and variance 4,000,000. The insurer pays 80% of the excess.
>
> > [!answer]-
> > - The mean scales by $\alpha = 0.8$, so $E[Y] = 960$.
> > - The variance scales by $\alpha^2 = 0.64$.
> > - The variance of the payment is $0.64 \times 4{,}000{,}000$, which is $2{,}560{,}000$.

> [!example]- The excess over a deductible has variance 17,777.78. The insurer wants its payment to have variance 10,000. What coinsurance percentage does it need? {Example}
> - The variance of the payment is $\alpha^2 \times 17{,}777.78$.
> - Setting this to 10,000 gives $\alpha^2 = 0.5625$.
> - The coinsurance percentage is $\alpha = 0.75$.

> [!trap] $\alpha$ on the variance
> The variance takes $\alpha^2$, not $\alpha$. Multiplying a variance of 4,000,000 by 0.8 gives 3,200,000, which is too large. The right answer is 2,560,000.

## Coinsurance with a benefit limit

When a [[Benefit Limit|benefit limit]] $u$ caps the insurer's payment, the payment reaches $u$ when $\alpha(X - d) = u$, at the loss

> $$X = d + \frac{u}{\alpha}$$

> [!example]- What is the smallest loss on which the insurer pays the maximum? {Example}
> A policy has a deductible of 200, pays 80% of the excess, and caps its payment at 400.
>
> > [!answer]-
> > - The payment reaches 400 when $0.8(X - 200) = 400$.
> > - So $X - 200 = 500$.
> > - The insurer pays the maximum on every loss of at least 700.

## On other exams

### The coinsurance clause in property insurance

On a property policy (Exam 5, the DISCs), the coinsurance percentage $c$ is the share of the property's value $V$ the insured must carry as insurance. A policy with an amount of insurance $F$ pays each loss in proportion to how much of the required $cV$ it carries, through the apportionment ratio

> $$a = \min\!\left(\frac{F}{cV},\ 1\right)$$

The indemnity on a loss $L$, after any deductible, is

> $$I = \min(a\,L,\ F)$$

The coinsurance penalty is the part of a loss the insurer does not pay because of the clause. With no clause the policy would pay $\min(L, F)$, so the penalty is

> $$\text{Coinsurance Penalty} = \min(L,\ F) - I$$

- For a loss of at most $F$, the penalty is $(1 - a)\,L$.
- For a loss of at least $cV$, the penalty is 0.

A policy that carries at least $cV$ has $a = 1$ and pays the whole loss up to $F$. The clause penalizes underinsurance ([[Insurance to Value]]). It is not a share of every loss, as the Exam P coinsurance percentage is. Pricing it is on [[Coinsurance Rating]].

> [!example]- What is the indemnity on a loss of 100,000, and on a loss of 360,000? {Example}
> A home worth 400,000 is insured for 240,000 under an 80% coinsurance clause.
>
> > [!answer]-
> > - The required insurance is $0.8 \times 400{,}000 = 320{,}000$.
> > - The apportionment ratio is $a = 240{,}000 / 320{,}000$, which is $0.75$.
> > - On the loss of 100,000, the indemnity is $0.75 \times 100{,}000 = 75{,}000$, and the coinsurance penalty is 25,000.
> > - On the loss of 360,000, $0.75 \times 360{,}000 = 270{,}000$ is more than the amount of insurance, so the indemnity is 240,000. The coinsurance penalty is $240{,}000 - 240{,}000 = 0$.
