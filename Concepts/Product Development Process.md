---
verification:
  status: stale
  confidence: null
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:072863e75df0d75eace7eba7fd3b27b4d71bc0dc3d56676b8a94b7a634ec8ee5
  sources:
    - "SOA Exam GH 101 solutions, November 2025, Q1, pp. 1-4, sha256:a6801ed5e85a728e053c8dc719403b2387641e1ccda9f054a50812f3c3db8b03 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-gh101-solutions.pdf"
    - "SOA ILA 101 curated past exam solutions, PDF pp. 85-86, 95-96, 142, 294-295, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Product Development Process.md
---

The **Product Development Process** is the sequence of steps by which an insurer takes a new product, such as a group health or benefit product, from an idea to a product on sale, and then manages it once it is sold. Each step has its own [[Risk|risks]] and opportunities.

The SOA's solutions for Exam GH 101 describe the process in six steps ([steps](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf), [risks and opportunities](https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-gh101-solutions.pdf)):

| Step | Main work | Risks | Opportunities |
| --- | --- | --- | --- |
| Innovate | Find ideas, screen them and assess the market | A product that doesn't fit the company's goals, or that overlooks what the market needs | A need that no product meets, or a new technology to use |
| Design | Set the product's structure, plan options, contribution requirements and compliance with the law | A poor structure, a breach of regulation, or too little protection against risk | New features and better cost sharing |
| Build | Project enrollment, price the product, build the systems and get senior management's approval | Wrong enrollment projections, pricing errors or systems problems | Accurate market research and effective pricing |
| Sell | Try the product in a test market, then sell it widely | Poor test results, or marketing that doesn't work | Improving the product with what the test market says |
| Assess | Compare enrollment and claims with what was expected | Customer feedback that doesn't reach the right teams | Finding what to improve |
| Revise | Change the features, the plan design or the price | Changes that don't work, or a product that falls behind the market | A product that keeps improving and adapts to the market |

## The profit test at each gate

A product passes a gate when its projected [[Net Present Value|net present value]] is positive under best-estimate assumptions and the result under adverse assumptions is one the insurer can bear. The projection is redone at each gate as the design, the price and the expected sales become firmer. Over $n$ years, the net present value is

> $$\text{NPV} = -D_0 + \sum_{t=1}^{n} \frac{12\,N_t\,(\pi - c - e) - F}{(1 + r)^t}$$

- $D_0$ is the up-front development cost.
- $N_t$ is the average number of members enrolled in year $t$.
- $\pi$ is the premium per member per month (PMPM).
- $c$ is the expected claim cost PMPM.
- $e$ is the variable expense PMPM.
- $F$ is the fixed annual cost of running the product.
- $r$ is the insurer's hurdle rate.

The break-even membership $N^{*}$, the enrollment at which the product's margin just covers its fixed costs, is

> $$N^{*} = \frac{F}{12\,(\pi - c - e)}$$

Covering the fixed costs each year is not enough when there is an up-front development cost and a hurdle rate, so the product is judged on its NPV, not on the year it first breaks even.

> [!example]- Should this small-group dental product pass the gate? {Example}
> Development costs $\$600{,}000$ now. The premium is $\$40$ PMPM, expected claims are $\$30$ PMPM, variable expenses are $\$4$ PMPM, and fixed costs are $\$150{,}000$ a year. The hurdle rate is 10%. Projected average enrollment is:
>
> | Year | 1 | 2 | 3 | 4 | 5 |
> | :--- | ---: | ---: | ---: | ---: | ---: |
> | Members | 2,000 | 5,000 | 8,000 | 10,000 | 10,000 |
>
> Find the break-even membership and the five-year NPV, then the NPV with claims 5% above expected.
>
> > [!answer]-
> > - The margin is $40 - 30 - 4 = \$6$ PMPM, or $\$72$ per member per year.
> > - The break-even membership is $150{,}000/72 \approx 2{,}083$ members.
> > - The yearly cash flows $72N_t - 150{,}000$ are $-6{,}000$, $210{,}000$, $426{,}000$, $570{,}000$ and $570{,}000$.
> > - Discounted at 10%, they are $-5{,}454.55$, $173{,}553.72$, $320{,}060.11$, $389{,}317.67$ and $353{,}925.15$.
> > - The NPV is $-600{,}000$ plus their sum, or $\$631{,}402.10$.
> > - With claims of $\$31.50$ PMPM, the margin falls to $\$54$ a year, the break-even rises to about $2{,}778$ members, and the NPV falls to $\$181{,}397.07$.
> > - The product passes the gate, but most of its value rests on reaching 8,000 members by year 3 and on a claim cost that has no experience behind it yet.

