---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:84e7023223f5bc137661e098f2b2f7c15dea854d0875f2064aa3ae12f12c017f
  sources:
    - "CIA Standards of Practice (effective April 1, 2026), ss. 3240, 3260.08, 3260.20, 3320, 3330, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
    - "CIA Educational Note, Assumptions for Hypothetical Wind-Up and Solvency Valuations with Effective Dates on or After June 30, 2026, pp. 5-8, sha256:a8dc20c371010427b2dad0cbd1a36b79b7008c8f2f5e55e3463c0cd4289efdce — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=840374&fid=840377"
    - "Income Tax Regulations (C.R.C., c. 945), s. 8516(2), consolidation current to November 12, 2026, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Hypothetical Wind-Up Valuation.md
---

A **Hypothetical Wind-Up Valuation** measures a [[Pension Plan|pension plan's]] funded status as if it were wound up on the valuation date, although it is continuing. It shows what share of the benefits the fund could settle that day. The [[Canadian Institute of Actuaries (CIA)|CIA's]] Standards of Practice (April 2026) require it in the funding report of most registered [[Defined Benefit Plan|defined benefit]] plans.

The funded status is

> $$FS = A^{\text{MV}} - E - L^{\text{WU}}$$

- $A^{\text{MV}}$ is the market value of the assets.
- $E$ is the expected cost of winding up the plan.
- $L^{\text{WU}}$ is the value of every benefit payable on wind-up.

## The wind-up scenario

A real [[Plan Termination|wind-up]] has facts. A hypothetical one needs a scenario, which the actuary describes in the report. The standards set these rules:

- No contributions are made after the wind-up date, and the plan pays all the expenses. The actuary states the expense assumption.
- Members' entitlements are worked out on the assumption that the plan has neither a surplus nor a deficit.
- Contingent benefits are included if they would be payable under the scenario. Plant closure benefits are an example.
- Rights given by law on wind-up are included, such as [[Plan Member Rights#Grow-in|grow-in]] in Ontario.
- The wind-up, calculation and settlement dates can be the same.

No future service or pay increase counts. The full accrued benefit counts, including the indexing that a [[Solvency Valuation|solvency valuation]] may leave out.

> [!example]- What are the wind-up and solvency ratios of this indexed plan? {Example}
> A plan's assets are $\$42.5$ million at market value and its wind-up expenses $\$0.5$ million. Members assumed to take lump sums have benefits worth $\$24$ million with indexing and $\$20$ million without. Benefits assumed to be settled by annuities are worth $\$36$ million with indexing and $\$28$ million without. The law lets the plan leave indexing out of its solvency liabilities.
>
> > [!answer]-
> > - Net assets are $42.5 - 0.5 = \$42.0$ million on both bases.
> > - The wind-up liability is $24 + 36 = \$60$ million, so the funded status is $42 - 60 = -\$18$ million.
> > - The wind-up ratio is $42/60 = 70.0\%$.
> > - The solvency liability is $20 + 28 = \$48$ million, and the solvency ratio $42/48 = 87.5\%$.
> > - A sponsor reading only the solvency ratio would miss that 30% of the members' benefits is not covered.

## Assumptions

Each member's benefit is valued at the price of settling it.

| Settlement | Basis |
|---|---|
| Lump sum | The CIA's [[Commuted Value\|commuted value]] standard at the valuation date |
| Annuity purchase | An estimate of the price insurers would charge |
| Neither practical, such as a very large or indexed plan | An annuity price that ignores market capacity, or a portfolio of investments that matches the payments with enough security |

The CIA's guidance on annuity prices gives a spread over a long Government of Canada bond yield for blocks of low, medium and high duration. The spread for a plan is interpolated on its duration.

> [!example]- What annuity purchase rate applies to this group of pensioners? {Example}
> The guidance gives spreads of 1.50% for a duration of 8.5 and 1.60% for a duration of 11.0 (illustrative figures). The pensioners' liability has a duration of 9.5, and the bond yield is 3.40%.
>
> - The duration is $(9.5 - 8.5)/(11.0 - 8.5) = 0.4$ of the way from the first block to the second.
> - The spread is $1.50\% + 0.4(0.10\%) = 1.54\%$.
> - The rate is $3.40\% + 1.54\% = 4.94\%$.

The guidance measures the group's duration at the rate for the medium block, so the calculation does not have to be repeated.

The other assumptions differ from a [[Going-Concern Valuation|going-concern valuation]] because the plan ends:

- **Pay increases, termination and disability** are not needed.
- **Retirement age** follows from the settlement. A commuted value uses the ages its standard prescribes. For an annuity, the actuary assumes when members would start their pensions.
- **Mortality** for annuities is the table the CIA's guidance uses, adjusted if the group's health would change an insurer's price. The commuted value standard sets its own table.
- **Expenses** cover the wind-up itself, such as actuarial, legal and administration fees, rather than yearly running costs.
- **Margins** are not added.

## What it is used for

The Income Tax Act lets an employer contribute up to the deficiency that would exist if the plan were terminated at once, unless it is a designated plan. The wind-up deficiency can therefore set the [[Funding Rule|largest permitted contribution]].

It also informs members and sponsors about security, and shows the effect of benefits that solvency funding ignores. By itself it usually does not require a contribution, because minimum funding rests on the going-concern and solvency results.

For this valuation or the solvency one, the report also gives the [[Solvency Valuation#Incremental cost|incremental cost]] and the effect on the liability of a discount rate 1% lower.

The standards do not require the valuation in every case. Exceptions include a designated plan whose members are all connected with the employer.

> [!trap] Using smoothed assets
> A hypothetical wind-up valuation takes assets at market value. Averaging is available only in a solvency valuation, where the law permits it.
