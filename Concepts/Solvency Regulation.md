---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us
  content_hash: sha256:a66b25204c269e427bd3651dfa61ef401ab806486cdb8d60f98aaa7402e10862
  sources:
    - "NAIC, U.S. insurance solvency regulatory framework, 2013, PDF pages 4, 8, 14, 16 and 18, sha256:77020d3a75a8043a1c773a26bb3b750c65274d68e764757c018e9e0099621e77 — https://www.casact.org/sites/default/files/2021-03/6U_NAIC_Solvency_Regulatory_Framework.pdf"
    - "OSFI Act, Department of Justice XML, s. 4, sha256:fd2427acb78a8d388bbca275ac89b96777dde8b4c82b638e7e11067503d61748 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/O-2.7.xml"
    - "Insurance Companies Act (Canada), Department of Justice XML, s. 515, sha256:cbada01408adbdfa3a30b676e395f64f87ac7d5c9bd68ab7209b1eded9e077f1 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-11.8.xml"
    - "OSFI, Minimum Capital Test 2026, overview and required capital, sha256:54961bf4bbd642853b759bbea2374d0ae56d34464a7c9563fb345391866649bb — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2026"
    - "OSFI, Regulatory Capital and Internal Capital Targets 2025, supervisory and internal targets, sha256:246b359959e9263c001b2e75b3cc085015bd189cdf5dcddb677a55e85c946bf4 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/regulatory-capital-internal-capital-targets-2025"
    - "OSFI, Own Risk and Solvency Assessment, definition, sha256:c4f175c23ddf1c7de821432b8b5693150a2f23964419726950864d4c1a74c2fe — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/own-risk-solvency-assessment"
    - "OSFI, Guide to Intervention for federally regulated property and casualty insurers, stages, sha256:ed8d2f848e1f56ec9ce286cf0d9f52c83c3feb1366df052e22e7c847e6e36df9 — https://www.osfi-bsif.gc.ca/en/supervision/supervisory-practices/guides-intervention/guide-intervention-federally-regulated-property-casualty-insurance-companies"
    - "SOA, The General Insurance Regulatory Environment, 2025, sections 7.4, 9 and 9.1, sha256:2820ae03f8988217aeb587e3eae3d819234ca440cc2699de51500256e2e6e6ab — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-gi-regulatory.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Solvency Regulation.md
---
![[Media/Figures/Solvency_Regulation.svg|340]]

**Solvency Regulation** is the supervision of an insurer's [[Solvency|ability to pay claims as they come due]], through [[Capital Required|capital requirements]], financial reporting, monitoring, and intervention when an insurer weakens. In Canada it is [[OSFI]]'s job for federally incorporated insurers and branches of foreign insurers, and the province's for insurers incorporated there ([KPMG for PACICC, 2015](https://www.pacicc.ca/wp-content/uploads/2017/11/Actuaries-Role-in-Safeguarding-the-Solvency.pdf), part 2). It is distinct from [[Market Conduct Regulation|market conduct]] and [[Rate Regulation|rate]] regulation.

In outline, the condition a solvency regulator supervises is

> $$\text{Assets} \ge \text{Liabilities} + \text{Required Capital}$$

- $\text{Liabilities}$ are mostly [[Insurance Contract Liabilities|insurance contract liabilities]], the claims and unearned premium the insurer owes.
- $\text{Required Capital}$ is the capital the regulator requires on top of the liabilities, set by a test such as the [[MCT]].

An insurer below its minimum can be treated as insolvent even if its assets exceed its liabilities ([Society of Actuaries study note, 2025](https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-gi-regulatory.pdf), section 9.1).

## Tools of the Canadian regime

OSFI supervises a property and casualty insurer's solvency with:

- The **[[MCT]]**, the capital test. The [[Insurance Companies Act]] requires adequate capital (s. 515), and the MCT guideline measures it.
- The **[[ORSA]]**, the insurer's [own assessment](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/own-risk-solvency-assessment) of its risks and the capital they need.
- The **[[Appointed Actuary|appointed actuary]]**, who values the liabilities and reports on financial condition through the [[FCT]].
- The **guide to intervention**, which sets out what OSFI does at [each stage](https://www.osfi-bsif.gc.ca/en/supervision/supervisory-practices/guides-intervention/guide-intervention-federally-regulated-property-casualty-insurance-companies) of an insurer's decline.

## Features of the Canadian regime

Required capital is **risk-based**. The [MCT](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2026) adds the capital for [[Insurance Risk Margin|insurance]], [[Market Risk Margin|market]], [[Credit Risk Margin|credit]] and [[Operational Risk Margin|operational]] risk, less a [[Diversification Credit|diversification credit]].

The regime does not aim at **zero failures**. OSFI must protect policyholders while letting insurers compete and take reasonable risks, and its Act says that insurers can fail ([OSFI Act](https://laws-lois.justice.gc.ca/eng/acts/O-2.7/section-4.html), s. 4). [[PACICC]] protects policyholders when one does. Rules strict enough to prevent every failure would keep new insurers out and weaken competition ([Society of Actuaries study note, 2025](https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-gi-regulatory.pdf), section 9).

It aims at **early intervention**. The minimum MCT ratio is $100\%$, and the [[Supervisory Target Capital Ratio|supervisory target]] of $150\%$ is set above it so that OSFI has an [early signal](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/regulatory-capital-internal-capital-targets-2025). Each insurer sets its own [[Internal Target Capital Ratio|internal target]] and is expected to stay above it.

## Conflict with rate regulation

Rate regulation has two aims that pull against each other. Rates must be high enough to keep the insurer sound, and low enough to be affordable. Strict regulation that holds down rates when an increase is indicated can leave them inadequate, and can lead insurers to leave the market ([Society of Actuaries study note, 2025](https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-gi-regulatory.pdf), section 7.4). For most Canadian insurers the two sides sit with different regulators: the provinces regulate rates, and [[OSFI]] regulates capital.

> [!example]- How does rate suppression flow through the solvency framework? {Example}
> A province holds auto rate increases to $2\%$ a year for three years while claims costs rise $8\%$ a year.
>
> > [!answer]-
> > - After three years prices are $1.02^3 = 1.061$ times the base and costs are $1.08^3 = 1.260$ times, so costs have grown about $19\%$ more than premium.
> > - If the premium no longer covers the costs, the losses reduce capital available, which lowers the [[MCT]] ratio.
> > - Insurers may stop writing in the province. Coverage becomes harder to find, and more drivers need the [[Residual Market|residual market]].
> > - If the ratio nears or falls below the supervisory target, OSFI steps up its supervision. It can't fix the cause, because it doesn't set rates.

## Solvency regulation in the United States

In the United States, each state's insurance department has the final responsibility for insurer solvency, and the National Association of Insurance Commissioners (NAIC) assists the states without binding them. Insurers file standard financial statements, regulators analyze them and examine each insurer at least once every five years, and a low [[Risk-Based Capital|risk-based capital]] ratio requires regulators to act. Some insolvencies are expected, and the aim is to limit how often they happen and how large they are ([NAIC, 2013](https://www.casact.org/sites/default/files/2021-03/6U_NAIC_Solvency_Regulatory_Framework.pdf)). The tools are under [[Solvency Monitoring]].
