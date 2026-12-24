---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:76a798ffe43148a8d2f6d572211c1c3268266f9da719b0cfc6c222dd0264a54c
  sources:
    - "26 U.S.C. 103, (a)-(b) — https://www.law.cornell.edu/uscode/text/26/103 (sha256 1acc980d09620121e0dde1a56350fa9e6634946d3c53ba5ca1d0d6f4db7237de)"
    - "26 U.S.C. 243, (a),(c) — https://www.law.cornell.edu/uscode/text/26/243 (sha256 8f5fc13a4dae1dd6b1eeec8439a621b2fdb7d28ab1f7b01f45d54f46c2cb5b1b)"
    - "26 U.S.C. 11, (b) — https://www.law.cornell.edu/uscode/text/26/11 (sha256 ea8be7a83f51e8ebdd52a838f26076e5c65647638c2247c1f9154e31d51bc96c)"
    - "26 U.S.C. 1211, (a) — https://www.law.cornell.edu/uscode/text/26/1211 (sha256 4d506f9dac40fd07e71776bf4a53f2803fba40ba992c40244703ff8bcb3577c3)"
    - "26 U.S.C. 1212, (a) — https://www.law.cornell.edu/uscode/text/26/1212 (sha256 481382529b1b685f50923a3c284c588ada664ec82cb0f3e62ffc2bc860d1caec)"
    - "26 U.S.C. 501, (a)-(c) — https://www.law.cornell.edu/uscode/text/26/501 (sha256 60eec45ac4a1c9e706d0544940baf0e47e230d521ef4c23e4cd664b317aa8a64)"
    - "26 U.S.C. 852, (a)-(b) — https://www.law.cornell.edu/uscode/text/26/852 (sha256 0cff3ade90206ff7fb1bece5c4a7ade74ab5f04dc6aeb419603a6918e4cfba2a)"
    - "IRS Publication 542, Corporations, dividends-received deduction — https://www.irs.gov/publications/p542 (sha256 09f449373469f691e2aebcc7e343f05532b11cd76877d5fb81a5dd44be313084)"
    - "PwC Tax Summaries, US: Income determination (reviewed 17 Dec 2026), capital gains, dividends — https://taxsummaries.pwc.com/united-states/corporate/income-determination (sha256 43731b12902d326edd66bb4fa252bef6020e3859bfe234c3eba8204d8a4d51f1)"
    - "PwC Tax Summaries, Canada: Income determination (reviewed 16 Dec 2026), capital gains, dividend and interest income — https://taxsummaries.pwc.com/canada/corporate/income-determination (sha256 96637b579ffd6c6ea2b145524cdd52ef563b7bb8ace83918d55b40cb77ac2b9a)"
    - "26 U.S.C. 832, (b)(5)(B) — https://www.law.cornell.edu/uscode/text/26/832 (sha256 0d5d77ef973a25b9bffe986e22bf805369d4b712392edd826c2ce0d819bb7bdd)"
    - "26 U.S.C. 801, (a) — https://www.law.cornell.edu/uscode/text/26/801 (sha256 7e3cecd85052d15dc4add73a4745198810eb3340d20272bb56a625eb5fbd82a3)"
    - "26 U.S.C. 4940, (a) — https://www.law.cornell.edu/uscode/text/26/4940 (sha256 bdb1fb11190274187a5cf6c6e2b69ab82b1e24581e8a5962dbca112086bfbdf8)"
    - "26 U.S.C. 4968, (a)-(b) — https://www.law.cornell.edu/uscode/text/26/4968 (sha256 bedc8d98d9ed64b49413754cc9367179d03d5d617ac883a49abb246ae5bd8717)"
    - "Canada Revenue Agency, T2 Corporation Income Tax Guide T4012, ch. 3, losses and section 112 dividends (modified 28 May 2026), read 23 December 2026 — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-chapter-3-page-3-t2-return.html"
    - "Canada Revenue Agency, T2 Corporation Income Tax Guide T4012, ch. 7, line 604 (modified 28 May 2026), read 23 December 2026 — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-chapter-7-page-8-t2-return.html"
    - "Canada Revenue Agency, T2142 Part XII.3 Tax Return, read 23 December 2026 — https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2142.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Taxation of Investments.md
