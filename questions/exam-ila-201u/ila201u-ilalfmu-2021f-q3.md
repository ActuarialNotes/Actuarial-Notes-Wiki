---
id: "ila201u-ilalfmu-2021f-q3"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Regulatory Capital"
learning_objective: "Capital Management"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Regulatory+Capital
  - Concepts/Capital+Management
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:7eff1ff926b1169c3b5e887588c7b8213e915d52be06efe065a40e0c047e200b
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 122-124, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 183-187, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2021f-q3.md
---

XBM Insurance Company sells guaranteed investment contracts (GICs).

You are given:

- XBM's GICs are fixed rate contracts with no withdrawal benefits before maturity
- Their corporate bond portfolio includes 1,000 different bonds that were issued by 500 different issuers.

RBC size factors:

| Issuers | Size Factors |
|---|---|
| First 50 | 2.5 |
| Next 50 | 1.3 |
| Next 300 | 1.0 |
| Over 400 | 0.9 |

## Part a (1 point)

Calculate the risk-based capital (RBC) weighted size factor for XBM's bond portfolio. Show all work.

### Explanation

For 500 different issuers the weighted size factor is:

1.16 = 580 / 500 = (50 \* 2.5 + 50 \* 1.3 + 300 \* 1.0 + 100 \* 0.9) / 500

### Examiner Report

This question tested the candidates' knowledge of capital. Parts (a) and (b) focused on aspects of NAIC RBC capital, part (c) on evaluating a single scenario, and part (d) on creating a risk-capital balance sheet.

Candidates generally did well on this part of the question. Common errors include counting issues as issuers (issues are not independent from an asset default perspective, issuers are); and calculating the number of weighted issuers but not calculating a weighted size factor or including a doubled charge for the first ten bonds.

## Part b (2 points)

Describe how XBM should evaluate each of the RBC C-3 risks for its GICs.

### Explanation

C-3 is for Interest Rate Risk, Health Credit Risk and Market Risk. For GICs:

- Health credit risk is not relevant because this is not a health product
- Market risk is not relevant because this is not a variable product
- Interest rate risk is relevant as it is risk due to changes in interest rates

Interest rate risk occurs when insurer must 1) reinvest cash flows when the levels of interest rates have fallen below the level guaranteed to policyholders or 2) sell assets at a loss when the level of interest rates have risen above the rates at the time when the assets were purchased.

Given these GICs have no withdrawal prior to maturity, they are Low-Risk. RBC factor is 0.77% if unqualified actuarial opinion based on asset adequacy testing, otherwise 1.15%.

Insurer may have to perform C-3 Phase 1 cash flow testing.

### Examiner Report

Common errors or omissions include not discussing the applicability of health risk or market risk; discussing interest rate risk and not defining it; defining low, medium, and high categories without referencing the GICs; mentioning GICs are low risk but not describing the factor; and not discussing the liquidity risk resulting from selling the asset at a loss and the additional risk due to lower investment return than the guaranteed rates.

Some candidates either did not discuss C-3 Phase 1 testing or went into detail about how C-3 Phase 1 testing, including exclusion testing, is performed. For C-3 it is a factor applied and some form of C-3 testing for business including GICs. Completed testing will nearly always reduce required capital below full factor amount and, thus, a company will include as much business as possible in C-3 testing.

## Part c (2 points)

For a particular scenario for C-3 Cash Flow Testing, you are given annual projected surplus results and the projected one-year Treasury rates for that scenario. Assume a 21% tax rate.

| t | Surplus(t) | Treasury(t) |
|---|---|---|
| 1 | -30 | 2.0% |
| 2 | -50 | 3.0% |
| 3 | -30 | 4.0% |
| 4 | 0 | 4.0% |
| 5 | 30 | 4.0% |
| 6 | 60 | 4.0% |
| 7 | 90 | 4.0% |
| 8 | 120 | 4.0% |
| 9 | 140 | 4.0% |
| 10 | 130 | 4.0% |
| 11 | 120 | 4.0% |
| 12 | 110 | 4.0% |
| 13 | 100 | 4.0% |
| 14 | 80 | 4.0% |
| 15 | 60 | 4.0% |
| 16 | 30 | 4.0% |
| 17 | 0 | 4.0% |
| 18 | -20 | 3.0% |
| 19 | -50 | 2.0% |
| 20 | -80 | 1.0% |

Calculate the scenario-specific C-3 measure. Show all work.

### Explanation

Step 1: Adjust rates, multiply by 1.05 and (1 - 0.21) to make it after-tax

Step 2: Discount rates, 1 / (1+Step 1 adjusted rate) & discount to time 0

Step 3: PV Surplus: Multiply Surplus by Step 2 discount rate

Step 4: Find minimum PV Surplus

