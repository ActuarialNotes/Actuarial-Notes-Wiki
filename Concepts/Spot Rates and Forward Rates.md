---
verification:
  status: stale
  confidence: null
  last_checked: 2026-09-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:cc6fd7bc48585fdee787bd1bf0c84b804fcb886fb0cdca1c10cb3164be6adffb
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.459-461, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA, Notation and terminology used for Exam FM, p.2, sha256:f6cfa778c3c08d8118ff41f1cda86eda553cf5542b73ade914082fa55a292a0c — https://www.soa.org/globalassets/assets/Files/Edu/2019/exam-fm-notation-terminology2.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 99, solutions PDF p.28, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 222, solutions PDF p.56, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 294, solutions PDF p.77, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, p.5, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Spot Rates and Forward Rates.md
---

**Spot Rates and Forward Rates** are two descriptions of the same term structure of interest rates. The [[Spot Rate]] $s_t$ is the annual effective rate earned on an investment made now and repaid in one sum at time $t$. The [[Forward Rate]] $f_{t,m}$ is the annual effective rate for an investment that starts $t$ years from now and lasts $m$ years, which the SOA calls the "$m$-year forward rate, deferred $t$ years" (or "starting in $t$ years").

Either set determines the other, because investing for $t$ years and then at the forward rate for $m$ more must accumulate to the same amount as investing at the $(t+m)$-year spot rate. So

> $$(1+s_t)^t\,(1+f_{t,m})^m = (1+s_{t+m})^{t+m}$$

> [!example]- With spot rates $s_2 = 4.5\%$ and $s_4 = 5.5\%$, what is the 2-year forward rate deferred 2 years? {Example}
> - The investment runs from time 2 to time 4, so $t = 2$ and $m = 2$.
> - The formula gives $(1.045)^2\,(1+f_{2,2})^2 = (1.055)^4$.
> - So $(1+f_{2,2})^2 = 1.238825/1.092025 = 1.134429$.
> - $f_{2,2} = 1.134429^{1/2} - 1 = 6.51\%$.
> - The forward rate is above both spot rates. The 4-year spot rate is a geometric average of the rates for years 1 to 2 and years 3 to 4, so for $s_4$ to exceed $s_2$ the later two years must earn more than $s_4$.

## Spot rates from one-year forward rates

The one-year forward rate from time $t$ to time $t+1$ is written $f_t$. Chaining one-year forward rates builds the spot rates, so

> $$(1+s_t)^t = (1+f_0)(1+f_1)\cdots(1+f_{t-1})$$

- $f_0 = s_1$, since the one-year forward rate starting now is the one-year spot rate.

> [!example]- The one-year forward rates are $f_0 = 3\%$, $f_1 = 4\%$ and $f_2 = 5.5\%$. What are the 2-year and 3-year spot rates? {Example}
> - $(1+s_2)^2 = (1.03)(1.04) = 1.0712$, so $s_2 = 1.0712^{1/2} - 1 = 3.50\%$.
> - $(1+s_3)^3 = (1.03)(1.04)(1.055) = 1.130116$, so $s_3 = 1.130116^{1/3} - 1 = 4.16\%$.

## Present value from a yield curve

Plotted against term, the spot rates form the [[Yield Curve|yield curve]], and the spot rates discount any set of cash flows $C_t$. The present value is

> $$\text{PV} = \sum_{t} \frac{C_t}{(1+s_t)^t}$$

Exam FM asks for the present value of a set of cash flows using a yield curve developed from forward and spot rates. To find it, convert whichever rates are given to spot rates (or to a product of forward-rate factors), then discount each cash flow at the rate for its own time. A [[Bond Price|bond]] is priced the same way, and two adjacent spot rates give a [[Forward Rate#One-year forward rates|one-year forward rate]].

> [!example]- With one-year forward rates $f_0 = 3\%$, $f_1 = 4\%$ and $f_2 = 5.5\%$, what is the present value of $\$1{,}000$ at the end of each of the next three years? {Example}
> - The accumulation factors $(1+s_t)^t$ are the products of the forward-rate factors: $1.03$, $1.0712$ and $1.130116$.
> - Discount each payment by its own factor: $1{,}000/1.03 = 970.874$, $1{,}000/1.0712 = 933.532$ and $1{,}000/1.130116 = 884.865$.
> - The present value is $970.874 + 933.532 + 884.865 = 2{,}789.27$.
