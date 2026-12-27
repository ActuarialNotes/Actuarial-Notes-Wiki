---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:a0f655686d95a55aecd8c5705b3c70da0f45ec7c24f141752138aa6cd0a38aac
  sources:
    - "PC1 Core Financial Statement Quarterly Return (2023 form), pages 20.11-20.22, sha256:1de8ae31f568e91557650a1e78720e2ea7e310953e91ba5210444bea212afae0 — https://www.casact.org/sites/default/files/2022-05/6c_irfs17_core.xlsx"
    - "PC2 Supervisory Quarterly Return (2023 form), contents and pages 60.25, 60.80 and 80.25, sha256:80070b06f101a632278aaa3407c646c0ae7c5062be3925266490c8bc8daf4251 — https://www.casact.org/sites/default/files/2022-05/6c_pc_irfs17_qrt.xlsx"
    - "PC3 Supervisory Annual Return (2023 form), contents and pages 60.35, 60.45 and 60.90, sha256:96f48370b9b23d5ab8a92beb1d4c40d9601362672640c84905ff671b2bd0522d — https://www.casact.org/sites/default/files/2022-05/6c_pc_irfs17_an.xlsx"
    - "OSFI, Property and casualty insurance return (2026), Section IV detailed instructions, pages 20.10-20.60, 60.25, 60.35, 60.45, 60.80, 60.90 and 80.25, sha256:b1d34dc1b5a97674e1837aedd8716633b5446c24a07d7ecec5a976642a4b6e7a — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/pc-insurance-return-section-iv-detailed-instructions"
    - "OSFI, Property and casualty insurance return (2026), Section II filing requirements, sha256:b5c45bfe49e8b1812f9ba43cca74414282cb62a7f0f84eb90578fc205753c179 — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/pc-insurance-return-section-ii-filing-requirements"
    - "OSFI, Reporting requirements for P&C insurance companies, filing table, sha256:4c4f1e23ebc20595298ede61f55b64ea7a3806ddb44bbfd18337aaf1197256b8 — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/reporting-requirements-property-casualty-insurance-companies"
    - "OSFI, PC4 instructions, Minimum Capital Test and Branch Adequacy of Assets Test (2026), introduction, sha256:1d6592328833e3b062882f99c5007c8c4be166372a802f6a94600de7e5532057 — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/pc-minimum-capital-test-branch-adequacy-assets-test-pc4-instructions-0"
    - "OSFI, Property and casualty companies dataset (Open Government Portal), resource list, sha256:31d1a6f116b352cf4b8ebbf5ea1b614923f4e9b8655386c3811a4b939b70e170 — https://open.canada.ca/data/en/dataset/4c6c515f-7c44-4bb6-ab56-c5f79f75f705"
    - "MSA Research, Legend of P&C KPIs and Descriptions (September 2023), p. 1, sha256:d1b4765b82bbf76c0b6e7be6fedac5104c6d71e5c7c7352218699662c26ef61b — https://www.msaresearch.com/wp-content/uploads/2023/09/MSA-Legend-of-PC-KPI-descriptions-1.pdf"
    - "OSFI, Minimum Capital Test guideline (2026), sections 1.1.1, 1.2.1, 4.2.1, 4.2.2 and 8.1, sha256:c9e2f9936a1a923ae85542d3be934bef36fa8f2aa45e80d11f70893d45596093 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2026"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Canadian Annual Return.md
---

![[Media/Figures/Canadian_Annual_Return.svg|340]]

The **Canadian Annual Return** is the standardised regulatory filing a Canadian P&C insurer submits after each year end to its regulators, [[OSFI]] and the provinces. Every insurer files the same forms, so companies can be compared with one another and monitored over time.

Its principal components are:

1. Audited **financial statements**:
   - the [[Financial Position|statement of financial position]];
   - the statements of profit or loss and [[Comprehensive Income|comprehensive income]];
   - the [[Statement of Changes in Equity|statement of changes in equity]];
   - the statement of cash flows;
   - the [[Notes to Financial Statements|notes]].
2. **Supplementary exhibits**:
   - insurance revenue and insurance service expenses by province and class of insurance;
   - claims development by accident year (the Canadian counterpart of Schedule P);
   - reinsurance ceded by reinsurer, with [[Registered Reinsurance|registered]] or [[Unregistered Reinsurance|unregistered]] status;
   - investment schedules.
