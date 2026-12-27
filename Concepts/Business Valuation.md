---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d3703e1c9e268d1654bdf52b8128e04e0007a46f67312fb9771a3afabc7725ea
  sources:
    - "Damodaran, An Introduction to Valuation (Spring 2024), pp. 5-16 — https://pages.stern.nyu.edu/adamodar/pdfiles/eqnotes/ValIntroSpr24.pdf (sha256 3b65ab67106d6ea56274c12ecdb3a3b18d57191e91f3f87784029ec08032ae76)"
    - "OpenStax: 11-1-multiple-approaches-to-stock-valuation, multiples — https://openstax.org/books/principles-finance/pages/11-1-multiple-approaches-to-stock-valuation (sha256 8d9737feedabf4a05b42c34f8fbda1244e328724f470df3d8aa25cf3469be1a7)"
    - "OpenStax: 11-3-discounted-cash-flow-dcf-model, DCF model — https://openstax.org/books/principles-finance/pages/11-3-discounted-cash-flow-dcf-model (sha256 57e3bf82d41b4adaaedfb7f858a4405155933afb01005ab1571a6ce3d10c4157)"
    - "Damodaran, Valuation Approaches and Metrics: A Survey, pp. 50-51 — https://people.stern.nyu.edu/adamodar/pdfiles/papers/valuesurvey.pdf (sha256 9bb7f22c1a7a6b10e37421e126ff0c07b062425fe0b1f23d409516c3386897eb)"
    - "Damodaran, Growth and Terminal Value slides, slides 37-40 — https://pages.stern.nyu.edu/~adamodar/pdfiles/ovhds/dam2ed/growthandtermvalue.pdf (sha256 8922f7644962b9a69dd7c8aa8d2fb3786a2219ea2a82a070c19912d6d7b16429)"
    - "Damodaran, Investment Valuation, 2nd ed., ch. 18, EV/EBITDA — https://pages.stern.nyu.edu/~adamodar/pdfiles/valn2ed/ch18.pdf (sha256 a864e654892586e6d0ab936c5c0777cfd7fe1a23c4b8e9bd81dffc89e1652e28)"
    - "Damodaran, The Promise and Peril of Real Options, pp. 21-22, 27 — https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/realopt.pdf (sha256 44041e99736124f299ebe605c677ace2c56435e31653d38184293c0c21019113)"
    - "OpenStax, Managerial Accounting 11.1, whole page — https://openstax.org/books/principles-managerial-accounting/pages/11-1-describe-capital-investment-decisions-and-how-they-are-applied (sha256 1d47f282174671e7c4e41b2b8a08e115059c9a46b8b6fa9f8803658faffd415b)"
    - "Thompson, Financial Management (Thompson Rivers University), Module 6, 6.2 (net present value rule) — https://financialmanagement.pressbooks.tru.ca/chapter/module-6-capital-budgeting/ (sha256 b182f7d604670428170a47d9a54650da7e11cbc5554480c4db78b4907fad597b)"
    - "Thompson, Financial Management (Thompson Rivers University), Module 7, 7.3 (sensitivity of the terminal value), 7.6 — https://financialmanagement.pressbooks.tru.ca/chapter/module-7-business-valuation/ (sha256 dca99574ece2c0774e4598287c19d111bbbeaaacce6dcbfcea9c1176bd63c723)"
    - "Thompson, Financial Management (Thompson Rivers University), Module 8, introduction (synergies) — https://financialmanagement.pressbooks.tru.ca/chapter/module-8-merging-and-acquisitions-and-corporate-restructuring/ (sha256 d518478bf4ddc281456acf61b40a0abfab16ffc8f93ce9ea5b7d6b788a793cf2)"
    - "American Academy of Actuaries, Practice Note on Embedded Value Reporting (exposure draft, March 2008), Q25-Q26 — https://www.actuary.org/sites/default/files/pdf/practnotes/fin_march08.pdf (sha256 c6e3c99cd078a9bee818ec31e509a7a0dc42c4d3646320eb3043210f76153fe7)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Business Valuation.md