| t | Surplus | Rate | 1: Adjust Rates | 2: Discount Rates | 3: PV Surplus | 4: Min PV Surplus |
|---|---|---|---|---|---|---|
| 1 | -30 | 2% | .016590 | .98368 | -29.51 | |
| 2 | -50 | 3% | .024885 | .95980 | -47.99 | &lt;Minimum |
| 3 | -30 | 4% | .033180 | .92897 | -27.87 | |
| 4 | 0 | 4% | .033180 | .89914 | 0.00 | |
| 5 | 30 | 4% | .033180 | .87026 | 26.11 | |
| 6 | 60 | 4% | .033180 | .84232 | 50.54 | |
| 7 | 90 | 4% | .033180 | .81527 | 73.37 | |
| 8 | 120 | 4% | .033180 | .78908 | 94.69 | |
| 9 | 140 | 4% | .033180 | .76374 | 106.92 | |
| 10 | 130 | 4% | .033180 | .73922 | 96.10 | |
| 11 | 120 | 4% | .033180 | .71548 | 85.86 | |
| 12 | 110 | 4% | .033180 | .69250 | 76.17 | |
| 13 | 100 | 4% | .033180 | .67026 | 67.03 | |
| 14 | 80 | 4% | .033180 | .64873 | 51.90 | |
| 15 | 60 | 4% | .033180 | .62790 | 37.67 | |
| 16 | 30 | 4% | .033180 | .60774 | 18.23 | |
| 17 | 0 | 4% | .033180 | .58822 | 0.00 | |
| 18 | -20 | 3% | .024885 | .57394 | -11.48 | |
| 19 | -50 | 2% | .016590 | .56457 | -28.23 | |
| 20 | -80 | 1% | .008295 | .55993 | -44.79 | |

Scenario-specific C-3 measure = -47.99 or 47.99 greatest accumulated deficiency

### Examiner Report

Few candidates correctly realized only years 1-3 & 18-20 might contribute to a min PV Surplus as all other years are =>0. More specifically, without calculation, a candidate can realize it is either -50 (year 2) or -80 (year 20) that will control min PV Surplus and it will depend on adjustments and discount rates as to which and to exact value.

Most candidates adjusted the interest rate by 1.05, but not the tax adjustment (1 - 0.21) as described in Step 1. Some candidates did not create discount rates that discounted to time 0 in Step 2. In general candidates instead adjusted the tax rate to the PV balances. In discounting, some candidates discounted a rate back by itself alone instead of following rates from the path provided for each prior year. Few candidates created a CTE calculation as if 20 scenario results were provided or summed PV Surplus amounts.

## Part d (2 points)

You are given the following items from XBM's balance sheet:

- The investment portfolio is 2,000
- GIC Liability is 990
- Debt issued is 950
- Total assets are 2,000

You are also given:

- Par amounts for both the GIC liability and the debt issued are 1,000 each
- The risk capital associated with the investment portfolio is 200

Construct the risk-capital balance sheet.

### Explanation

Risk-Capital Balance Sheet

| Assets | | Capital | |
|---|---|---|---|
| Asset portfolio | 2,000 | Cash Capital (Default Free) | |
| Asset insurance | | | |
| Customers ("catastrophe") | 10 | Customers (GICs) | 1,000 |
| Debtholders ("disaster") | 50 | Debtholders | 1,000 |
| Equity Holders ("residual") | 140 | Equity Holders | 0 |
| Total Insurance | 200 | Total Cash Capital | 2.000 |
| | | Risk Capital (Equity Holders) | 200 |
| Total Assets | 2,200 | Total Capital | 2,200 |

- Customers provide a small amount as "catastrophe" loss is rare. Customer asset insurance is 10 (= 1,000 – 990), where 990 is GIC liability
- Debtholders provide some amount as "disaster" is unlikely. Debtholder asset insurance is 50 (= 1,000 – 950), where 950 is debt
- Equity holders will have the "residual" of asset insurance. Equity holder asset insurance is 140 (= 200 – 10 – 50)
- Equity factor (70% = 140/ (0+200)) >> debt factor (5% = 50/1000) >> customer factor (1% = 10/1000); As a reasonableness check this holds true 

- Asset portfolio matches Total cash capital; Equity holder capital = 0 (= Asset portfolio – Cash capital excluding equity).

### Examiner Report

Candidates generally understood the Capital side of the Risk-Capital Balance Sheet more than on the Asset side. Candidates generally understood the Capital side is meant to be default-free, thus par amounts and the risk capital are shown there. Candidates generally identified the asset portfolio of 2,000 and the risk capital of 200 correctly.

Note: The asset insurance items are listed with corresponding capital provider. The order in which they are shown is not important. They are illustrated this way to better illustrate reasoning. Specifically listing the items below is not necessary for full credit.
