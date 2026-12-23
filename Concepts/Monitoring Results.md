---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:bb251f5c3d865a0002bc10cd472ea5f62d7c27ba24de0726559bbd83755c0ad3
  sources:
    - "SOA, Fundamentals of Actuarial Practice (FAP): Module Objectives (2020), Monitoring Results, Sections 1-4, pp.17-18, sha256:e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf"
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Introduction to Part 2, printed p.27; Ch. 4, printed pp.44-47; Ch. 7, printed pp.96-97; Ch. 8, printed p.133; Ch. 13, printed p.288; Ch. 15, printed pp.350-353, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/database/studynotes_friedland_estimating.pdf"
    - "Venter, Testing the Assumptions of Age-to-Age Factors (PCAS 1998), implication 6 on high or low diagonals, sha256:58523222aa33f1b8c82455818e8c2da1b8f24aee7d83badf8c88d2f71a638dcb — https://www.casact.org/sites/default/files/2021-03/7_Venter_Factors.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Monitoring Results.md
---

**Monitoring Results** is the regular comparison of actual experience with the experience an actuary's work expected, made to decide whether that work still holds. It is the last stage of the [[Actuarial Control Cycle]]. It has three steps:

1. **Gather the data.** The actuary decides which results to monitor and validates the data for them.
2. **Analyze the results.** The actual results are compared with the expected, and the source of each difference is found.
3. **Give feedback.** The actuary reports what the differences mean and recommends what to change, if anything.

For [[Unpaid Claims|unpaid claim estimates]], the comparison is an [[Actual vs Expected Analysis|actual versus expected analysis]] of reported claims, paid claims or claim counts. It is one of the most useful tests of an estimate's accuracy, and it supports financial reporting, budgeting, pricing and planning for the next complete analysis.

> [!example]- Which results should an insurer monitor each quarter between its annual reserve reviews? {Example}
> - Reported claims and paid claims by accident year, because each can be compared with the emergence that the last review expected.
> - Claim counts, because they show whether a difference comes from the number of claims or their size.
> - Exposures for the current period, because a growing book needs more [[IBNR]] even when claims emerge as expected.

## Finding the source of a difference

A difference in total claims can be split into the part from [[Frequency|claim counts]] and the part from [[Severity|average claim size]]. With $N$ claims of average size $X$, where the subscripts $A$ and $E$ mean actual and expected, the difference is

> $$N_A X_A - N_E X_E = (N_A - N_E)\,X_E + N_A\,(X_A - X_E)$$

- $(N_A - N_E)\,X_E$ is the part from the number of claims.
- $N_A\,(X_A - X_E)$ is the part from the size of the claims.

> [!example]- How much of the difference comes from the number of claims, and how much from their size? {Example}
> An insurer expected 1,000 claims averaging $\$5{,}000$. It had 1,100 claims averaging $\$5{,}200$.
>
> > [!answer]-
> > - Expected claims are $1{,}000 \times 5{,}000 = \$5{,}000{,}000$ and actual claims are $1{,}100 \times 5{,}200 = \$5{,}720{,}000$, a difference of $\$720{,}000$.
> > - The number of claims accounts for $100 \times 5{,}000 = \$500{,}000$.
> > - The size of the claims accounts for $1{,}100 \times 200 = \$220{,}000$.
> > - Most of the difference is from the number of claims, so the actuary looks first at frequency.

## Possible causes

| Cause | Example | Typical response |
| --- | --- | --- |
| Random fluctuation | One large loss | Keep the [[IBNR]], add the loss itself, and continue monitoring |
| A change in operations | Case reserves strengthened, or claims settled faster | Adjust the development pattern or the data |
| A change in experience | Fewer accidents after a safety program | Revise the expected claims |
| A change in the business | Higher deductibles, or a new mix of risks | Restate the history on the new basis |
| An unsuitable method or assumption | One trend rate used for years with different trends | Change the method or assumption |

Differences with the same sign in most accident years suggest a systematic cause. A difference in one accident year suggests something particular to that year. The actuary confirms the cause with claims and underwriting staff before changing an estimate.

> [!example]- Should the actuary lower the ultimate claims for all four accident years? {Example}
> In one calendar year, paid claims for each of the four latest accident years were below expected. The claims department replaced its payment system in the same year.
>
> > [!answer]-
> > - All four years moved the same way, so the cause is likely to be systematic.
> > - The new system may have delayed payments, which changes when claims are paid and not what they cost.
> > - The actuary checks closed claim counts and reported claims. If counts closed are also low and reported claims are as expected, a delay is the likely cause.
> > - **The ultimate claims are not lowered** on this evidence, and the comparison is repeated once payments return to normal.

> [!trap] Changing an estimate after one difference
> One period above or below expected does not show that an estimate is wrong. The size of the difference, its pattern across years and its cause decide whether to change the estimate.
