---
aliases:
  - Liquidity Ratio
  - Liquidity Coverage Ratio
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-c
  content_hash: sha256:cc4ccd755fec559af92906436db89daeb9bcc12f822d66d2750ffe0d3b8c701a
  sources:
    - "IAIS, Liquidity Metrics as an Ancillary Indicator (2022), section on surrender values and Table 4, pp.31-33, sha256:470e7b105d0614868adcdbd029807383f5b045479348b821b029d9ced3761b84 — https://www.iais.org/uploads/2022/11/Level-2-document-Liquidity-Metrics-as-an-ancillary-indicator.pdf"
    - "IAIS, Application Paper on Liquidity Risk Management (June 2020), sections 3.2 to 3.4, 4, 6 and 7, sha256:63cd8feb0380cad056562e70503ec1b1206d39c258ee7ca761b0044e82b487b9 — https://iais.org/uploads/2022/01/200629-Application-Paper-on-Liquidity-Risk-Management.pdf"
    - "Educational Note: Liquidity Risk Measurement, sections 4.2 to 4.6, sha256:0fbd9edefd05ab607638394181d0b40d890fb93966b8cba56e6d01678bc852f5 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=34599&fid=13386"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Liquidity Metric.md
---
A **liquidity metric** is a number that compares the cash an institution could raise with the cash it might have to pay over a stated period, in normal conditions or under stress. The most common form is a ratio,

> $$\text{Liquidity ratio} = \frac{\text{Liquidity sources}}{\text{Liquidity needs}}$$

- Liquidity sources are the assets that could be turned into cash in the period, each reduced by a haircut for the loss on a quick sale.
- Liquidity needs are the payments that could be demanded in the period, each multiplied by the proportion expected to be demanded.

A ratio below 1 means that the stress would use up the available cash. The haircut side is worked through in [[Liquidity Risk]]. For a life insurer the needs side is the harder one, because it depends on how many policyholders ask for their money.

> [!example]- Does this life insurer pass its one-month stress? {Example}
> In a stress, 50% of cashable accounts and 25% of annuities with a surrender charge are expected to be withdrawn. Payout annuities can't be surrendered. The figures are in $\$$ millions.
>
> | Liability | Cash value | Withdrawn |
> | --- | ---: | ---: |
> | Cashable accounts | 200 | 50% |
> | Annuities with a surrender charge | 400 | 25% |
> | Payout annuities | 300 | 0% |
>
> Benefits and expenses in excess of premiums are 60. The insurer holds cash of 80, government bonds of 300 with a haircut of 5%, and corporate bonds of 200 with a haircut of 40%.
>
> > [!answer]-
> > - Needs are $0.50(200) + 0.25(400) + 0 + 60 = 260$.
> > - Sources are $80 + 0.95(300) + 0.60(200) = 485$.
> > - The ratio is $485/260 = 1.87$, and the surplus is $\$225$ million.

## Tools compared

| Tool | Question it answers | Limitation |
| --- | --- | --- |
| Liquidity ratio | Do sources cover needs over one period? | One figure hides when the cash is needed |
| Cash flow gap | In which weeks or months does cash run short? | Needs a projection of every cash flow |
| Survival horizon | How long could the insurer last in the stress with no new funds? | Depends wholly on the stress chosen |
| Concentration measure | How much could the largest few contract holders withdraw? | Does not say how likely it is |
| Encumbered share | How much of the portfolio is already pledged? | Covers sources only |
| Market indicators, such as the bid-ask spread | How costly is it to sell now? | Can change within hours |

## Factors for surrenders

The [International Association of Insurance Supervisors](https://www.iais.org/uploads/2022/11/Level-2-document-Liquidity-Metrics-as-an-ancillary-indicator.pdf) (IAIS) monitors large insurers with an **insurance liquidity ratio**, for horizons of one year and three months. Its 2022 factors for surrender values depend on how soon the money can be had and what it costs the policyholder. For retail policyholders over one year they are

| Economic penalty | Under 1 week | 1 week to 3 months | Over 3 months |
| --- | ---: | ---: | ---: |
| None | 50% | 25% | 1.25% |
| Under 20% | 25% | 12.5% | 0% |
| Over 20% | 1.25% | 0% | 0% |

For institutional policyholders the factors that are not zero are twice as large. Such clients hold large balances and watch the insurer's condition closely.

## Horizons and scenarios

The IAIS's [2020 paper on liquidity risk management](https://iais.org/uploads/2022/01/200629-Application-Paper-on-Liquidity-Risk-Management.pdf) suggests testing horizons such as one month and three months, and up to one year. A short horizon allows only the best assets to be counted, because there is no time to sell the rest. A ratio in normal conditions, one for a stress of the whole market and one for a loss of confidence in the insurer answer different questions. The Canadian Institute of Actuaries' 1996 [note on measuring liquidity risk](https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=34599&fid=13386), since archived, set out separate ratios for stress and for panic for this reason.

> [!trap] Counting an asset on both sides
> The coupons and maturities of a bond belong in the projected cash flows only if the bond is kept. If its sale value is counted as a source, its later payments can't also be used to reduce the needs.
