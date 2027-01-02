---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:7a48dbffa86573b18d8ac12b084a7d1674908ee09df975b8f6ce37b8616c9ea0
  sources:
    - "SOA Probability Exam (Exam P) syllabus, January 2027, Topic 2 outcomes e and f: amount an insurance company pays given deductibles, coinsurance percentages, benefit limits and inflation; moments of the loss and payment random variables (PDF p.3); 'Risk and Insurance' concepts expected (PDF pp.1, 7), sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf"
    - "Anderson & Brown, Risk and Insurance (SOA study note P-21-05), policyholder or designated beneficiary, premiums (PDF pp.2-3); losses reasonably independent, stores in one area against fire (PDF p.6); §VI coinsurance, deductibles: 500 deductible, 2000 loss pays 1500, reasons incl. expense, premium savings, incentive to prevent losses (PDF p.7); benefit limits: upper bound on how much the insurer will pay for any loss; health policy 80% of the lesser of 5000 and cost, 6000 -> 4000; maximum claim payment 12,500 (PDF pp.8-9), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf"
    - "Frees et al., Loss Data Analytics (open text), Ch.3 Modeling Loss Severity, §3.4.1 ordinary deductible, moral hazard, Y^L=(X-d)+, Y^P, F_YL, E(Y^L)=int_d^inf S, E(Y^P)=E(Y^L)/(1-F(d)), LER, exponential memoryless per payment; §3.4.2 X^u, Pr(Y=u)=1-F(u), E[(X^u)^k]=int_0^u x^k f + u^k(1-F(u)) = int_0^u k x^(k-1) S; §3.4.3 coinsurance alpha after deductible and limit, Y^L=alpha[(X^u)-(X^d)], maximum payment alpha(u-d) with u the maximum covered loss; inflation (1+r)X with d and u unchanged; exercise 'maximum covered loss of 25 (policy limit 20)' with deductible 5, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
    - "SOA, Tables for Exam C (Fall 2009), A.3.3.1 exponential E[X^x]=theta(1-e^{-x/theta}) (PDF p.11), sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf"
    - "SOA Exam FAM syllabus, October 2026, loss elimination ratio and the effect of inflation (PDF p.2); Topic 10 future loss random variables, equivalence principle, policy values (PDF p.7), sha256:90172025d8bd9d69e18e974fdee447963e54258e5f0e419aa3ef5b7d3e55a00e — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-10-fam-syllabus.pdf"
    - "SOA Exam ALTAM syllabus, October 2026, reserves for long-term life and health insurance (PDF pp.4-5), sha256:44b64a78219337f43387cb52837c7c2ce590ae2b97321d6e8e4e29ab2cd38c5e — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-10-altam-syllabus.pdf"
    - "Valdez, STT 456 Policy Values slides (MSU, 2015), future loss random variable L_t = PVFB_t - PVFP_t; policy value tV = E[L_t] (PDF p.6), sha256:3ace4861349a3e83d119f5e4b1490970d1fc3dc70409fc2213e0584b1c255a5f — https://users.math.msu.edu/users/valdezea/stt456s15/STT456Weeks2to4-S2015.pdf"
    - "Hartman, Stat 344 Chapter 6 slides (BYU), equivalence principle: EPV of benefits equals EPV of premiums (PDF pp.5-7), sha256:b7bfa80a3eaef1aa9c7b1418eb85c4e8a534c63b059ef057b1495587668cbfe8 — https://hartman.byu.edu/docs/344Files/Stat344_Chapter6.pdf"
    - "SOA Probability Exam (Exam P) syllabus, November 2026, Topic 2 outcome: amount an insurer pays given policy information incl. deductibles, coinsurance percentages, benefit limits, inflation (PDF p.3); Topic 3 Multivariate Random Variables outcomes (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "Frees et al., Loss Data Analytics (open text), §3.4.1 F_{Y^L}(y) = F_X(y + d) under a deductible; §3.4.3 Y^L = α(X − d) above the deductible, read 2027-01-02, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Loss Random Variable.md
