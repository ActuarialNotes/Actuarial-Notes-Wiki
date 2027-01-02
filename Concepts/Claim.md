---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:afb21af74f19d6bc5bd0a060320fbea85130181ae9059c31fa6ae0aa5db771bf
  sources:
    - "SOA Probability Exam (Exam P) syllabus, January 2027, Topic 2 outcomes e and f: amount an insurance company pays given deductibles, coinsurance percentages, benefit limits and inflation; moments of the loss and payment random variables (PDF p.3); 'Risk and Insurance' concepts expected (PDF pp.1, 7), sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf"
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), Ch.1 claim: demand to the insurer for indemnification; claimant an insured or a third party alleging injuries or damages covered by the policy; date of loss or accident date; report date; IBNR; open, closed, re-opened (PDF pp.14-15); loss: amount of compensation paid or payable to the claimant under the terms of the policy; case reserve (PDF p.15), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf"
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), claim life cycle: reported, open, closed and reopened claims; IBNR (PDF pp.20-21), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf"
    - "Frees et al., Loss Data Analytics (open text), Ch.5 Aggregate Loss Models, §5.3 collective risk model S_N=X_1+...+X_N, X_i iid and independent of N; E(S_N)=E(N)E(X); Var(S_N)=E[Var(S_N|N)]+Var[E(S_N|N)], sha256:09489050a45e6eb2ee0d96804458eb22c936a61716227e08ad0398b9cba870d4 — https://openacttexts.github.io/Loss-Data-Analytics/ChapAggLossModels.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 14.8 Compound Poisson process: E(V_t)=mu r t, var(V_t)=(mu^2+sigma^2) r t, sha256:6c5a27a1dc417fbb651a6271f8bb72c6e6f9790ae3c59c781f8f51c29961afd6 — https://www.randomservices.org/random/poisson/Compound.html"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes, §11.1.3, splitting: each arrival sent to N1 with probability p, N1 Poisson with rate lambda p, sha256:2e481ade9e90ebc09e4b18e8964c099a08627204b3a7ee90d14e2f5a47a2299c — https://www.probabilitycourse.com/chapter11/11_1_3_merging_and_splitting_poisson_processes.php"
    - "Frees et al., Loss Data Analytics (open text), Ch.3 Modeling Loss Severity, §3.4.1 ordinary deductible, moral hazard, Y^L=(X-d)+, Y^P, F_YL, E(Y^L)=int_d^inf S, E(Y^P)=E(Y^L)/(1-F(d)), LER, exponential memoryless per payment; §3.4.2 X^u, Pr(Y=u)=1-F(u), E[(X^u)^k]=int_0^u x^k f + u^k(1-F(u)) = int_0^u k x^(k-1) S; §3.4.3 coinsurance alpha after deductible and limit, Y^L=alpha[(X^u)-(X^d)], maximum payment alpha(u-d) with u the maximum covered loss; inflation (1+r)X with d and u unchanged; exercise 'maximum covered loss of 25 (policy limit 20)' with deductible 5, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 14.2 The Exponential Distribution: memoryless property, sha256:db0eebaa01377dfc5e07ca838f9ae6c3b06b9653e6d10032de301cb07c4aad63 — https://www.randomservices.org/random/poisson/Exponential.html"
    - "ISO Homeowners 3 Special Form HO 00 03 05 11 (Munich Re copy), Section I Conditions B.8 signed, sworn proof of loss (PDF p.14); I. Our Option, 30 days, like kind and quality; J. Loss Payment, 60 days after proof of loss and agreement, final judgment or appraisal award (PDF p.16), sha256:327bfafeb851d314170233bed729ffddc9a4dec97a8cfe089bf73f2611bf2685 — https://www.munichre.com/content/dam/munichre/mram/content-pieces/pdfs/binding-autorities-clauses/high-value-homes/HO-00-03-05-11-Homeowners-3_Special-form.pdf"
    - "ISO Building and Personal Property Coverage Form CP 00 10 10 12, Coinsurance and loss payment examples: deductible subtracted, then the lesser of the result and the Limit of Insurance, sha256:b46b0929e7effc6cfcfde0493f5a363dc32053b3afd56632776432f596a1e106 — https://www.propertyinsurancecoveragelaw.com/wp-content/uploads/2017/05/CP00101012-1.pdf"
    - "CAS DISC-IA course outline, 3.d Applying Coinsurance and other Insurance to Value Provisions; 3.e Applying Property Insurance Limits and Deductibles; 5.e Examining HO-3 Property Conditions (PDF pp.2-3), sha256:e9ce8e88d95d49d9154b6aac841f04fec43c68392171d59ca1fca10b058dd50b — https://www.casact.org/sites/default/files/2022-12/DISC_IA.pdf"
    - "Frees et al., Loss Data Analytics (open text), §5.3: N ~ Poi(λ) gives Var(S_N) = λ(σ² + μ²) = λE(X²), read 2027-01-02, sha256:09489050a45e6eb2ee0d96804458eb22c936a61716227e08ad0398b9cba870d4 — https://openacttexts.github.io/Loss-Data-Analytics/ChapAggLossModels.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 14.8 Compound Poisson Processes: var(V_t) = (μ² + σ²)rt, read 2027-01-02, sha256:6c5a27a1dc417fbb651a6271f8bb72c6e6f9790ae3c59c781f8f51c29961afd6 — https://www.randomservices.org/random/poisson/Compound.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Claim.md
