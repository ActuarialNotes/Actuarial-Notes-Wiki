---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:663b76853d4750ac85298972d9056427c18d20f608cd66c1340786eb4aa97664
  sources:
    - "SOA Probability Exam (Exam P) syllabus, January 2027, Topic 2 outcomes e and f: amount an insurance company pays given deductibles, coinsurance percentages, benefit limits and inflation; moments of the loss and payment random variables (PDF p.3); 'Risk and Insurance' concepts expected (PDF pp.1, 7), sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf"
    - "Anderson & Brown, Risk and Insurance (SOA study note P-21-05), policyholder or designated beneficiary, premiums (PDF pp.2-3); losses reasonably independent, stores in one area against fire (PDF p.6); §VI coinsurance, deductibles: 500 deductible, 2000 loss pays 1500, reasons incl. expense, premium savings, incentive to prevent losses (PDF p.7); benefit limits: upper bound on how much the insurer will pay for any loss; health policy 80% of the lesser of 5000 and cost, 6000 -> 4000; maximum claim payment 12,500 (PDF pp.8-9), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf"
    - "Frees et al., Loss Data Analytics (open text), Ch.3 Modeling Loss Severity, §3.4.1 ordinary deductible, moral hazard, Y^L=(X-d)+, Y^P, F_YL, E(Y^L)=int_d^inf S, E(Y^P)=E(Y^L)/(1-F(d)), LER, exponential memoryless per payment; §3.4.2 X^u, Pr(Y=u)=1-F(u), E[(X^u)^k]=int_0^u x^k f + u^k(1-F(u)) = int_0^u k x^(k-1) S; §3.4.3 coinsurance alpha after deductible and limit, Y^L=alpha[(X^u)-(X^d)], maximum payment alpha(u-d) with u the maximum covered loss; inflation (1+r)X with d and u unchanged; exercise 'maximum covered loss of 25 (policy limit 20)' with deductible 5, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 14.2 The Exponential Distribution: memoryless property, sha256:db0eebaa01377dfc5e07ca838f9ae6c3b06b9653e6d10032de301cb07c4aad63 — https://www.randomservices.org/random/poisson/Exponential.html"
    - "SOA Exam P Sample Questions (2026-05 file, re-issued; sha256 differs from earlier log entries), Q50 'reimburses a loss up to a benefit limit of 10' (PDF p.23); deductible of 20, 100% of costs between 20 and 120, 50% above 120 (PDF p.40), sha256:91e8823b1b5b9ba903af0802641e2e58f3be315b24d41f218b39dc6f7e41bbe1 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-questions.pdf"
    - "SOA Probability Exam (Exam P) syllabus, November 2026, Topic 2 outcome: amount an insurer pays given policy information incl. deductibles, coinsurance percentages, benefit limits, inflation (PDF p.3); Topic 3 Multivariate Random Variables outcomes (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "SOA Exam FAM syllabus, October 2026, loss elimination ratio and the effect of inflation (PDF p.2); Topic 10 future loss random variables, equivalence principle, policy values (PDF p.7), sha256:90172025d8bd9d69e18e974fdee447963e54258e5f0e419aa3ef5b7d3e55a00e — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-10-fam-syllabus.pdf"
    - "Frees et al., Loss Data Analytics (open text), §3.4.1 F_{Y^L}(y) = F_X(y + d), F_X(d) at 0; §3.4.3 payment constant at its maximum above the maximum covered loss, read 2027-01-02, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Payment Random Variable.md
---

![[Media/Figures/Payment_Random_Variable.svg|340]]

> [!why] What a payment random variable is for
> A payment random variable is for working out what an insurer will pay, which is often less than the loss. Suppose a homeowner covers the first 200 of any storm damage. If a storm does 900 of damage, the insurer pays 700. If it does 150, the insurer pays nothing. The insurer's price has to cover its payments, so the payment needs its own probabilities and its own average.

A **Payment Random Variable** $Y$ is the amount the [[Insurer|insurer]] pays on a loss. It is found from the [[Loss Random Variable|loss random variable]] $X$ by applying the policy's [[Deductible|deductible]] $d$, [[Coinsurance Percentage|coinsurance percentage]] $\alpha$ and [[Benefit Limit|benefit limit]] $u$:

> $$Y = \min\!\bigl(\alpha\,(X - d)_+,\ u\bigr)$$

- $(X - d)_+$ is the excess of the loss over the deductible: $X - d$ when $X > d$, and 0 otherwise.

The deductible comes off first, the coinsurance percentage applies to the excess, and the limit caps the result. The payment is 0 on a loss at or below $d$, and it reaches $u$ at the loss $d + u/\alpha$.

> [!idea] The idea
> Every question about the payment is a question about the loss.

