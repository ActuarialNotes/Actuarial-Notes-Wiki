---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b1cb8440b6532c126fa2a0b82697d7b02782bfe6cc619787d1809179db537feb
  sources:
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), PDF pp.33, 50-55, 75-80, 102 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf (sha256 5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464)"
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed., May 2016), PDF pp.20, 76, 112, 121-122 — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf (sha256 6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c)"
    - "IFRS 17 Insurance Contracts (IFRS Foundation, 2026 issued standards), paras 14-16, 33(c), B37, B41(c) — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs17.html (sha256 81fe96357c6c94d322df581daed3d3ade75c7273274b5fadd232aa4c5239cfdf)"
  open_findings: 0
  open_critical: 0
  log: ".verify/Concepts/Insurer's Internal Environment.md"
---

An **Insurer's Internal Environment** is the set of operations, systems and practices inside an insurance company that shape its data. It includes how claims are handled and recorded, which risks are underwritten, what the policies cover, how much is reinsured, and which computer systems hold the results. Management controls these, unlike the courts, the economy and the rest of the [[External Environment|external environment]].

An actuary projects the future from past data. If the insurer changed how it works, the older data describes a company that no longer operates that way.

| Internal change | What it does to the data |
| :--- | :--- |
| New claims system, or a staff shortage | Delays recording, so recent claims look too low |
| Change in case reserving practice | Changes reported claims at each age without changing the final cost |
| Faster or slower settlement | Changes paid claims at each age |
| New [[Claims Coding Changes|coding]] rules | Moves claims between lines or accident periods, or changes how claims are counted |
| New underwriting guidelines or [[Mix of Business|mix of business]] | Changes frequency, severity and development |
| New deductibles, limits or reinsurance retentions | Changes the claims that reach the insurer, gross or net |

> [!example]- What does a slow new claims system do to the estimate of ultimate claims? {Example}
> An insurer normally has $60\%$ of an accident year's ultimate claims reported at 12 months. A new claims system slowed data entry, so only $55\%$ of this year's claims are recorded. The true ultimate is $\$10$ million.
>
> > [!answer]-
> > - Reported claims are $0.55 \times 10 = \$5.5$ million, instead of the usual $\$6.0$ million.
> > - The development factor from past years is $1/0.60 = 1.667$.
> > - The estimate is $5.5/0.60 = \$9.17$ million, about $\$0.83$ million too low.
> > - Nothing about the claims themselves changed. Only their recording did.

## Finding internal changes

The data can show that something changed, but people have to say what. The actuary meets with each department, and typical questions are:

- **Claims.** Have the rules for setting case reserves or closing claims changed? Have adjusters' caseloads changed?
- **Underwriting.** How do the risks insured today differ from those of five years ago?
- **Data processing and accounting.** Is there a new system, a new closing date or a new coding procedure?
- **Reinsurance.** What are the current retentions and limits?

[[Data Diagnostic Analysis|Diagnostic tests]] of the triangles then confirm what the departments report, such as average case reserves and the ratio of closed to reported claims.

## Effect on each use of the data

**Pricing.** Past premiums and losses must match the business to be written. Premiums are restated for changes in rates and in the mix of business. Losses are adjusted for changes in deductibles and limits, and for changes in claims handling that alter the severity trend or the loss development.

**Unpaid claims.** Each method assumes that something stayed constant. Reported development assumes unchanged case reserve adequacy, and paid development assumes unchanged settlement speed. The actuary picks a method the change does not affect, or adjusts the data as in the [[Berquist-Sherman Method|Berquist-Sherman method]]. [[Changing Conditions]] shows which methods each change biases.

**IFRS 17.** The estimates must be current. Historical data is adjusted when changes in underwriting or claims management make it less relevant. Information in the insurer's own systems counts as available without undue cost or effort, so the insurer is expected to use it. IFRS 17 also needs data that other work may not, such as the portfolio and [[Level of Aggregation|group]] of each contract.

> [!trap] Reading an internal change as a change in risk
> A drop in reported claims after a system change can look like lower [[Frequency|frequency]]. Lowering rates or reserves in response would be a mistake if the claims are only recorded later.