---

A **Claim** is a demand to an [[Insurer|insurer]] for payment under an [[Insurance Policy|insurance policy]] after an event the policy covers. The claimant can be the [[Policyholder|insured]], another person the policy provides for, or a third party alleging injuries or damages that the policy covers.

A claim comes with its own terms:

- The **loss** is the amount paid or payable to the claimant under the policy.
- The **accident date**, also called the date of loss, is when the covered event happened.
- The **report date** is when the insurer learned of the claim.

> [!example]- What are the claim, the loss and the accident date? {Example}
> A homeowner's kitchen burns on 3 March, the homeowner calls the insurer on 10 March, and repairs cost 18,000.
>
> > [!answer]-
> > - The homeowner's demand that the insurer pay for the repairs is the claim.
> > - The loss is what the policy pays for the repairs: the 18,000, less any deductible.
> > - The accident date is 3 March, the day of the fire. The report date is 10 March.

## Aggregate claims

The total of a period's claims, the aggregate claims, is

> $$S = X_1 + X_2 + \cdots + X_N$$

- $N$ is the number of claims, its [[Frequency|frequency]].
- $X_i$ is the size of the $i$th claim, its [[Severity|severity]].

The claim sizes are independent and identically distributed, and independent of $N$. This is the collective risk model of the [[Aggregate Loss Model|aggregate loss model]]. Given the number of claims, the expected aggregate claims are $E[S \mid N] = N\,E[X]$. The expected aggregate claims is

> $$E[S] = E[N]\,E[X]$$

> [!example]- What are the expected aggregate claims for the year? {Example}
> Claims arrive as a Poisson count with mean 40 a year, and each claim has mean 5,000.
>
> > [!answer]-
> > - $E[N] = 40$ and $E[X] = 5{,}000$.
> > - The expected aggregate claims are $40 \times 5{,}000 = 200{,}000$.

## Variance of aggregate claims

The total varies because the claim sizes vary and because the count varies. The variance of the aggregate claims is

> $$\text{Var}(S) = E[N]\,\text{Var}(X) + \text{Var}(N)\,E[X]^2$$

When $N$ is [[Poisson Distribution|Poisson]] with mean $\lambda$, $E[N] = \text{Var}(N) = \lambda$, and the two terms combine into the second moment of a claim:

> $$\text{Var}(S) = \lambda\,E[X^2] \quad \text{for Poisson } N$$

> [!example]- What is the standard deviation of the aggregate claims? {Example}
> Claims arrive as a Poisson count with mean 40 a year. Each claim has mean 5,000 and standard deviation 10,000.
>
> > [!answer]-
> > - The second moment of a claim is $10{,}000^2 + 5{,}000^2$, which is $1.25 \times 10^8$.
> > - The variance and standard deviation of the total are
> >
> > $$
> > \begin{aligned}
> > \text{Var}(S) &= 40 \times 1.25 \times 10^8 \\
> > &= 5 \times 10^9 \\
> > \text{SD}(S) &\approx 70{,}711
> > \end{aligned}
> > $$

## Claims after a deductible

A [[Deductible|deductible]] $d$ turns some losses into no payment at all. The payment per loss $Y^L$ includes those zeros. The payment per payment $Y^P$ averages only over losses above $d$. Their means are related by

> $$E[Y^L] = P(X > d)\,E[Y^P]$$

If losses are Poisson with mean $\lambda$, the number of payments is Poisson with mean $\lambda\,P(X > d)$ ([[Poisson Thinning]]).

> [!example]- What are the expected number of payments and the expected total paid? {Example}
> Losses are Poisson with mean 100 a year, each exponential with mean 2,000, and the policy has a deductible of 500.
>
> > [!answer]-
> > - A loss exceeds the deductible with probability $e^{-0.25} = 0.7788$, so there are 77.88 payments on average.
> > - The exponential is memoryless, so the part of a loss above the deductible has the same mean as the loss itself. Each payment averages $E[Y^P] = 2{,}000$.
> > - The expected payment per loss is $0.7788 \times 2{,}000 = 1{,}557.60$.
> > - Both views give the same total: 100 losses times 1,557.60, or 77.88 payments times 2,000, is 155,760.

> [!trap] Mixing per loss and per payment
> A count of losses pairs with the payment per loss, and a count of payments with the payment per payment. Multiplying 100 losses by 2,000 per payment gives 200,000, which overstates the total.

## On other exams

**Exam 5** follows each claim through its life for reserving. A claim is reported, given a [[Case Reserves|case reserve]], paid and closed, and some reopen. Claims that have occurred but not yet been reported are [[IBNR]].

**DISC-IA** follows the steps of a property claim under the ISO homeowners form:

1. The insured submits a signed, sworn proof of loss.
2. Once it has the proof of loss, the insurer may, by written notice within 30 days of receiving it, choose to repair or replace the damaged property with property of like kind and quality.
3. The loss is payable 60 days after the proof of loss once the parties agree, a final judgment is entered or an appraisal award is filed.

The amount paid turns first on the policy's valuation basis, [[Actual Cash Value|actual cash value]] or [[Replacement Cost|replacement cost]]. Any coinsurance penalty and the deductible then reduce it, and the limit caps it.
