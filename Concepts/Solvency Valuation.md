---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9129aad47e59ad856535fab1372cb053fd76075db8c23807b52b10ab565c752a
  sources:
    - "Ontario Regulation 909 (General) under the Pension Benefits Act, ss. 1, 1.2, 1.3, 5, 19, 7.0.2, consolidation from July 1, 2026, sha256:7a6dd4efa9d80dc62434382b2f2f5114fff72fc9d8564e9db1ea949be4ff2652 — https://www.ontario.ca/laws/regulation/900909"
    - "Pension Benefits Standards Regulations, 1985 (SOR/87-19), ss. 2, 9, consolidation current to March 31, 2026, sha256:8870c0b56d35d163a83c6a0257e15c477d5c5d17a1e0aa4928e17254730f73fb — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/SOR-87-19.xml"
    - "CIA Standards of Practice (effective April 1, 2026), ss. 3240, 3250, 3260.25, 3500, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
    - "CAPSA Guidance, Solvency or Hypothetical Wind-Up Liabilities Based on Actual Life Insurance Company Annuity Quotation (May 2019), pp. 2, 5, sha256:8747252d2f79db1d40f159498aed9b9ffb3b0904fda488c292700c1a84ee908e — https://www.capsa-acor.org/Documents/View/673"
    - "CIA Educational Note, Assumptions for Hypothetical Wind-Up and Solvency Valuations with Effective Dates on or After June 30, 2026, pp. 5-8, sha256:a8dc20c371010427b2dad0cbd1a36b79b7008c8f2f5e55e3463c0cd4289efdce — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=840374&fid=840377"
    - "CIA Educational Note, Calculation of Incremental Cost on a Hypothetical Wind-Up or Solvency Basis (April 2023), p. 5, sha256:c10facb7aef29bb54752b9e49a2db8b8007184dffdfcc819b446de68833c4476 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36273&fid=17113"
    - "Ontario Pension Benefits Act, R.S.O. 1990, c. P.8, s. 74, consolidation from November 30, 2026, sha256:5bb4264054d549d73f8050b322468ddd9ec756541ba4dcdad79bf0da08e2e282 — https://www.ontario.ca/laws/statute/90p08"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Solvency Valuation.md
---

A **Solvency Valuation** is a valuation of a [[Defined Benefit Plan|defined benefit]] [[Pension Plan|pension plan]] as if it were [[Plan Termination|wound up]] on the valuation date, on the terms that Canadian pension law sets for testing and funding the plan. It is usually a form of [[Hypothetical Wind-Up Valuation|hypothetical wind-up valuation]], which it must follow except where the law requires or permits something different.

The result decides whether the sponsor must make solvency special payments, when the next valuation is due, and how much of a leaving member's [[Commuted Value|commuted value]] the plan can pay at once.

| | [[Going-Concern Valuation\|Going concern]] | Hypothetical wind-up | Solvency |
|---|---|---|---|
| The plan | Continues | Ends on the valuation date | Ends on the valuation date |
| Benefits | Accrued benefits, with expected pay increases and retirements | Everything payable on wind-up | Those payable on wind-up, less any the law lets the plan leave out |
| Discount rate | Expected long-term return, less margins | Annuity purchase and commuted value rates | The same, or an averaged rate where the law permits |
| Assets | Market or smoothed value | Market value, less wind-up expenses | The same, or an averaged value where the law permits |

## Solvency ratio and deficiency

Leaving aside credit balances and letters of credit, the solvency ratio is

> $$SR = \frac{A^{\text{solv}}}{L^{\text{solv}}}$$

- $A^{\text{solv}}$ is solvency assets, taken net of the provision for wind-up expenses.
- $L^{\text{solv}}$ is solvency liabilities.

The solvency deficiency is the shortfall $L^{\text{solv}} - A^{\text{solv}}$. The law then decides how much of it is funded.

**Ontario** (Regulation 909 at July 1, 2026) lets a plan leave these benefits out of the solvency liabilities:

- indexing after retirement
- plant closure and permanent layoff benefits, if the employer has elected this
- special allowances and consent benefits that are not funded
- prospective benefit increases
- the value of a potential early retirement window
- benefits covered by a qualifying annuity contract

Only a shortfall below 85% is funded. This reduced solvency deficiency is

> $$RSD = 0.85\,L^{\text{solv}} - A^{\text{solv}}$$