---

A **Business Valuation** is an estimate of what a business, a line of business or a project is worth, made to support a decision such as an acquisition, a divestiture or the allocation of capital. The intrinsic value from discounted cash flows is

> $$V_0 = \sum_{t=1}^{n}\frac{CF_t}{(1+r)^t} + \frac{TV_n}{(1+r)^n}$$

- $V_0$ is the value today.
- $CF_t$ is the cash flow the business is expected to produce in year $t$.
- $r$ is the discount rate, which reflects the risk of the cash flows ([[Cost of Capital|cost of capital]]).
- $TV_n$ is the terminal value, the value at time $n$ of all cash flows after the forecast period.

When the cash flows grow at a constant rate $g < r$ after year $n$, the terminal value is

> $$TV_n = \frac{CF_n(1+g)}{r-g}$$

> [!example]- What is this brokerage worth, and how much of the value is terminal value? {Example}
> An insurer is offered a brokerage. The free cash flows expected in the next three years are $\$10$, $\$11$ and $\$12$ million, growing by 3% a year after that. The discount rate is 9%.
>
> > [!answer]-
> > - The present value of the three forecast cash flows is $10/1.09 + 11/1.09^2 + 12/1.09^3 = \$27.7$ million.
> > - The terminal value at year 3 is $12(1.03)/(0.09-0.03) = \$206.0$ million.
> > - Its present value is $206.0/1.09^3 = \$159.1$ million.
> > - The brokerage is worth $27.7 + 159.1 = \$186.8$ million, of which 85% is terminal value.
> > - At a discount rate of 9.5% the value falls to $\$172.3$ million, and at 8.5% it rises to $\$203.9$ million.

## Methods compared

| Method | Value comes from | Works best when | Main weakness |
| :--- | :--- | :--- | :--- |
| Discounted cash flow | Expected cash flows and their risk | Cash flows can be forecast | Needs many inputs, which are uncertain and can be manipulated |
| Relative valuation | Prices of similar businesses, scaled by a multiple | Many comparable businesses are priced in a market | Carries over any mispricing of the whole market |
| Asset-based | The assets, valued one at a time | The assets are separable and could be sold | Can miss the value of future growth |
| Real option | A right to act later, such as to expand or abandon | The payoff depends on an uncertain event | The underlying business is not traded, and its volatility is hard to estimate |

[[Embedded Value|Embedded value]] applies the cash flow approach to a life insurer. It values the business in force and leaves out sales not yet made, which a buyer has to value separately.

## Relative valuation

A multiple divides price by a common measure:

- **Price to earnings** and **price to book** value the equity. Price to book is often used for insurers and banks, and suits firms with large intangible assets poorly.
- **Enterprise value to EBITDA** or to revenue values the whole firm, debt included, so it is useful when the firms compared are financed differently.

The multiple can come from similar listed companies or from the prices paid in past acquisitions.

> [!example]- What value does the brokerage get from comparable sales? {Example}
> Similar brokerages have sold for 11 times EBITDA. This one earns EBITDA of $\$16$ million.
>
> - The implied value is $11 \times 16 = \$176$ million.
> - This is below the $\$186.8$ million from discounted cash flows, so the forecast growth and the discount rate are worth checking before bidding.

## Financial and non-financial factors

A valuation for capital budgeting accepts a project when its [[Net Present Value|net present value]] is positive. Projects that pass are then ranked, and both financial and non-financial factors are weighed before the final choice ([[Capital Budgeting]]).

In an acquisition, the buyer also values the [[Mergers and Acquisitions|synergies]] it expects, such as lower costs from economies of scale.

> [!trap] Treating the value as precise
> The value rests on assumptions about growth and risk that can carry the bias of the person who chose them. Sensitivity analysis on $r$ and $g$ shows the effect of an error. In the first example, half a point on the discount rate moves the value by 8% to 9%.
