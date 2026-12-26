---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-11
  last_checked_by: agent:validate-v1
  content_hash: sha256:a5fdce2cd7969d7a2ac2745460e58f808c59480859b8c9fbae985b0aacabed8d
  sources:
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §55 Redington Immunization and Convexity, PDF p.479, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §55 Redington Immunization and Convexity, PDF p.480, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §56 Full Immunization and Dedication, PDF p.486, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Questions (rev. Aug 2026), Q 268, questions PDF p.113, sha256:d20b5cf2b78cb4cddb3dc556e0df62c40b7d510b7941b546809cc58c4b71a069 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 268, solutions PDF p.69, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 295, solutions PDF p.77, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 181, solutions PDF p.47, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 333, solutions PDF p.88, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 432, solutions PDF p.112, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 106, solutions PDF p.30, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 5 General Cash Flows, Portfolios, and Asset Liability Management (20-30%), learning outcomes a)-c), PDF p.5, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "SOA study note FM-24-17, Alps, Using Duration and Convexity to Approximate Change in Present Value (2017), §1 Introduction, 'predicated on a flat yield curve', PDF p.3, sha256:530436d4707ecadba3a7bef6e1a9661b8d9e9bb173486edfb6924bc4a4992040 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-duration-convexity-present-value.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 103, solutions PDF p.29 ('The yield curve structure is not relevant'), sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.479-480, 486, 489, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf"
    - "SOA Exam FM Sample Solutions (rev. Aug 2026), Q 103, p.29; Q 147, p.40; Q 432, p.112, sha256:156a906e6f00cff0091d214d132c6a6fcb3346331a3debbfa047daeefcc0fe5d — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Immunization.md
---

![[Media/Figures/Immunization.svg|340]]

**Immunization** is structuring a [[Portfolio|portfolio]] of assets against the liabilities it funds so that a change in interest rates does not reduce the surplus, the present value of the assets less the present value of the liabilities. It is part of [[Asset-Liability Management|asset-liability management]], and the [[Asset-Liability Portfolio|asset-liability portfolio]] is what it protects.

There are three strategies, from the least to the most restrictive:

| Strategy | Conditions at the current rate | Protects the surplus against |
| :--- | :--- | :--- |
| [[Redington Immunization]] | equal present values, equal durations, asset convexity greater than liability convexity | small changes in the rate |
| [[Full Immunization]] | equal present values, equal durations, asset cash flows before and after each liability | any immediate change in the rate |
| [[Cash Flow Matching]] | asset cash flows equal to the liability cash flows at every date | any movement in interest rates, with less rebalancing |

The first two conditions of Redington and full immunization are [[Duration Matching|duration matching]]. Together they make the surplus and its derivative with respect to the rate both zero. Either [[Macaulay Duration|Macaulay]] or [[Modified Duration|modified duration]] may be matched, since both are measured at the same rate. When an asset amount is unknown, the condition that the present values are equal is used to find it.

> [!example]- Is this position Redington immunized? {Example}
> The assets and the liabilities each have present value $\$10{,}000$ and Macaulay duration 5 at the current rate. The convexity of the assets is 30 and the convexity of the liabilities is 32.
>
> > [!answer]-
> > - The present values are equal, so the first condition holds.
> > - The durations are equal, so the second condition holds.
> > - The convexity of the assets is less than that of the liabilities, so the third condition fails.
> > - The position is not Redington immunized. A small change in the rate either way would leave the assets worth less than the liabilities.

## Assumptions and limits

Redington and full immunization are developed under a flat [[Yield Curve|yield curve]], in which one rate discounts every cash flow. A change in interest rates moves that one rate, which is a parallel shift of the curve. Neither gives any guarantee when the yield curve shifts in a non-parallel way. The need for immunization does not depend on the shape of the curve: long-term rates below short-term rates do not reduce it. In practice the strategies also face these difficulties:

- The rate $i$ at which to match is not always clear.
- Redington immunization does not work well for large changes in $i$.
- Short-term rates are more volatile than long-term rates.
- The portfolio must be rebalanced often to keep the durations of the assets and liabilities equal.
- The liability cash flows may not be known exactly and may have to be estimated.
- Assets may not have maturities long enough to match the liabilities.
