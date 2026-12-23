---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:c347fdf15d1132a4bd0d9ebc75b049c6ebff335afd4858dca9b58a8542dd186d
  sources:
    - "IFRS 17 as adopted by Regulation (EU) 2021/2036, ¶55, 59, 78, 86 and Appendix A, sha256:c3fd00c0bff726d1886fffc0404815217cba23a84d155d681cfbf9fa631ec315 — https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32021R2036"
    - "EFRAG, Summary of US GAAP requirements for insurance and comparison with IFRS 17 (TEG paper 05-06, March 2020), ¶12-41, sha256:aa5b2e0698b924ac1adaa27f17e814bd897313006af02edc6a81406d1e7c87e5 — https://efrag.org/system/files/sites/webpublishing/Meeting%20Documents/1912072022590542/05-06%20-%20US%20GAAP%20updated%20March%202020%20-%20EFRAG%20TEG%2020-03-05.pdf"
    - "Odomirok et al., Financial Reporting Through the Lens of a Property/Casualty Actuary (CAS, 2014), printed pp.8-11, 302-306, sha256:eee4cf26c25cc24d4802029ecc44bbc9b419f2bfa9d1859e6e808884a0ec04e6 — https://www.casact.org/sites/default/files/database/studynotes_odomirok-etal_financial-reportingv4.pdf"
    - "NAIC, Accounting Practices and Procedures Manual, March 2025, Part 1 (Indiana DOI copy), Preamble ¶17-31, SSAP 65 ¶10, SSAP 71 ¶2, sha256:a29e7223b53854eff1beb79c3fd6a969c54529d2dacc74510ea122a5c7b4ad13 — https://www.in.gov/idoi/files/INDAP25-Pt-1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Accounting Frameworks.md
---

An **Accounting Framework** is a set of rules under which an insurer measures and reports its transactions, built for one kind of user. A U.S. property-casualty insurer reports to state regulators under [[Statutory Accounting Principles|statutory accounting (SAP)]], to investors and lenders under [[GAAP]] if it issues GAAP statements, to a foreign parent or market under [[IFRS]], and to the IRS on a tax basis, while management also works from internal figures of its own.

| Framework | Set by | Primary users |
| --- | --- | --- |
| Statutory accounting (SAP) | The domiciliary state, built on the NAIC's *Accounting Practices and Procedures Manual* | Regulators |
| GAAP | The FASB, with the SEC overseeing it | Existing and potential investors, lenders and other creditors |
| IFRS | The IASB | Users in many countries outside the U.S. |
| Tax basis | The tax law passed by Congress, enforced by the IRS | The IRS |
| Management reporting | Management's own decisions | Management |

Which source of guidance governs within each framework is set by its [[Accounting Rule Hierarchy|rule hierarchy]].

> [!example]- Which framework would each of these users read? {Example}
> 1. The insurance department of the insurer's home state, checking whether it can still pay its claims.
> 2. A bank deciding whether to lend to the insurer's publicly traded holding company.
> 3. The IRS.
> 4. The insurer's foreign parent, an IFRS filer that consolidates it into group accounts.
> 5. The chief underwriting officer, deciding whether to keep writing commercial auto in one state.
>
> > [!answer]-
> > - The state insurance department reads SAP. The regulator is the primary user of statutory statements, which are built to measure solvency.
> > - The bank reads GAAP. A lender is a primary user of general purpose financial reports, and a public company files GAAP statements with the SEC.
> > - The IRS reads the tax basis, which starts from statutory income and adjusts it as the tax law requires.
> > - The foreign parent reads IFRS, because it files under it, so the U.S. subsidiary's results must be prepared on that basis for the group.
> > - The chief underwriting officer reads management reporting. Management can obtain the information it needs internally, in whatever detail the decision calls for.

## Statutory accounting

SAP is the accounting prescribed or permitted by the insurer's domiciliary state, built on the NAIC's *Accounting Practices and Procedures Manual*, so two insurers can follow slightly different statutory rules, and each discloses its departures from the NAIC Manual. Its primary users are regulators, whose concern is solvency: whether policyholder and other obligations will be met when they come due. It therefore stresses the ability to pay claims in the future and applies conservatism. It expenses acquisition costs as incurred and reports loss and premium reserves net of reinsurance.

SAP counts only admitted assets, so an insurer's statutory surplus is

> $$\text{Statutory surplus} = \text{Admitted assets} - \text{Liabilities}$$

- $\text{Admitted assets}$ are the assets SAP allows on the balance sheet, those available to meet policyholder obligations.