---

**Taxation of Investments** is the taxation of the interest, dividends and capital gains an investor receives. For an institution it depends on the country, on the type of income and on whether the institution is itself taxable. Investments are compared on the after-tax yield, which is

> $$y_{\text{after tax}} = y\,(1 - f\,\tau)$$

- $y$ is the yield before tax.
- $f$ is the fraction of the income that is taxed.
- $\tau$ is the investor's tax rate.

## Taxable corporations

These are the general rules for 2026. Banks and insurers have special rules.

| Income | United States | Canada |
| :--- | :--- | :--- |
| Interest | Taxed in full, except on most state and local government (municipal) bonds, which are exempt from federal tax | Taxed in full |
| Dividends from domestic companies | 50% deducted, 65% if at least 20% of the payer is owned, 100% within an affiliated group; an income limit can apply | Generally deducted in full; denied to financial institutions on portfolio shares, though an insurer can still qualify under conditions |
| Capital gains | Taxed in full at 21% | Half the gain is taxed |
| Capital losses | Set against capital gains only; carried back three years and forward five | Half the loss, set against taxable gains only; carried back three years and forward without limit |

The deduction for dividends keeps the same profit from being taxed again at each company in a chain ([[Corporate Taxation]]). A Canadian private company also pays a refundable tax of $38\tfrac{1}{3}\%$ on portfolio dividends, returned when it pays dividends itself.

> [!example]- Which investment gives a U.S. corporation the highest after-tax yield? {Example}
> The corporation pays 21% federal tax. It can buy a corporate bond yielding 5.0%, a municipal bond yielding 4.2%, or preferred shares of a company it owns under 20% of, yielding 4.8%.
>
> - The corporate bond gives $5.0(1 - 0.21) = 3.95\%$.
> - The municipal bond gives 4.20%, with no federal tax.
> - Half of the dividend is taxed, so the shares give $4.8(1 - 0.5 \times 0.21) = 4.30\%$.
> - The preferred shares yield most after tax, before allowing for their greater risk.

> [!example]- How much tax does a Canadian company pay on the same gain and interest? {Example}
> A company with a combined rate of 26.5% earns $\$100{,}000$ of interest and a $\$100{,}000$ capital gain.
>
> - Interest is taxed in full, for $\$26{,}500$.
> - Half of the gain is taxed, for $0.265 \times 50{,}000 = \$13{,}250$.
> - A gain is also taxed only when the asset is sold, which delays the tax.

## Types of institution

| Institution | Tax on investment income |
| :--- | :--- |
| Pension fund | A qualified U.S. trust is exempt, except on unrelated business income ([[Tax Treatment of Retirement Plans]]) |
| Mutual fund | A U.S. fund that distributes at least 90% of its taxable income deducts what it distributes, so the tax falls on its investors |
| Property and casualty insurer | Taxed, with part of its exempt interest and dividend deduction taken back ([[Insurance Income Tax#Proration\|proration]]) |
| Life insurer | Taxed; Canada adds a separate tax on some investment income ([[Investment Income Tax]]) |
| Charity or endowment | A U.S. organization with exempt status pays no income tax except on unrelated business income. A private foundation pays an excise tax of 1.39% of its net investment income, and some large university endowments pay 1.4% to 8% |

## Effect on investment choice

An exempt fund gains nothing from a tax-exempt bond and gives up yield by holding one. A taxable investor may accept the lower yield. The two are equal at the tax rate

> $$\tau^* = 1 - \frac{y_{\text{exempt}}}{y_{\text{taxable}}}$$

> [!example]- At what tax rate does the municipal bond beat the corporate bond? {Example}
> - With yields of 4.2% and 5.0%, the break-even rate is $1 - 4.2/5.0 = 16\%$.
> - A corporation taxed at 21% prefers the municipal bond.
> - A pension fund taxed at 0% prefers the corporate bond, at equal risk.

> [!trap] Comparing yields before tax
> The highest quoted yield need not be the highest after tax. The ranking can also differ between two investors who hold the same assets.
