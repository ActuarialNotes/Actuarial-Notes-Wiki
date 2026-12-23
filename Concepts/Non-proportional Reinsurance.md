---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:684fe33e55944d8b2e716e452949f6306a508eb19cb7582022657315d7e5cd73
  sources:
    - "ACLI, Life Insurers Fact Book 2018, Chapter 6, Reinsurance, pp. 57-58 (proportional and nonproportional forms), sha256:866df7dd32e3c0227ca9044234ec5cd4face0dab5f2b5be223aecfb0e34eacad — https://www.acli.com/-/media/acli/files/fact-books-public/6fb18chapter6reinsurance.pdf"
    - "SOA, Exam CP-341 questions and solutions from earlier exams (PDF page numbers), Fall 2022 question 8, pp. 90-93, and Spring 2024 question 2(a)(iv), pp. 17-18, sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf"
    - "SOA, Exam CP-341 November 2025 solutions, question 4, pp. 8-9, sha256:39e81c46185cb9c7b0721cb94a72f2f861b4f553a3c295e879ac134bbf0f7f89 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp341-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Non-proportional Reinsurance.md
---

**Non-proportional Reinsurance** is [[Reinsurance|reinsurance]] that pays when claims pass a stated limit, instead of paying a fixed share of each policy. The limit can be an amount of claims, a number of deaths or a length of time. In life and health insurance the common forms are:

| Form | The reinsurer pays |
| --- | --- |
| Stop loss | Part or all of total claims above a stated amount in a period |
| Catastrophe | Claims above a stated amount or number of lives from one event |
| Excess of time | Benefits that continue past a stated period, mostly on disability and long-term care |

## Stop loss

The limit where stop loss cover begins is the attachment point, often a percentage of expected claims. The recovery for the period is

> $$\text{Recovery} = \min\bigl(c\,\max(S - A,\ 0),\ M\bigr)$$

- $S$ is the total claims covered.
- $A$ is the attachment point.
- $c$ is the share of the excess that the reinsurer pays.
- $M$ is the most it pays.

> [!example]- What are the insurer's net claims in this pandemic year? {Example}
> An insurer expects claims of $20$ million. Its stop loss cover pays $90\%$ of claims above $120\%$ of expected, up to $8$ million. Actual claims are $31$ million.
>
> > [!answer]-
> > - The attachment point is $1.2(20) = 24$ million.
> > - The reinsurer's share of the excess is $0.9(31 - 24) = 6.3$ million, which is under the maximum.
> > - The insurer's net claims are $31 - 6.3 = 24.7$ million.

## Catastrophe cover

Catastrophe cover protects against many deaths in one event, such as an accident at a workplace. It applies to what the insurer keeps after its other reinsurance.

> [!example]- How much does the catastrophe cover pay? {Example}
> Six insured employees die in one accident. The insurer's retention is $400{,}000$ on each life. Its catastrophe cover needs at least three deaths and pays claims above $1{,}000{,}000$, up to $10{,}000{,}000$.
>
> > [!answer]-
> > - Six deaths meet the requirement of three.
> > - The retained claims are $6(400{,}000) = 2{,}400{,}000$.
> > - The cover pays $2{,}400{,}000 - 1{,}000{,}000 = 1{,}400{,}000$.

## Compared with proportional reinsurance

| | Proportional | Non-proportional |
| --- | --- | --- |
| Reinsurer's share of a policy | Set when the policy is ceded | Unknown until claims occur |
| Main use | Limits each life, or relieves reserves and capital | Limits the total loss in a bad year |
| Term | Usually the life of the policy | Usually a year, then renegotiated |

Non-proportional cover costs less than ceding a share of the business, and the insurer keeps the profits of a normal year. The price can rise after a large claim, and the reinsurer need not renew the cover. Few reinsurers offer stop loss on life insurance. One reason is that a pandemic would bring claims from many insurers at once.

> [!trap] Treating a retention on each life as non-proportional
> Under an excess of retention treaty, a $3{,}000{,}000$ policy with a $1{,}000{,}000$ retention is two-thirds ceded from the day it is issued. That is proportional reinsurance, although it is sometimes called excess of loss. Stop loss and catastrophe cover depend on the claims that occur.