## GAAP

U.S. GAAP is set by the FASB, with the SEC overseeing it and setting the rules for publicly traded companies. Publicly traded insurers report under it, and privately held companies may too. Its general purpose reports are directed at existing and potential investors, lenders and other creditors deciding whether to provide resources to the entity, so it stresses the earnings that emerge period by period, matching revenue with expense. The FASB notes that regulators may find general purpose reports useful, but those reports are directed at investors, lenders and other creditors. Regulators' own framework is SAP.

Acquisition costs are deferred and amortised, and reinsurance is shown gross, with loss reserves as a liability and amounts recoverable from reinsurers as an asset.

> [!example]- What loss reserve does this insurer report under SAP and under GAAP, and what total assets? {Example}
> At year end an insurer's gross unpaid losses are $\$500$ million, and $\$120$ million of that is recoverable from reinsurers. It holds $\$900$ million of other admitted assets.
>
> > [!answer]-
> > - SAP reports the loss reserve net of reinsurance. GAAP reports it gross and shows the recoverable as an asset.
> > - Under SAP the liability is $500 - 120 = \$380$ million, and total assets stay at $\$900$ million.
> > - Under GAAP the liability is the gross $\$500$ million, and total assets are $900 + 120 = \$1{,}020$ million.
> > - Equity is $\$520$ million on both bases, but the GAAP balance sheet is larger on both sides.

## IFRS

International Financial Reporting Standards are issued by the IASB and used in many countries outside the U.S. They reach U.S. insurers that have international subsidiaries or that are subsidiaries of IFRS filers. Insurance contracts are measured under [[IFRS 17]].

## Tax basis

For an insurer the starting point for taxable income is statutory income, which is then adjusted. Taxable income is

> $$\text{Taxable income} = \text{SAP income} \pm \text{Tax adjustments}$$

- $\text{Tax adjustments}$ are the departures the tax law makes from statutory income, set out on [[Insurance Income Tax]].

The adjustments specific to insurers mostly accelerate income, chiefly through discounting loss reserves and reducing the unearned premium that may be deducted. Because it follows tax law rather than an accounting concept, tax accounting may be more or less conservative than SAP.

## Management reporting

Management does not have to rely on general purpose reports, because it can obtain the information it needs internally. Internal reporting is shaped by management's own decisions rather than by an outside user. Capital needs, for example, can be judged on bases beyond the statutory one, including an economic basis.

## IFRS 17 compared with U.S. GAAP

Most property-casualty contracts are short-duration contracts under U.S. GAAP and can use the [[Premium Allocation Approach|premium allocation approach]] under IFRS 17. Both then recognise premium over the coverage period. The main differences are:

| Item | U.S. GAAP | IFRS 17 |
| :--- | :--- | :--- |
| Discounting of unpaid claims | Only in limited cases | Required, except that claims due within a year of being incurred may be left undiscounted |
| Margin for uncertainty | No explicit margin | An explicit risk adjustment |
| Acquisition costs | A separate asset, limited to costs of successful sales | Deducted from the liability for remaining coverage, and may include costs of unsuccessful sales |
| Unprofitable business | Premium deficiency test, which writes off deferred acquisition costs first | Loss recognised for each onerous group |
| Reinsurance | Recoverable shown as an asset | Reinsurance held shown as an asset, with ceding commissions that don't depend on claims deducted from the premium |

> [!example]- How much would this insurer's equity change on moving from U.S. GAAP to IFRS 17? {Example}
> Unpaid claims are 500 undiscounted and 460 at present value, and the risk adjustment is 25. Unearned premium is 300 and deferred acquisition costs are 60. All premium has been received, there is no reinsurance or tax, and both frameworks defer the same costs.
>
> > [!answer]-
> > - Under U.S. GAAP the liabilities are $500 + 300 = 800$, and the deferred costs are an asset of 60. The net liability is 740.
> > - Under IFRS 17 the liability for incurred claims is $460 + 25 = 485$.
> > - The liability for remaining coverage is $300 - 60 = 240$, so the total is 725.
> > - Equity is 15 higher under IFRS 17. Discounting adds 40 and the risk adjustment takes away 25.
> > - Total assets are 60 lower, because the deferred costs are now inside the liability.

> [!trap] Mixing net and gross reserves
> SAP nets ceded reserves against the liability, and GAAP shows them gross with a recoverable asset. An estimate of unpaid claims compared with the booked reserve must be prepared net for SAP and gross for GAAP.
