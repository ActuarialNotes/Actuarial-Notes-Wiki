---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us
  content_hash: sha256:4b6564c1447b3cdd74bcc8375156192aa66a49bff00d863e324a67b54c39da38
  sources:
    - "15 U.S.C. § 1012 (McCarran-Ferguson Act), § 1012(a) and (b), sha256:f1dcc7c87159c8bc219eb79085e5e7ec043a30934d755c00fb9049dd2ff7e5a7 — https://www.govinfo.gov/content/pkg/USCODE-2023-title15/pdf/USCODE-2023-title15-chap20-sec1012.pdf"
    - "NAIC, U.S. insurance solvency regulatory framework, 2013, PDF pages 5 and 8, sha256:77020d3a75a8043a1c773a26bb3b750c65274d68e764757c018e9e0099621e77 — https://www.casact.org/sites/default/files/2021-03/6U_NAIC_Solvency_Regulatory_Framework.pdf"
    - "KPMG for PACICC, 2015, part 2, PDF pages 12 to 14, sha256:dfeb3261a08d006f20db422d1123bd5983dee29907f1fbb5a4b657bf5005f8fd — https://www.pacicc.ca/wp-content/uploads/2017/11/Actuaries-Role-in-Safeguarding-the-Solvency.pdf"
    - "Insurance Companies Act (Canada), Department of Justice XML, ss. 52 and 369, sha256:cbada01408adbdfa3a30b676e395f64f87ac7d5c9bd68ab7209b1eded9e077f1 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-11.8.xml"
    - "SOA, The General Insurance Regulatory Environment, 2025, sections 1 to 3, 7 and 9, sha256:2820ae03f8988217aeb587e3eae3d819234ca440cc2699de51500256e2e6e6ab — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-gi-regulatory.pdf"
    - "Alberta Automobile Insurance Rate Board, Filing Guidelines effective January 1, 2027, section A, PDF page 1, sha256:885b931f1abace7b866b7decd9c3688ba89371f4caf442c5c5ef57e969a54fa9 — https://www.airbfordrivers.ca/wp-content/uploads/2026/12/Filing-Guidelines-Effective-January-1-2027-Final.pdf"
    - "OSFI, Supervisory Framework, principles-based supervision, sha256:56b7cd4b7888492610f441449c69ffcb924bf15ef955ba398b2cba1be0223331 — https://www.osfi-bsif.gc.ca/en/supervision/supervisory-practices/supervisory-framework"
    - "OSFI, Corporate Governance Guideline 2018, introduction, sha256:fc6587f8af183842e9fa3e13c2acbb5b5a14c935edb20448dcdaea7ab4d9e5ae — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/corporate-governance-guideline-2018"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Insurance Regulation.md
---

![[Media/Figures/Insurance_Regulation.svg|340]]

**Insurance Regulation** in Canada is the supervision of insurers by government, split between a federal solvency regulator, [[OSFI]], and provincial regulators who license insurers and oversee [[Market Conduct Regulation|market conduct]] and [[Rate Regulation|rates]]. A federally regulated insurer answers to OSFI for its capital and to each province it writes in for how it sells and prices.

