---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-28
  last_checked_by: agent:validate-v1
  content_hash: sha256:4ffccc8837a0642180f252811cb915af5e9dc60d35b4b0aafbc35d8837673f6d
  sources:
    - "SOA Probability Exam (Exam P) syllabus, January 2027, Topic 2 outcomes e and f: amount an insurance company pays given deductibles, coinsurance percentages, benefit limits and inflation; moments of the loss and payment random variables (PDF p.3); 'Risk and Insurance' concepts expected (PDF pp.1, 7), sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf"
    - "Anderson & Brown, Risk and Insurance (SOA study note P-21-05), policyholder or designated beneficiary, premiums (PDF pp.2-3); losses reasonably independent, stores in one area against fire (PDF p.6); §VI coinsurance, deductibles: 500 deductible, 2000 loss pays 1500, reasons incl. expense, premium savings, incentive to prevent losses (PDF p.7); benefit limits: upper bound on how much the insurer will pay for any loss; health policy 80% of the lesser of 5000 and cost, 6000 -> 4000; maximum claim payment 12,500 (PDF pp.8-9), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf"
    - "Frees et al., Loss Data Analytics (open text), Ch.3 Modeling Loss Severity, §3.4.1 ordinary deductible, moral hazard, Y^L=(X-d)+, Y^P, F_YL, E(Y^L)=int_d^inf S, E(Y^P)=E(Y^L)/(1-F(d)), LER, exponential memoryless per payment; §3.4.2 X^u, Pr(Y=u)=1-F(u), E[(X^u)^k]=int_0^u x^k f + u^k(1-F(u)) = int_0^u k x^(k-1) S; §3.4.3 coinsurance alpha after deductible and limit, Y^L=alpha[(X^u)-(X^d)], maximum payment alpha(u-d) with u the maximum covered loss; inflation (1+r)X with d and u unchanged; exercise 'maximum covered loss of 25 (policy limit 20)' with deductible 5, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
    - "SOA, Tables for Exam C (Fall 2009), A.3.3.1 exponential E[X^x]=theta(1-e^{-x/theta}) (PDF p.11), sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf"
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), Ch.1 claim: demand to the insurer for indemnification; claimant an insured or a third party alleging injuries or damages covered by the policy; date of loss or accident date; report date; IBNR; open, closed, re-opened (PDF pp.14-15); loss: amount of compensation paid or payable to the claimant under the terms of the policy; case reserve (PDF p.15), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf"
    - "SOA INV 201 syllabus, 2026-2027, risks that can only be partially hedged, including policyholder behavior; variable annuity guarantees (PDF p.7), sha256:8b5d280585ae9d0e35943729f861ac13ada7462be850c328da93645b7bbd9bc1 — https://www.soa.org/globalassets/assets/files/edu/2026/inv-201/2026-2027-inv-201-syllabus.pdf"
    - "SOA ILA 201-U syllabus, 2026-2027, non-guaranteed elements and policyholder dividends (PDF p.6), sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
    - "CIA FCIA syllabus (fid 17007), guaranteed riders: risks incl. policyholder behaviour; lapse (PDF p.7), sha256:596ac4b5b2e73cdc20410d14652686301c4d219b2bf85fd838751770de91b539 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36225&fid=17007"
    - "CIA FCIA syllabus (fid 17015), stakeholders in an insurance policy: policyholder, insureds, including employees and dependents (PDF p.16), sha256:bd811a7377eec93db261e916a3db6b0765be5917c843993b4acdf32f0c5a2634 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36229&fid=17015"
    - "SOA Probability Exam (Exam P) syllabus, November 2026, Topic 2 outcome: amount an insurer pays given policy information incl. deductibles, coinsurance percentages, benefit limits, inflation (PDF p.3); Topic 3 Multivariate Random Variables outcomes (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Policyholder.md
---

A **Policyholder** is the person or organization that buys an [[Insurance Policy|insurance policy]], pays its [[Insurance Premium|premium]] and holds the rights under it. When the policyholder has a loss $X$ and the [[Insurer|insurer]] pays $Y$ on it, the amount the policyholder retains is

> $$X - Y$$

- $X$ is the ground-up [[Loss Random Variable|loss]].
- $Y$ is the insurer's [[Payment Random Variable|payment]].

> [!example]- How are losses of 300, 2,500 and 10,000 split between the insurer and the policyholder? {Example}
> A policy has a deductible of 500, the insurer pays 75% of the loss above it, and the insurer pays at most 6,000.
>
> > [!answer]-
> > | Loss $X$ | Insurer pays $Y$ | Policyholder retains $X - Y$ |
> > | --- | --- | --- |
> > | 300 | 0 | 300 |
> > | 2,500 | 1,500 | 1,000 |
> > | 10,000 | 6,000 | 4,000 |
> >
> > - A loss of 300 is below the deductible, so the policyholder retains all of it.
> > - On 2,500, the insurer pays $0.75 \times 2{,}000 = 1{,}500$.
> > - On 10,000, 75% of the excess would be 7,125, so the insurer pays its maximum of 6,000.

## Parts of a loss the policyholder retains

Under a [[Deductible|deductible]] $d$, a [[Coinsurance Percentage|coinsurance percentage]] $\alpha$ and a [[Benefit Limit|benefit limit]], the policyholder retains

1. the deductible, the first $d$ of the loss,
2. the coinsurance share, $(1 - \alpha)(X - d)$, until the insurer's payment reaches the limit, and
3. everything above the loss at which the limit is reached.

A deductible saves the expense of handling small claims, lowers the premium, and gives the policyholder a reason to prevent losses ([[Moral Hazard|moral hazard]]).

## Expected amount retained under a deductible

When the policy has only a deductible $d$, the policyholder retains $\min(X, d)$ on every loss, so the expected amount retained is the [[Limited Expected Value|limited expected value]]

> $$E[X - Y] = E[X \wedge d]$$

- $X \wedge d$ is $\min(X, d)$.

> [!example]- A policyholder's loss is exponential with mean 1,000, and the policy has a deductible of 250. What is the expected amount the policyholder retains? {Example}
> - The insurer's expected payment per loss is $1{,}000\,e^{-0.25} \approx 778.80$.
> - The policyholder retains the rest of the expected loss, $1{,}000 - 778.80 = 221.20$.

> [!trap] The payment versus the amount retained
> A question can ask what the insurer pays or what the policyholder retains. The two always add to the loss, and the wrong one is usually among the options.

## Policyholders, beneficiaries and claimants

The policyholder, the beneficiary and the claimant can be different people.

- The insurer pays the policyholder or a designated **beneficiary**.
- The **claimant**, who makes the demand for payment, can be an insured or a third party alleging injuries or damages that the policy covers.

## On other exams

On the life and health exams:

- **Policyholder behaviour** is a risk to the insurer. Policyholders decide whether to keep paying premiums, to [[Lapse|lapse]] or to use a guarantee.
- **Group benefits** separate the policyholder, often an employer, from the insureds, its employees and their dependents.