3. The **[[MCT]]** calculation, filed as a return of its own (PC4), showing [[Capital Available|capital available]], [[Capital Required|capital required]] and minimum capital required.
4. The [[Appointed Actuary|Appointed Actuary's]] report and [[Statement of Actuarial Opinion|opinion]] on the [[Insurance Contract Liabilities|insurance contract liabilities]].

The [[Canadian Council of Insurance Regulators|CCIR]] approves the forms, and OSFI publishes the instructions for completing them. The [[Quarterly Return|quarterly return]] is a reduced version: PC1, PC2 and PC4 below are filed every quarter, and PC3 and the actuary's report only once a year. OSFI must receive a quarterly filing within 45 days and the annual one within 60.

OSFI publishes the data that federally regulated insurers file in PC1 to PC4, so an analyst outside a company can study it. The [[MSA Ratios|MSA ratios]], defined by MSA Research, are calculated from amounts in the return.

## The claims development exhibit

The claims development exhibit shows how each accident year's estimate has moved over successive valuations, so persistent adverse or favourable development becomes visible.

> [!example]- What could a regulator conclude from this insurer's development of accident year 2021? {Example}
> An insurer's annual return shows these estimates of ultimate claims for accident year 2021:
>
> | Valuation at year end | Estimated ultimate ($M) |
> | :--- | ---: |
> | 2021 | 142 |
> | 2022 | 148 |
> | 2023 | 157 |
> | 2024 | 169 |
>
> Surplus is $\$210$ million and total unpaid claims are $\$480$ million.
>
> > [!answer]-
> > - The cumulative adverse development is $169 - 142 = \$27$ million, $19\%$ above the original estimate.
> > - It is accelerating: $+\$6$M, $+\$9$M and $+\$12$M.
> > - Three movements in the same direction, each larger than the last, suggest reserving that is biased low rather than random error around an unbiased estimate.
> > - The same assumption may have been used for other accident years. If all $\$480$ million of unpaid claims is $19\%$ light, the deficiency is about $\$91$ million against $\$210$ million of surplus.
> > - Rates built on understated loss estimates are inadequate, so under [[IFRS 17]] some current groups of contracts may be [[Onerous Contract|onerous]].
> > - The [[MCT]] ratio is overstated to the extent the liabilities are understated.
> > - A regulator would ask what the Appointed Actuary's comparison of actual with expected claims showed at each valuation, and why the method or assumptions weren't changed sooner.

## The PC1, PC2 and PC3 returns

The financial statements and exhibits are divided between three returns. The P&C Provincial Return (PCPROV) is a fourth, and the MCT return, PC4, has its own form and instructions.

| Return | Filed | Contents |
| :--- | :--- | :--- |
| PC1, Core Financial Statement | Quarterly | The financial statements and the roll-forwards of insurance and reinsurance contract balances |
| PC2, Supervisory Quarterly | Quarterly | Results by class and by province, onerous contracts, reinsurance by reinsurer, expenses and an investment summary |
| PC3, Supervisory Annual | Annually | Claims development, discount rates, investment schedules and the officers' affidavits |

These pages hold the amounts closest to an actuary's work. The last column gives the pages that OSFI's 2026 instructions say they should agree with.

| Page | Return | Shows | Should agree with |
| :--- | :--- | :--- | :--- |
| 20.11 | PC1 | Liabilities and equity | |
| 20.14 | PC1 | Roll-forward of insurance contract liabilities, split into [[Liability for Remaining Coverage\|remaining coverage]] and [[Liability for Incurred Claims\|incurred claims]] | |
| 20.18 | PC1 | The same roll-forward for [[Reinsurance Contracts Held\|reinsurance contracts held]] | |
| 20.22 | PC1 | Profit or loss | |
| 60.25 | PC2 | [[Insurance Service Result\|Insurance service result]] by class | 20.22 |
| 60.80 | PC2 | [[Onerous Contract\|Onerous contracts]] by class | 20.14 and 20.18 |
| 80.25 | PC2 | Insurance service and other operating expenses | 20.22 |
| 60.35 | PC3 | Claims paid, incurred-claims liabilities and prior-year development by class | 20.14 less 20.18 |
| 60.45 | PC3 | Net ultimate claims by accident year | 20.14 less 20.18 |
| 60.90 | PC3 | Discount rates for incurred claims | The Appointed Actuary's report |

Page 60.45 shows undiscounted ultimates. Lines 210 and 220 then add the effects of discounting and of the [[Risk Adjustment for Non-Financial Risk|risk adjustment]] to reach the net liability on line 299, the amount that should agree with PC1. Page 60.35 measures prior-year development for each class as

> $$\text{Excess (Deficiency)} = L_0 - P - L_1$$

- $L_0$ is the net undiscounted liability for incurred claims at the prior year end.
- $P$ is the net amount paid in the year on claims of prior years.
- $L_1$ is the net undiscounted liability for those same years at the current year end.

> [!example]- Does page 60.45 agree with PC1, and how did prior years develop? {Example}
> The incurred-claims columns at the end of the year, in millions, are:
>
> | Page | Not under PAA | PAA present value | PAA risk adjustment |
> | :--- | ---: | ---: | ---: |
> | 20.14 | 43 | 298 | 12 |
> | 20.18 | 9 | 57 | 5 |
>
> Page 60.45 shows a net undiscounted liability of 285, an effect of discounting of $-13$ and an effect of the risk adjustment of $+10$. For all classes on page 60.35, $L_0 = 260$, $P = 90$ and $L_1 = 178$.
>
> > [!answer]-
> > - Page 20.14 gives $43 + 298 + 12 = 353$.
> > - Page 20.18 gives $9 + 57 + 5 = 71$.
> > - The net liability from PC1 is $353 - 71 = 282$.
> > - Page 60.45 gives $285 - 13 + 10 = 282$, so the two agree.
> > - Development is $260 - 90 - 178 = -8$, a deficiency of $\$8$ million.

## The return under IFRS 17

The forms changed in 2023, when insurers adopted [[IFRS 17]]. The statement of profit or loss now follows [[Insurance Revenue|insurance revenue]], [[Insurance Service Expenses|insurance service expenses]] and [[Insurance Finance Income or Expenses|insurance finance income or expenses]] in place of earned premium and incurred losses.