---

![[Media/Figures/Loss_Random_Variable.svg|340]]

A **Loss Random Variable** $X$ is the ground-up amount of a loss, before any policy provision such as a [[Deductible|deductible]], a [[Coinsurance Percentage|coinsurance percentage]] or a [[Benefit Limit|benefit limit]] is applied. The insurer's payment is a function of the loss. Under an ordinary deductible $d$, the payment is

> $$(X - d)_+ = \begin{cases} 0 & X \le d \\ X - d & X > d \end{cases}$$

Losses at or below the deductible produce no payment, and larger losses are reduced by $d$. The payment is a [[Payment Random Variable|payment random variable]], with its own distribution, mean and variance.

> [!example]- What is the expected payment? {Example}
> A loss is 0, 500, 2,000 or 5,000 with probabilities 0.5, 0.3, 0.15 and 0.05. The policy has a deductible of 250.
>
> > [!answer]-
> > - The payments on the four losses are 0, 250, 1,750 and 4,750.
> > - Weighting each by its probability:
> >
> > > $$
> > > \begin{aligned}
> > > & E[(X - 250)_+] \\
> > > &= 0.3(250) + 0.15(1750) + 0.05(4750) \\
> > > &= 75 + 262.5 + 237.5 \\
> > > &= 575
> > > \end{aligned}
> > > $$

## Expected payment under a deductible

For a continuous loss with density $f(x)$, the expected payment per loss is

> $$E[(X - d)_+] = \int_d^{\infty} (x - d)\,f(x)\,dx$$

It is also the area under the survival function above the deductible:

> $$E[(X - d)_+] = \int_d^{\infty} \big(1 - F(x)\big)\,dx$$

- $F(x)$ is the cumulative distribution function of the loss.

> [!example]- Losses are exponential with mean 1,000, with a deductible of 500. What is the expected payment per loss? {Example}
> - The survival function is $1 - F(x) = e^{-x/1000}$.
> - Integrating it above the deductible:
>
> > $$
> > \begin{aligned}
> > & E[(X - 500)_+] \\
> > &= \int_{500}^{\infty} e^{-x/1000}\,dx \\
> > &= 1000\,e^{-0.5} \\
> > &= 606.53
> > \end{aligned}
> > $$

> [!trap] $E[X] - d$ for the expected payment
> The payment is never negative, so its mean is more than $E[X] - d$. In the example above, $1000 - 500 = 500$ is too low. The expected payment is 606.53.

## A payment probability as a loss probability

A question about the payment becomes a question about the loss. Under a deductible $d$ and a coinsurance percentage $\alpha$, the payment exceeds $t$ exactly when the loss exceeds $d + t/\alpha$:

> $$
> \begin{aligned}
> & P\big(\alpha(X - d)_+ > t\big) = P\!\left(X > d + \frac{t}{\alpha}\right) \\
> & \text{for } t \ge 0
> \end{aligned}
> $$

- $\alpha(X - d)_+$ is the payment, with no limit on it.

> [!example]- What is the probability that the payment on a loss exceeds 1,500? {Example}
> Losses are exponential with mean 2,000. A policy has a deductible of 250 and pays 75% of the excess.
>
> > [!answer]-
> > - The payment exceeds 1,500 when the excess exceeds $1500 / 0.75 = 2000$.
> > - That is a loss above 2,250.
> > - $P(X > 2250) = e^{-2250/2000}$, which is $0.3247$.

## On other exams

### The loss random variable in life insurance

On FAM and ALTAM, the loss random variable is the insurer's loss on a life policy. The loss at issue is

> $$L_0 = \text{PV of benefits} - \text{PV of premiums}$$

- PV is the present value at issue, a random variable through the time of death.

Under the [[Equivalence Principle|equivalence principle]], the premium is set so that $E[L_0] = 0$. A long-lived insured gives a negative loss. The loss at a later time is the [[Future Loss Random Variable|future loss random variable]], whose expected value is the [[Policy Value|policy value]].
