---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:aca229b086dc4015ef0516694ad5ac4ef913e3a9488084b96be3f70bdcb83a1c
  sources:
    - "26 U.S.C. 11, (b) — https://www.law.cornell.edu/uscode/text/26/11 (sha256 ea8be7a83f51e8ebdd52a838f26076e5c65647638c2247c1f9154e31d51bc96c)"
    - "26 U.S.C. 55, (b)(2) — https://www.law.cornell.edu/uscode/text/26/55 (sha256 abb9f5e491e892fdacce5f127bef4758a6e53ec4f6ab263966cfd1d77774cef8)"
    - "26 U.S.C. 163, (j) — https://www.law.cornell.edu/uscode/text/26/163 (sha256 53ffe40298098e81a13e4f8a61f807299bd7e9856ff9ce55aee0dc5b6e1b091d)"
    - "26 U.S.C. 172, (a)-(b) — https://www.law.cornell.edu/uscode/text/26/172 (sha256 5cffd82a0a58851e6380264431082592227ba58fa927227ce319d704817a0ab2)"
    - "26 U.S.C. 1211, (a) — https://www.law.cornell.edu/uscode/text/26/1211 (sha256 4d506f9dac40fd07e71776bf4a53f2803fba40ba992c40244703ff8bcb3577c3)"
    - "PwC Tax Summaries, US: Taxes on corporate income (reviewed 17 Dec 2026), whole page — https://taxsummaries.pwc.com/united-states/corporate/taxes-on-corporate-income (sha256 7a237f6362be03b3b04e571ca1846f644e8daad35e4873ae0d0ecd7931ba2f57)"
    - "IRS Publication 542, Corporations, estimated tax — https://www.irs.gov/publications/p542 (sha256 09f449373469f691e2aebcc7e343f05532b11cd76877d5fb81a5dd44be313084)"
    - "PwC Tax Summaries, Canada: Taxes on corporate income (reviewed 16 Dec 2026), whole page — https://taxsummaries.pwc.com/canada/corporate/taxes-on-corporate-income (sha256 5151fcc0f9ac3e20f336a64c238a1b00b3d7abb15af1ca47b92c4ee326cea7db)"
    - "PwC Tax Summaries, Canada: Income determination (reviewed 16 Dec 2026), capital gains — https://taxsummaries.pwc.com/canada/corporate/income-determination (sha256 96637b579ffd6c6ea2b145524cdd52ef563b7bb8ace83918d55b40cb77ac2b9a)"
    - "PwC Tax Summaries, Canada: Deductions (reviewed 16 Dec 2026), losses — https://taxsummaries.pwc.com/canada/corporate/deductions (sha256 fb273d89c8e638acd3956b3a985d348a52584db68d4c12eb2bdf51db2d99f7e0)"
    - "OpenStax: 2-1-business-structures, whole page — https://openstax.org/books/principles-finance/pages/2-1-business-structures (sha256 cbae6ffb7c3d6518e10dbc19a34d7335db1b51598b16f16b5215ecc34b21f314)"
    - "IRS, Questions and Answers on the Section 163(j) limitation, Q2-Q3 — https://www.irs.gov/newsroom/questions-and-answers-about-the-limitation-on-the-deduction-for-business-interest-expense (sha256 98b0cacccb57174a24d7bd319bf7294a34cabdabe4533787408a1131fd7ba37a)"
    - "IRS Rev. Proc. 2025-32, section .30 — https://www.irs.gov/pub/irs-drop/rp-25-32.pdf (sha256 e9ada115fb43a4af5ea326ca91edd40ab0bf29b9be01d2c13d7b8fa96214635b)"
    - "Canada Revenue Agency, Corporation tax rates (modified 21 October 2026), read 23 December 2026 — https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/corporations/corporation-tax-rates.html"
    - "Canada Revenue Agency, T2 Corporation Income Tax Guide T4012, ch. 2, interest limitation rules (modified 28 May 2026), read 23 December 2026 — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-chapter-2-page-2-t2-return.html"
    - "Canada Revenue Agency, T2 Corporation Income Tax Guide T4012, ch. 3, losses and section 112 dividends (modified 28 May 2026), read 23 December 2026 — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-chapter-3-page-3-t2-return.html"
    - "OpenStax: 17-2-the-costs-of-debt-and-equity-capital, whole page — https://openstax.org/books/principles-finance/pages/17-2-the-costs-of-debt-and-equity-capital (sha256 b18c9f050b8b279eb60463417939297a5ec82cf90e747f271950169fbc8040e6)"
    - "Thompson, Financial Management (Thompson Rivers University), Module 5, 5.4 (dividends are not deductible) — https://financialmanagement.pressbooks.tru.ca/chapter/module-5-permanent-debt-and-equity-financing/ (sha256 a65d705061c3ca7479f05f5bcdb7a8e95710937bc5c9cdd00a51b9ddddf47655)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Corporate Taxation.md
