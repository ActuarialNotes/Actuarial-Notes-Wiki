---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b22bec6ef77ebe8b8df716a4a26255c30b4597b1e09d375d6f4cedb9cdcacfb6
  sources:
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Introduction to Part 2, printed p.27; Ch. 3, printed pp.28-37; Ch. 4, printed pp.44-48; Ch. 7, printed p.96; Ch. 15, printed p.349 (stronger case outstanding overstates reported development), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/database/studynotes_friedland_estimating.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Information Gathering.md
---

**Information Gathering** is the collection of the data and the qualitative information an actuary needs before choosing methods for reserving or [[Ratemaking|ratemaking]]. The data show what happened. The qualitative information, most of it from discussions with management, explains why. The two are collected together, because a question raised by one is often answered by the other.

> [!example]- Why does the actuary need to speak to the claims department before projecting ultimate claims? {Example}
> Reported claims at 12 months for the latest accident year are 25% higher than for any earlier year. Claim counts and paid claims are in line with the earlier years.
>
> > [!answer]-
> > - The data show that [[Case Reserves|case reserves]] are higher, but not the reason.
> > - If the department strengthened its case reserves, the old development factors would overstate the ultimate claims.
> > - If the open claims are more serious than usual, the higher reported claims are real.
> > - The claims department can say which it is, and the choice of method depends on the answer.

## Types of data

| Type | Examples |
| --- | --- |
| Claims | Paid claims, [[Case Reserves|case outstanding]], reported claims, large claims |
| Claim counts | Reported, open, reopened, closed with payment, closed without payment |
| Claim-related expenses | Allocated and unallocated loss adjustment expenses |
| Recoveries | Deductibles, salvage, subrogation, reinsurance |
| Exposures and premiums | [[Exposure Base|Exposures]], written and earned premiums, rate change history |

The actuary needs to know how each item is defined before using it. Insurers differ on whether case outstanding is net of the deductible, for example, and one insurer may define allocated expenses in two ways for two reports.

## Sources of data

**Internal data** come from the insurer's own systems. Large insurers can often rely on them alone.

**External data** come from industry bodies and statistical agencies, such as ISO and NCCI in the United States and GISA in Canada. They are most useful when

- the insurer is small, so its own data have little [[Credibility|credibility]]
- the insurer has just entered a line of business or a region
- the actuary is selecting tail factors, trend rates or expected claim ratios

External data can be misleading when the source differs from the insurer in its products, case reserving, settlement practices, regions or mix of business. An insurer's own data are preferred when there are enough of them.

> [!example]- An insurer with three years of experience in a liability line needs a tail factor. What should its actuary use? {Example}
> - Three years of data cannot show development after 36 months, so internal data alone are not enough.
> - An industry benchmark for the same line covers later ages.
> - The actuary compares the insurer's first three years with the benchmark's early development, to see whether the two behave alike.
> - The actuary also asks whether policy limits, regions and settlement practices match those behind the benchmark. A known difference is a reason to adjust it.

## Qualitative information

The actuary asks about anything that could change how claims are reported, settled or paid, or what they cost:

| Area | What to ask about |
| --- | --- |
| Claims | Changes in case reserving guidelines, settlement speed, staffing, or when a claim is opened or closed |
| Underwriting | Changes in classes, regions, limits, deductibles or underwriting rules |
| Reinsurance | Changes in retentions and limits |
| Systems | New systems, or changes in how claims are coded |
| Outside the insurer | New laws, court decisions, inflation and interest rates |

An actuary employed by the insurer may collect this information in regular conversations. A consultant usually schedules formal meetings, at least once a year.

> [!trap] Collecting the data and stopping there
> A triangle cannot say why it changed. An operational change that management could have explained is easily read as a change in the cost of claims, and projected forward.
