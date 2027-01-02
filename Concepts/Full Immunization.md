---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:9c152c7a6d67f19370150afc2acdcf0ba66b8c84e3ba50c268451ef8713c4412
  sources:
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 382, solutions PDF p.101, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 307, solutions PDF p.81, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 333, solutions PDF p.88, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.486-489, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.486-488, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 382, p.100, sha256:156a906e6f00cff0091d214d132c6a6fcb3346331a3debbfa047daeefcc0fe5d — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions, Q339: the two full immunization equations valued at the liability date (PDF p.89), read 2027-01-02, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Full Immunization.md
---

![[Media/Figures/Full_Immunization.svg|340]]

**Full Immunization** is arranging assets against a liability so that the surplus, the present value of the assets less the present value of the liability, is zero at the current interest rate and positive after any immediate change in the rate, however large. [[Redington Immunization]] protects only against small changes.

A single liability due at time $T$ is fully immunized at the current rate $i$ when

1. The present value of the assets equals the present value of the liability.
2. The [[Duration Matching|duration of the assets equals the duration of the liability]].
3. There is an asset cash flow before time $T$ and one after it.

The third condition makes the assets' [[Convexity|convexity]] greater than the liability's, so a fully immunized position is also Redington immunized.

With an amount $A$ received at time $T - a$ and an amount $B$ at time $T + b$, funding a liability $L$ due at time $T$, conditions 1 and 2 are

> $$
> \begin{aligned}
> & A\,(1+i)^{a} + B\,(1+i)^{-b} = L \\
> & A \text{ is paid } a \text{ years before } L \\
> & B \text{ is paid } b \text{ years after } L
> \end{aligned}
> $$

> $$a\,A\,(1+i)^{a} = b\,B\,(1+i)^{-b}$$

- $a > 0$ and $b > 0$, which is condition 3.

These are the two conditions with every cash flow valued at time $T$, the liability's date. Valuing at time $T$ instead of time 0 multiplies every present value by $(1+i)^T$, which changes neither condition. The second equation says the derivative of the surplus with respect to $i$ is zero.

> [!example]- What amounts at times 5 and 12 fully immunize the liability, and what is the surplus after an immediate move to 3% or 7%? {Example}
> A liability of $\$5{,}000$ is due at time 8, valued at an effective rate of 5%. The assets are zero-coupon bonds maturing at times 5 and 12.
>
> > [!answer]-
> > - Here $a = 3$ and $b = 4$. Write $X = A\,(1.05)^3$ and $Y = B\,(1.05)^{-4}$, the bonds' values at time 8.
> > - The equations are $X + Y = 5{,}000$ and $3X = 4Y$, so $X = 2{,}857.14$ and $Y = 2{,}142.86$.
> > - The maturity amounts are $A = 2{,}857.14\,(1.05)^{-3} = 2{,}468.11$ and $B = 2{,}142.86\,(1.05)^{4} = 2{,}604.66$.
> > - At 5% the assets and the liability are both worth $5{,}000\,(1.05)^{-8} = 3{,}384.20$.
> > - At 3% the assets are worth $3{,}955.86$ and the liability $3{,}947.05$, a surplus of $8.82$.
> > - At 7% the assets are worth $2{,}916.23$ and the liability $2{,}910.05$, a surplus of $6.18$.

The two equations can also be solved for the time of an asset, when its amount is unknown too.

> [!example]- What single later payment fully immunizes this liability? {Example}
> A liability of $\$1{,}000$ is due at time 6, valued at 5%. An asset pays $\$345.54$ at time 3.
>
> > [!answer]-
> > - With $a = 3$, the earlier asset's value at time 6 is $345.54\,(1.05)^3 = 400$.
> > - The first equation gives the later payment's value at time 6 as $1{,}000 - 400 = 600$.
> > - The second gives $3 \times 400 = b \times 600$, so $b = 2$ and the payment is due at time 8.
> > - Its amount is $600\,(1.05)^{2} = 661.50$.

## Several liabilities

For several liabilities, the construction is repeated for each one, with two asset cash flows for each liability. Like a Redington-immunized portfolio, a fully immunized one must be rebalanced periodically to keep the durations of the assets and liabilities equal. The protection is against a change in the one rate of a flat [[Yield Curve|yield curve]], a parallel shift.