It is paid off in equal monthly amounts over five years, and the payments can start up to 12 months after the valuation date. The full formula also allows for averaged assets and liabilities, the present value of special payments already scheduled, letters of credit and any credit balance.

**Federal plans** (regulations at March 31, 2026) use the average of the solvency ratios at the last three valuation dates, with adjustments. The deficiency is measured to 100%. Each year's payment is one fifth of the deficiency, less that year's going-concern special payments.

> [!example]- What does this plan pay each year under the Ontario and the federal rules? {Example}
> At the valuation date the assets are $\$37.6$ million at market value and wind-up expenses are $\$0.6$ million. The liability for all benefits payable on wind-up is $\$52$ million, of which $\$6$ million is for future indexing. There are no scheduled payments, no credit balance and no averaging in Ontario. For the federal case, take the average solvency ratio to equal the current one, with the same solvency liabilities. Ontario payments are made at the end of each month at 4% a year.
>
> > [!answer]-
> > - Solvency assets are $37.6 - 0.6 = \$37.0$ million and solvency liabilities $52 - 6 = \$46.0$ million.
> > - The solvency ratio is $37.0/46.0 = 80.4\%$ and the solvency deficiency $\$9.0$ million.
> > - In Ontario, $RSD = 0.85(46.0) - 37.0 = \$2.1$ million.
> > - Over 60 months the annuity factor is $54.394$, so Ontario's payment is $2{,}100{,}000/54.394 = \$38{,}607$ a month, or about $\$463{,}000$ a year.
> > - The federal payment is $9.0/5 = \$1.8$ million a year.

A federal plan may leave indexing out only if its own law permits, so in practice the two liabilities can differ as well.

## Transfer ratio

Ontario's transfer ratio uses the liability with the excluded benefits put back, other than those under qualifying annuity contracts. For the plan above it is $37.0/52.0 = 71.2\%$. The transfer ratio, rather than the solvency ratio, limits what [[Plan Member Rights|leaving members]] can take at once and controls the use of surplus.

## Valuing each member

Each member's benefit is the one the member would be entitled to on the valuation date:

1. Use pay and service to the valuation date, with no future increases.
2. Add any right the law gives on wind-up. In Ontario, a member with at least 55 points of age plus service [[Plan Member Rights#Grow-in|grows in]] to the plan's early retirement benefits.
3. Decide how the benefit is settled. Members are assumed to choose a lump sum or an annuity, and pensioners are usually settled by annuities.
4. Value lump sums at the CIA's commuted value rates and annuities at estimated purchase prices.

Annuity prices come from the CIA's guidance, or from an actual quotation. CAPSA's May 2019 guidance expects an actuary who has a quotation to consider it whether it is higher or lower than the guidance. A quotation dated within six months before or after the valuation date can be used, unless circumstances have changed significantly. The adjusted liability is

> $$L = \frac{L_V}{L_Q} \times \text{Premium}$$

- $L_V$ is the liability on the CIA's guidance at the valuation date.
- $L_Q$ is the liability on that guidance at the quotation date.
- $\text{Premium}$ is the price quoted.

With $L_V = \$10.4$ million, $L_Q = \$10.1$ million and a quoted premium of $\$10.6$ million, the liability is $\$10.91$ million.

## Incremental cost

The solvency incremental cost is the present value of the expected change in the solvency liability between valuation dates, plus the benefits expected to be paid in between. It is

> $$IC = v^n L_n + \sum_k v^{t_k} B_k - L_0$$

- $L_0$ is the solvency liability at the valuation date.
- $L_n$ is the liability expected at the next valuation date, $n$ years later, with the service, pay and points members will have by then.
- $B_k$ is a benefit payment expected at time $t_k$.
- $v$ is the discount factor at the solvency rates.

> [!example]- What is this plan's one-year solvency incremental cost? {Example}
> The solvency liability is $\$20.0$ million. In a year's time it is expected to be $\$20.7$ million, after benefit payments of $\$1.1$ million made on average at mid-year. The blended solvency rate is 4%.
>
> - The liability at year-end is worth $20.7/1.04 = \$19.904$ million now.
> - The payments are worth $1.1/1.04^{0.5} = \$1.079$ million.
> - The incremental cost is $19.904 + 1.079 - 20.0 = \$0.982$ million.

A member who reaches 55 points during the year can add far more than one year's accrual, because grow-in raises the value of all past service.

> [!trap] Measuring Ontario's payments from 100%
> The solvency ratio compares assets with the whole solvency liability. Ontario's special payments fund only the gap to 85%.