## Pricing a new product

A company that is first with a design runs a risk of mispricing it, because there is no current pricing standard to follow. The same SOA solutions raise two questions for each new product. One is how its overhead should be set, and how far first-year expenses will differ from renewal expenses. The other is whether its margin should be higher to reflect the degree of risk.

## Stakeholders in the process

Actuaries, underwriters, marketing, legal and compliance, claims, systems and distribution all take part. A product that is priced well can still fail when the administration can't pay its claims correctly or the brokers won't sell it.

## Monitoring after launch

After launch, sales, enrollment mix, [[Lapse|lapse]], claims and expenses are compared with the pricing assumptions in an [[Actual vs Expected Analysis|actual versus expected analysis]]. What is learned feeds back into rate changes, design changes and the next product.

> [!example]- What does this dental product's experience call for? {Example}
> Nine months after launch, the dental product's claims are running at $\$34.50$ PMPM against the $\$30.00$ expected, and most of the groups sold had no dental coverage before. The premium is $\$40$ PMPM and the target loss ratio is 75%.
>
> > [!answer]-
> > - The actual to expected ratio is $34.50/30.00 = 1.15$.
> > - The actual loss ratio is $34.50/40.00 = 86.25\%$.
> > - If the actual claim cost persists, the premium that restores the target is $34.50/0.75 = \$46.00$, a 15% increase.
> > - Groups buying dental cover for the first time may have pent-up needs for major work, so the first-year excess may partly wear off.
> > - The insurer can also act on the design, through a waiting period for major services or a lower first-year maximum for groups without prior coverage.

## The idea stage for a life insurance product

For individual life insurance, the idea stage ends with two lists, the needs that the product should meet and the constraints on its design. Finding the constraints first saves time, because no one then prices a feature that can't be offered.

- **Needs** come from the target customers, the distributors and competitors' products.
- **Constraints** come from the administration system, the law, the insurer's capital and appetite for risk, and what the channel can sell.

The design stage then looks for designs that meet the needs within the constraints ([[Product Design]]).

> [!example]- Which of these ideas should a life insurer take to the design stage? {Example}
> An insurer sells through independent advisors. Its administration system can't handle policy loans, and its board won't accept more long-term interest guarantees.
>
> | Idea | Need it meets |
> | :--- | :--- |
> | A. Universal life with loans at no cost | Customers who want access to their savings |
> | B. Term insurance whose amount falls with a mortgage | Families who want cheap cover for a debt |
> | C. Whole life with a premium guaranteed for life | Customers who want cover that can't end |
>
> > [!answer]-
> > - Idea A fails on the system, unless the expected profit would pay for a new one.
> > - Idea C fails on the board's limit on guarantees. The need could be met with a participating design, or premiums that can be adjusted, so that is worth keeping as a variation.
> > - Idea B meets both constraints and goes to the design stage. The insurer should first check with advisors that a small policy would pay them enough to sell it.

> [!trap] Answering with the pricing alone
> An answer that only prices the product misses the other steps, such as compliance, systems, test marketing and the assessment after launch. A full answer names the risk at each step and how to control it.
