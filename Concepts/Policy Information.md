---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-19
  last_checked_by: agent:validate-v1
  content_hash: sha256:8e692bc047f7f309b12899d1d606b0821152c69d378fc99836b50ca9cacf8a6e
  sources:
    - "Anderson & Brown, Risk and Insurance (SOA study note P-21-05), policyholder or designated beneficiary, premiums (PDF pp.2-3); losses reasonably independent, stores in one area against fire (PDF p.6); §VI coinsurance, deductibles: 500 deductible, 2000 loss pays 1500, reasons incl. expense, premium savings, incentive to prevent losses (PDF p.7); benefit limits: upper bound on how much the insurer will pay for any loss; health policy 80% of the lesser of 5000 and cost, 6000 -> 4000; maximum claim payment 12,500 (PDF pp.8-9), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf"
    - "Frees et al., Loss Data Analytics (open text), Ch.3 Modeling Loss Severity, §3.4.1 ordinary deductible, moral hazard, Y^L=(X-d)+, Y^P, F_YL, E(Y^L)=int_d^inf S, E(Y^P)=E(Y^L)/(1-F(d)), LER, exponential memoryless per payment; §3.4.2 X^u, Pr(Y=u)=1-F(u), E[(X^u)^k]=int_0^u x^k f + u^k(1-F(u)) = int_0^u k x^(k-1) S; §3.4.3 coinsurance alpha after deductible and limit, Y^L=alpha[(X^u)-(X^d)], maximum payment alpha(u-d) with u the maximum covered loss; inflation (1+r)X with d and u unchanged; exercise 'maximum covered loss of 25 (policy limit 20)' with deductible 5, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
    - "SOA Exam P Sample Questions (2026-05 file, re-issued; sha256 differs from earlier log entries), Q50 'reimburses a loss up to a benefit limit of 10' (PDF p.23); deductible of 20, 100% of costs between 20 and 120, 50% above 120 (PDF p.40), sha256:91e8823b1b5b9ba903af0802641e2e58f3be315b24d41f218b39dc6f7e41bbe1 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-questions.pdf"
    - "SOA Probability Exam (Exam P) syllabus, November 2026, Topic 2 outcome: amount an insurer pays given policy information incl. deductibles, coinsurance percentages, benefit limits, inflation (PDF p.3); Topic 3 Multivariate Random Variables outcomes (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Policy Information.md
---

![[Media/Figures/Policy_Information.svg|340]]

**Policy Information** is the set of terms in an [[Insurance Policy|insurance policy]] that decide how much of a loss the insurer pays. Its main terms are the [[Deductible|deductible]] $d$, the [[Coinsurance Percentage|coinsurance percentage]] $\alpha$ and the [[Benefit Limit|benefit limit]] $u$. When the limit caps the insurer's payment, the payment on a loss $X$ is

> $$Y = \min\!\big(\alpha\,(X - d)_+,\ u\big)$$

- $X$ is the ground-up [[Loss Random Variable|loss]], and $Y$ is the [[Payment Random Variable|payment]].
- $(X - d)_+$ is the part of the loss above $d$, and 0 when $X \le d$.

> [!idea] The idea
> The deductible removes the bottom of every loss, coinsurance shares the middle, and the limit removes the top.

> [!example]- What does the insurer pay on losses of 400, 3,000 and 15,000? {Example}
> A health policy says the insured pays the first 500 of any claim, the insurer covers 80% of the amount above 500, and the insurer pays at most 10,000.
>
> > [!answer]-
> > - The terms are $d = 500$, $\alpha = 0.80$ and $u = 10{,}000$ on the payment.
> > - A loss of 400 is below the deductible, so the insurer pays 0.
> > - On 3,000, it pays $0.80 \times 2{,}500 = 2{,}000$.
> > - On 15,000, 80% of the excess is 11,600, so it pays the limit of 10,000.

## The loss at which the limit is reached

The insurer's payment reaches the limit $u$ at the loss

> $$X = d + \frac{u}{\alpha}$$

Every larger loss pays exactly $u$.

> [!example]- What is the smallest loss on which the insurer pays the maximum? {Example}
> A policy has a deductible of 250, a coinsurance percentage of 90% and a maximum payment of 4,500.
>
> > [!answer]-
> > - Dividing the limit by the coinsurance gives the excess over the deductible, $\frac{4{,}500}{0.90} = 5{,}000$.
> > - Adding the deductible back gives a loss of $250 + 5{,}000 = 5{,}250$.

> [!trap] Forgetting to add the deductible back
> The loss at which the payment reaches the limit is $d + \frac{u}{\alpha}$, not $\frac{u}{\alpha}$. The quotient is only the excess over the deductible.

## A limit on the covered loss

Some policies cap the covered loss at $u$ before the deductible and coinsurance apply. The payment is then

> $$Y = \alpha\,\big(\min(X, u) - d\big)_+$$

The same three numbers give a different payment, because the terms apply in a different order.

> [!example]- What does it pay on a loss of 15,000? {Example}
> The health policy above instead covers losses up to 10,000, then pays 80% of the covered amount above 500.
>
> > [!answer]-
> > - The covered loss is $\min(15{,}000,\ 10{,}000) = 10{,}000$.
> > - The insurer pays $0.80 \times 9{,}500 = 7{,}600$, not 10,000.

## Coinsurance that changes with the loss

Some policies pay different shares of different layers of a loss. The payment is then the sum over the layers of each layer's width times its share.

> [!example]- What does it pay on costs of 2,500? {Example}
> A policy pays nothing on the first 200 of costs, 100% of costs from 200 to 1,000 and 50% of costs above 1,000.
>
> > [!answer]-
> > - The layer from 200 to 1,000 pays $1.00 \times 800 = 800$.
> > - The layer above 1,000 pays $0.50 \times 1{,}500 = 750$.
> > - The payment is $800 + 750 = 1{,}550$.
