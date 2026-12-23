---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:4d021368bcaf1a8fd94a4f7f36b3f72d1381719d4c95a4f975e4b1bfb28c3205
  sources:
    - "SOA (Duncan), Paper 4: Understanding the Economics of Disease Management Programs (2004), pp.3-20; appendix p.17 — https://www.soa.org/globalassets/assets/files/research/projects/paper4-economics-of-dm-programs.pdf (sha256 906d2bb88df402146cf50fd08f1391dafa64b6dbe07a9696dc6a1d2fc0100d69)"
    - "Smith, Pricing in a Return-On-Equity Environment (SOA Product Development Section Monograph M-AS99-3), pp.79, 82-83 (PDF pp.1, 4-5) — https://www.soa.org/globalassets/assets/library/monographs/50th-anniversary/product-development-section/1999/january/m-as99-3-04.pdf (sha256 41440ace2fac8d5cd2dfbce729ed92a70de189d59a479f4fcb3fe521e7cae87a)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Return on Investment.md
---

A **Return on Investment** (ROI) is a measure of what an outlay produces relative to its size. Its exact definition depends on the field, so a stated ROI means little until its numerator, its denominator and its basis are known.

In the evaluation of [[Care Management Program|care management programs]], the traditional ROI is

> $$\text{ROI}_{\text{gross}} = \frac{\text{Savings}}{\text{Program cost}}$$

- $\text{Savings}$ is the claim cost avoided, before the program's own cost is deducted.
- $\text{Program cost}$ includes direct and indirect expenses, management, overhead and set-up, and set-up cost may be amortized over several years.

In most other financial uses the outlay is deducted first:

> $$\text{ROI}_{\text{net}} = \frac{\text{Savings} - \text{Program cost}}{\text{Program cost}} = \text{ROI}_{\text{gross}} - 1$$

A program breaks even at a gross ROI of 1 and a net ROI of 0.

> [!example]- Which of these two programs is the better buy for the plan? {Example}
> A plan has 600,000 member months a year and can run one program. Program A saves $\$900{,}000$ and costs $\$300{,}000$. Program B saves $\$2{,}400{,}000$ and costs $\$1{,}200{,}000$.
>
> > [!answer]-
> > - Program A has a gross ROI of $900{,}000/300{,}000 = 3.0$, which is 2.0 on the net basis.
> > - Program B has a gross ROI of $2{,}400{,}000/1{,}200{,}000 = 2.0$, which is 1.0 on the net basis.
> > - Program A's net savings are $\$600{,}000$, or $\$1.00$ per member per month.
> > - Program B's net savings are $\$1{,}200{,}000$, or $\$2.00$ per member per month.
> > - Program A returns more per dollar, and Program B leaves the plan better off by $\$600{,}000$. If only one can run, B is the better buy.

> [!idea] The idea
> ROI measures efficiency per dollar spent, and net savings measure how much money is left at the end, so the two can rank programs differently.

## ROI and the size of a program

A program usually reaches the highest-risk members first, where each dollar avoids the most cost. Extending it to lower-risk members lowers the ROI but keeps adding net savings while an extra dollar saves more than a dollar. The size that maximizes the ROI is therefore smaller than the size that maximizes net savings. A high ROI can also come from leaving costs out of the denominator.

The savings themselves are an estimate. They depend on the [[Study Design|study design]], and a method such as the [[Actuarially Adjusted Historical Control Methodology|adjusted historical control]] is needed to say what claims would have been without the program. The periods for savings and costs need not match, because costs often come first.

## ROI as a yearly rate

A ratio of totals ignores timing. When the money comes back over several years, the return can be stated as the rate that makes the present value of the inflows equal the present value of the outlays. In life insurance pricing, ROI often means this rate earned on the statutory surplus invested in a product. It solves

> $$\sum_{t=0}^{n} \frac{BP_t}{(1+\text{ROI})^t} = 0$$

- $BP_t$ is the book profit in year $t$, negative when the insurer invests surplus to issue the business.

This is an [[Internal Rate of Return|internal rate of return]]. It is set for a product over its lifetime, and [[Return on Equity|return on equity]] is a yearly measure of the company, so the two can differ even when a company prices every product at its target.

> [!example]- An insurer invests $\$1{,}000$ and receives $\$350$, $\$400$ and $\$500$ in the next three years. What is its ROI? {Example}
> - The equation is $-1{,}000 + 350/(1+i) + 400/(1+i)^2 + 500/(1+i)^3 = 0$.
> - Solving it numerically gives $i = 11.3\%$ a year.
> - The ratio of totals is $1{,}250/1{,}000 = 1.25$, a net return of 25% over three years, which doesn't show how long the money was tied up.

> [!trap] Comparing a gross ROI with a net one
> A disease management vendor's ROI of 2.0 is normally gross, and a finance department's ROI of 2.0 is normally net. The second is the better result, equal to a gross ROI of 3.0.