---

**Corporate Taxation** is the taxation of a company's profit as a separate legal person, before any of it reaches the shareholders. The tax is

> $$\text{Tax} = \tau \times \text{Taxable income} - \text{Tax credits}$$

- $\tau$ is the corporate tax rate.
- Taxable income is revenue less the deductions the tax law allows. It differs from accounting profit, because the law sets its own rules for items such as depreciation ([[Income Tax Accounting]]).

## Rates for 2026

| | United States | Canada |
| :--- | :--- | :--- |
| Federal rate | 21% | 15%, after a 10-point abatement for provincial tax and a 13-point general reduction from 38% |
| Second level | State taxes, generally 2% to 11.5%; some states have none | Provincial and territorial taxes, 8% (Alberta) to 15% |
| Small companies | An eligible S corporation generally pays no federal income tax and its owners are taxed on its income | 9% federal on the first CAD 500,000 of active business income of a Canadian-controlled private corporation |
| Minimum tax | 15% of adjusted book income, where that averages over USD 1 billion | 15% global minimum tax for multinational groups with revenue over EUR 750 million |

An ordinary Ontario company pays $15\% + 11.5\% = 26.5\%$. Insurers are taxed under special rules ([[Insurance Income Tax]], [[Life Insurance Company Taxation]]).

## Main principles

1. **Interest is deductible and dividends paid are not.** This favours debt over equity ([[Capital Structure]]). The United States caps the deduction for net business interest at 30% of adjusted taxable income and carries the excess forward. A company with average receipts of at most USD 32 million over the last three years is generally exempt from the cap in 2026. Canada has a similar limit, generally 30% as well, with exclusions.
2. **Losses move between years.** Canada carries a business loss back three years and forward 20. A U.S. loss is generally carried forward without limit of time and can offset at most 80% of a later year's taxable income.
3. **Capital losses offset only capital gains.** Canada taxes half of a capital gain. The United States taxes a company's whole gain.
4. **Dividends between companies are relieved**, so that profit is not taxed again at each company in a chain ([[Taxation of Investments]]).
5. **Tax is paid during the year.** U.S. companies pay four instalments, in the fourth, sixth, ninth and twelfth months of the tax year.

> [!example]- What U.S. federal tax does this company owe? {Example}
> A company has revenue of $\$10.0$ million, operating costs of $\$6.0$ million, tax depreciation of $\$1.0$ million and interest of $\$0.5$ million. It carries forward a loss of $\$3.0$ million from 2024.
>
> > [!answer]-
> > - A company this small is generally exempt from the interest cap. The cap would allow 30% of income before interest and depreciation, $0.30 \times 4.0 = \$1.2$ million, so all the interest is deductible either way.
> > - Income before the loss is $10.0 - 6.0 - 1.0 - 0.5 = \$2.5$ million.
> > - The loss deduction is limited to $0.80 \times 2.5 = \$2.0$ million.
> > - Taxable income is $\$0.5$ million and the tax is $0.21 \times 0.5 = \$105{,}000$.
> > - The remaining $\$1.0$ million of loss is carried forward.

## Double taxation

A company's profit is taxed when earned and again when a shareholder receives it as a dividend. A partnership or sole proprietor is taxed once, at the owner's level.

> [!example]- How much of a dollar of profit does the shareholder keep? {Example}
> A U.S. company earns $\$100$ before tax and pays out everything left. The shareholder's rate on dividends is taken as 15%.
>
> - The company pays $\$21$ and distributes $\$79$.
> - The shareholder pays $0.15 \times 79 = \$11.85$ and keeps $\$67.15$.
> - The combined rate is 32.85%.
> - The same $\$100$ paid as interest is deductible, so only the lender is taxed on it.

> [!trap] Applying the rate to accounting profit
> Tax is due on taxable income. Accelerated depreciation, exempt income and past losses can make the tax bill far from the statutory rate times reported profit.