> [!example]- What does it pay on losses of 150, 450 and 900? {Example}
> A policy has a deductible of 200, pays 80% of the excess and caps its payment at 400.
>
> > [!answer]-
> > - On 150, the loss is below the deductible, so the payment is 0.
> > - On 450, the excess is 250, and $0.8 \times 250 = 200$.
> > - On 900, the excess is 700, and $0.8 \times 700 = 560$ is above the cap, so the payment is 400.

## The distribution of the payment

Below the cap, the payment is at most $y$ exactly when the loss is at most $d + y/\alpha$. Every payment is at most $u$, so the payment's CDF is

> $$F_Y(y) = \begin{cases} F_X\!\left(d + \frac{y}{\alpha}\right) & 0 \le y < u \\ 1 & y \ge u \end{cases}$$

- $F_X$ is the CDF of the loss.

The payment has a [[Mixture Distribution|mixed distribution]]: a point mass $F_X(d)$ at 0 from the losses below the deductible, a point mass $P(X > d + u/\alpha)$ at $u$ from the losses past the cap, and a continuous part between them. A point mass is the size of the CDF's jump at that value.

> [!example]- What are $P(Y = 0)$, $F_Y(100)$ and $P(Y = 400)$? {Example}
> A loss is uniform on $(0, 1000)$. A policy has a deductible of 200, pays 80% of the excess and caps its payment at 400.
>
> > [!answer]-
> > - The payment is 0 when the loss is at most 200, so $P(Y = 0) = 0.2$.
> > - The payment is at most 100 when the loss is at most $200 + 100/0.8 = 325$, so $F_Y(100) = 0.325$.
> > - The cap binds at the loss $200 + 400/0.8 = 700$, so $P(Y = 400) = P(X > 700) = 0.3$.

> [!trap] A payment with no point masses
> A CDF for the payment that starts at 0, or never reaches 1 before the top of the loss range, has missed a point mass. Check $P(Y = 0)$ and $P(Y = u)$ first.

## The expected payment

The payment is $\alpha$ times the part of the loss between $d$ and $d + u/\alpha$, so its mean is a difference of two [[Limited Expected Value|limited expected values]]:

> $$
> \begin{aligned}
> E[Y] = \alpha\Big(&E\big[X \wedge \big(d + \tfrac{u}{\alpha}\big)\big] \\
> &- E[X \wedge d]\Big)
> \end{aligned}
> $$

- $X \wedge a$ is $\min(X, a)$.

> [!example]- What is the expected payment? {Example}
> A loss is uniform on $(0, 1000)$. A policy has a deductible of 200, pays 80% of the excess and caps its payment at 400.
>
> > [!answer]-
> > - The cap binds at the loss 700.
> > - For this loss, $E[X \wedge a] = a - a^2/2000$.
> > - So $E[X \wedge 700] = 455$ and $E[X \wedge 200] = 180$.
> > - The expected payment is $0.8 \times 275 = 220$.

## Payment per loss and payment per payment

The payment per loss $Y^L$ counts every loss, including those that pay 0. The payment per payment $Y^P$ counts only the losses above the deductible. Its mean is

> $$E[Y^P] = \frac{E[Y^L]}{P(X > d)}$$

The payment per payment is the payment per loss given $X > d$. With no limit, it is the linear function $\alpha(X - d)$ of the loss given $X > d$, so its variance is $\alpha^2$ times the variance of the excess given $X > d$.

> [!example]- Given that a payment is made, what is the probability that it exceeds 400? {Example}
> Losses are exponential with mean 1,000. A policy has a deductible of 200 and pays 80% of the excess, with no limit.
>
> > [!answer]-
> > - A payment above 400 means an excess above $400 / 0.8 = 500$.
> > - The exponential is memoryless, so given $X > 200$ the excess is exponential with mean 1,000.
> > - The probability is $e^{-500/1000}$, which is $0.6065$.

## A limit on the excess over the deductible

Some policies cap the part of the loss above the deductible at $u$ and then apply the coinsurance percentage. The payment is then

> $$Y = \alpha\,\min\!\bigl((X - d)_+,\ u\bigr)$$

The most this policy pays is $\alpha u$, while a cap on the payment pays up to $u$. The policy wording decides which form applies. With no coinsurance the two agree.

> [!example]- What does it pay on a loss of 1,500 if the limit caps the excess over the deductible, and if it caps the payment? {Example}
> A policy has a deductible of 200, coinsurance of 75% and a limit of 900.
>
> > [!answer]-
> > - The excess over the deductible is 1,300.
> > - Capping the excess: $\min(1300, 900) = 900$, then $0.75 \times 900 = 675$.
> > - Capping the payment: $0.75 \times 1300 = 975$, then $\min(975, 900) = 900$.

## On other exams

### The payment random variable in life insurance

On FAM, a benefit paid only if the time of death $T$ falls in an interval has present value 0 when $T$ is outside it. The probability of $T$ outside the interval is a point mass at 0, as the deductible's is above.