The work divides into two parts ([KPMG for PACICC, 2015](https://www.pacicc.ca/wp-content/uploads/2017/11/Actuaries-Role-in-Safeguarding-the-Solvency.pdf), part 2):

| Part | Regulator | What it covers |
| --- | --- | --- |
| Solvency | [[OSFI]] for federally incorporated insurers and branches of foreign insurers; the province for insurers incorporated there | The insurer's capital and financial condition |
| Market conduct | Each province where the insurer is licensed | Rates, underwriting, claims handling, and the insurers and agents themselves |

Most property and casualty insurers are federally incorporated, so OSFI supervises them under the [[Insurance Companies Act]]. In Quebec, the Autorité des marchés financiers supervises every insurer licensed there for solvency as well as market conduct. The split between governments is covered under [[Federal-Provincial Jurisdiction]].

The provincial and territorial regulators coordinate through the [[Canadian Council of Insurance Regulators]], a [forum](https://www.ccir-ccrra.org/) that promotes harmonized regulation. OSFI takes part as an associate member. The laws still differ by province, and the industry has asked for them to be harmonized (KPMG, part 2).

> [!example]- Which regulator addresses each of these four questions? {Example}
> A federally incorporated insurer writes personal automobile insurance in Ontario and Alberta and commercial property across Canada. The questions are:
>
> 1. Whether the company holds enough capital.
> 2. Whether its Alberta auto rates may increase $6\%$.
> 3. Whether a claims-handling practice is unfair to policyholders.
> 4. Whether the company may write business at all.
>
> > [!answer]-
> > - Capital is federal solvency supervision, so **OSFI** addresses it, through the [[MCT]] and its capital ratio targets.
> > - Rates are provincial [[Rate Regulation|rate regulation]]. **Alberta's Automobile Insurance Rate Board** must [approve a change](https://www.airbfordrivers.ca/wp-content/uploads/2026/12/Filing-Guidelines-Effective-January-1-2027-Final.pdf) to an auto rating program there. Ontario decides separately for Ontario.
> > - Market conduct is provincial, so **the provincial regulator** where the conduct occurred addresses it.
> > - Writing business needs **both**. The Superintendent approves the start of business by order ([Insurance Companies Act](https://laws-lois.justice.gc.ca/eng/acts/I-11.8/FullText.html), s. 52), and each province issues its own licence.

## Rationales for insurance regulation

The two main concerns of insurance regulation are protecting consumers and keeping insurers financially sound. Three reasons lie behind them ([Society of Actuaries study note, 2025](https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-gi-regulatory.pdf)):

1. **Solvency.** An insurance contract is worth only the insurer's ability to pay the claim when it comes.
2. **Knowledge.** A policy is long and complex, and many buyers don't know the business of insurance.
3. **Availability and affordability.** Auto insurance is mandatory in most places, so it must be available to everyone at a fair price. A **[[Residual Market|residual market]]** serves those who can't find it elsewhere.

> [!example]- A commentator argues that competition alone protects insurance consumers, so solvency regulation is unnecessary. What is the actuarial response? {Example}
> - Competition does help consumers, because it drives innovation and prices that reflect the risk. Regulation shouldn't stifle it without need.
> - Low prices can also be inadequate ones. PACICC's research puts inadequate pricing and deficient liabilities first among the causes of Canadian property and casualty insolvencies ([KPMG for PACICC, 2015](https://www.pacicc.ca/wp-content/uploads/2017/11/Actuaries-Role-in-Safeguarding-the-Solvency.pdf), part 2).
> - An insolvency costs others too: the surviving insurers pay [[Guaranty Funds|guaranty fund]] assessments ([[PACICC]]), and claims above the fund's limits may not be paid in full.
> - Competition alone therefore doesn't protect the consumer. Solvency regulation reduces the chance of a failure, but it isn't meant to remove it.

## Principles-based regulation

OSFI's supervision is [[Principles-Based Regulation|principles-based]]. It sets its expectations in guidelines and [avoids being prescriptive where possible](https://www.osfi-bsif.gc.ca/en/supervision/supervisory-practices/supervisory-framework). Its [[Corporate Governance]] guideline, for example, says that good practice [depends on the insurer's size, complexity, strategy and risk profile](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/corporate-governance-guideline-2018).

The [[Insurance Companies Act]] also requires an [[Appointed Actuary]], who must tell OSFI about a material adverse matter if the company doesn't act on it (s. 369).

> [!trap] Naming only one regulator
> A federally regulated insurer has more than one regulator. An answer that names only OSFI for a market-conduct question, or only the province for a capital question, has missed the split.

## Insurance regulation in the United States

In the United States, the states are the main regulators of insurance, for solvency as well as market conduct. Under the McCarran-Ferguson Act, a federal law doesn't override a state law that regulates the business of insurance unless the federal law specifically relates to that business ([15 U.S.C. § 1012](https://www.govinfo.gov/content/pkg/USCODE-2023-title15/pdf/USCODE-2023-title15-chap20-sec1012.pdf)). The [[National Association of Insurance Commissioners]] helps the states work together. The roles of the states and the federal government are under [[State and Federal Insurance Regulation]].
