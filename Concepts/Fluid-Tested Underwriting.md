---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:23f85eaea45458cf361d8552e017247d574731d04d98f2dcf6a5316497aba090
  sources:
    - "Munich Re, Accelerated underwriting: Mortality slippage study and monitoring best practices, sha256:14c9b6112ab5afa9c2b2fb649ce9e05ac90b5699ce875f610dca61618839fd69 — https://www.munichre.com/us-life/en/insights/future-of-risk/mortality-slippage-study-and-monitoring-best-practices.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Fluid-Tested Underwriting.md
---

**Fluid-Tested Underwriting** is [[Underwriting|underwriting]] of a life insurance application that uses the results of laboratory tests on the applicant's blood, urine or saliva, together with the application, medical history and physical measurements. The tests find conditions that the applicant doesn't know about or doesn't disclose, such as diabetes, high cholesterol, kidney or liver disease, and tobacco use.

It is one of several ways of underwriting a policy:

| Method | Evidence | Time to a decision | Typical use |
|---|---|---|---|
| Fluid-tested (full) | Application, laboratory tests, measurements, doctor's records at higher amounts | Weeks | Large amounts and older ages |
| Accelerated | Application and electronic data, with tests waived for those who qualify | Minutes to days | Healthy applicants below an amount limit |
| Simplified issue | A short list of health questions | Minutes to days | Small amounts at a higher premium |
| Guaranteed issue | None | Immediate | Small amounts with a limited benefit in the first years |

## The value of a test

The **protective value** of a test is the present value of the claims it saves, by declining or rating applicants whose condition would otherwise be missed. A test is worth requiring when that saving exceeds its cost, so tests are required above a face amount and an age that rise and fall with the cost of testing. Tests also deter applicants from hiding their condition, which is called a **sentinel effect**.

> [!example]- From what face amount does this laboratory test pay for itself? {Example}
> A test costs $\$90$ per applicant. It finds a hidden condition in 1.5% of applicants. The insurer declines them, and avoids expected claims with a present value of $\$24$ per $\$1{,}000$ of face amount, net of the premiums they would have paid.
>
> > [!answer]-
> > - The saving per applicant is $0.015 \times 24 = \$0.36$ per $\$1{,}000$ of face amount.
> > - The test pays for itself from $90/0.36 = 250$ thousands, a face amount of $\$250{,}000$.
> > - The sentinel effect would lower this amount, because the test also discourages applicants who would hide a condition.

## Losing the tests

In-person testing depends on a nurse meeting the applicant. When COVID-19 stopped those visits in 2020, insurers had to decline or postpone cases, lower their face amount limits, or rely on doctors' records and electronic data. The design and price of a product then have to change with the evidence available.

**Mortality slippage** is the extra mortality that results when applicants are placed in a better class than full underwriting would have given them. It is

> $$\text{Slippage} = \frac{\text{PV of claims with the reduced evidence}}{\text{PV of claims with full underwriting}} - 1$$

It is measured in two ways. A **random holdout** sends a sample of applicants through full underwriting before the decision, and a **post-issue audit** reviews doctors' or health records after issue. A Munich Re study of 30 U.S. accelerated programs, with data to the end of 2023, estimated slippage at 12% from holdouts and 15% from audits. It was greater for males, older issue ages and term products.

> [!example]- What mortality slippage does this random holdout imply? {Example}
> An insurer puts a sample of accelerated approvals, all placed in the preferred class, through full underwriting. Expected claims relative to the preferred class are 100% for preferred, 140% for standard and 250% for a rated case.
>
> | Class after full underwriting | Preferred | Standard | Rated |
> |---|---|---|---|
> | Share of cases | 85% | 12% | 3% |
>
> > [!answer]-
> > - Expected claims are $0.85(100) + 0.12(140) + 0.03(250) = 109.3\%$ of the preferred class.
> > - The slippage is 9.3%.
> > - The insurer can load the price for it, tighten the rules for who skips the tests, or lower the face amount limit.
