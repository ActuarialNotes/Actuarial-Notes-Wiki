---
id: "ila201u-ilalfmu-2021s-q6"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Tax Reserve"
learning_objective: "Advanced Product Management"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Tax+Reserve
  - Concepts/Life+Insurance+Company+Taxation
  - Concepts/Commissioners+Reserve+Valuation+Method
points: 10
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:95a3dbb36ab72bbc41b2aa6b049953d036b17dc76ba3a307c4ec48c375356253
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2021s-q6.md
---

GHI Company is analyzing the impacts of the 2017 Tax Cuts and Jobs Act on their block of term life insurance business.

## Part a (4 points)

You are given the following information on a 5-year term policy that automatically expires after 5 years without a maturity benefit:

| Issue date | 1/1/2016 |
|---|---|
| Face amount | 100,000 |
| Valuation interest rate | 4.50% |
| EA under FPT for a 20-pay limited-payment life contract | 50 |

| | 2016 | 2017 | 2018 | 2019 | 2020 |
|---|---|---|---|---|---|
| Premium rate | 0.011 | 0.011 | 0.011 | 0.011 | 0.011 |
| Valuation mortality rate | 0.009 | 0.0099 | 0.0109 | 0.012 | 0.0132 |

Calculate the statutory reserve for this policy at 12/31/2017 assuming that premiums are paid at the beginning of the year and death benefits are paid at the end of the year. Show all work.

### Explanation

First, we need to determine if more than one segment is needed. Since the premium is flat it will not increase by more than the mortality rate, so only one segment is required.

To begin the calculation, we need to calculate the PV of Future Benefits and a level annuity at time 0 to calculate the net level premium:

| Time | Mortalit y | Survivorship | v | PV of Expected Benefit |
|---|---|---|---|---|
| 0 | 0.00% | 100% | 1.00 | - |
| 1 | 0.90% | 99.1% | 0.96 | 861 |
| 2 | 0.99% | 98.1% | 0.92 | 898 |
| 3 | 1.09% | 97.0% | 0.88 | 937 |
| 4 | 1.20% | 95.9% | 0.84 | 977 |
| 5 | 1.32% | 94.6% | 0.80 | 1,016 |
| Comment | Given | =$p_{x-1}$\*$q_{x}$ | =1/(1+4.5%)^ t | =100,000\*surviv$\mathrm{orship}_{t-}$ 1\*Mortality\*$v_{t}$ |

Using the table above, AB = sum of PV of Expected Benefits

=861+898+937+977+1016

=\$4689

a=$v_{0}$\*Surviv$\mathrm{orship}_{0}$+ $v_{1}$\*Surviv$\mathrm{orship}_{1}$+ $v_{2}$\*Surviv$\mathrm{orship}_{2}$+ $v_{3}$\*Surviv$\mathrm{orship}_{3}$+ $v_{4}$\*Surviv$\mathrm{orship}_{4}$

=4.501

To calculate the net level premium, we divide AB by a:

PB=\$4689/4.501=\$1041.71

Since gross premiums (\$1100) are greater than net premiums (\$1041.71), no deficiency reserve is required.

Next we need to calculate the expense allowance under FPT for comparison to 50 provided to determine which is lower and should be used going forward. To do this we take:

PB-v\*$q_{x}$\*FaceAmount=180.47

Since 50 is less than 180.47, the expense allowance we will be using is 50.

This needs to be amortized over 5 years, so the annual contribution will be: PE=50/a=50/4.501=11.11

Now we need to calculate the reserve at the end of 2017. Using the same approach as above we generate the following table:

| Time | Mortalit y | Survivorship | v | PV of Expected Benefit |
|---|---|---|---|---|
| 0 | 0.00% | 100% | 1.00 | - |
| 1 | 1.09% | 98.9% | 0.96 | 1,043 |
| 2 | 1.20% | 97.7% | 0.92 | 1,087 |
| 3 | 1.32% | 96.4% | 0.88 | 1,130 |
| Comment | Given | =$p_{x-1}$\*$q_{x}$ | =1/(1+4.5%)^ t | =100,000\*surviv$\mathrm{orship}_{t-}$ 1\*Mortality\*$v_{t}$ |

AB=SumPVofExpectedBenefit=1043+1087+1130=3260.33 a=$v_{0}$\*Surviv$\mathrm{orship}_{0}$+ $v_{1}$\*Surviv$\mathrm{orship}_{1}$+ $v_{2}$\*Surviv$\mathrm{orship}_{2}$=2.841

VB=AB-a\*PB=3260.33-2.841\*1041.71=300.42

VE=a\*PE=11.11\*2.841=31.56

Combining the two, we have V=VB-VE=300.42-31.56=268.87

The statutory reserve at December 31, 2017 is \$268.87.

### Examiner Report

This question tested candidates' knowledge of the valuation methods and techniques. Candidates generally did not do well on this question.

Candidates generally did not do well on this part of the question. Common errors included (1) not calculating the level premium and calculating the reserve using projected premiums instead; (2) incorrectly calculating the decrements, and not adjust the survivorship for the previous year's mortality; (3) calculating the reserve for the incorrect year; (4) calculating the reserve for each year but not identifying which calculation was the final answer; (5) not justifying only using one segment; and (6) not calculating a deficiency reserve.

## Part b (2 points)

You are given the following balances (in millions) as of 12/31/2018 on GHI's entire block of term life policies:

| Total Statutory Reserve | 250 |
|---|---|
| Statutory Basic Reserve | 200 |
| Statutory Deficiency Reserve | 40 |
| Asset Adequacy Reserve | 10 |
| Impact of Contract-Level Net Surrender Value Floor | 5 |

Calculate the tax reserve. Show all work.

### Explanation

Tax Reserve is floored at the Net Surrender Value and capped at the Total Statutory Reserve. So Tax Reserve is equal to:

Min[StatRes,Max{CSV,92.81%\*(StatRes-DeficiencyRes-AssetAdeRes)}]

StatRes-DeficiencyRes-AssetAdeRes=200

92.81%\*( StatRes-DeficiencyRes-AssetAdeRes)=185.62

Impact of CSV Floor is 5, so tax reserve = 185.62+5=190.65

This is less than the total statutory reserve, so the final tax reserve is 190.65.

### Examiner Report

Candidates were generally able to apply the correct factor to the reserve (92.81%), and most realized that the Deficiency Reserve should be deducted for calculating the tax reserve. Candidates generally did not demonstrate that there is a cap on the tax reserve equal to the statutory reserve, and that the Asset Adequacy Reserve should also be excluded from the calculation of the tax reserve.

## Part c (4 points)

With respect to GHI's term insurance products:

(i) Describe the impact of the four major changes in the 2017 Tax Cuts and Jobs Act on profitability.

(ii) Propose a strategy that GHI could use to offset some of the tax burden from the 2017 Tax Cuts and Jobs Act. Justify your response.

### Explanation

Candidates generally did not do well on part (ii). Many candidates provided additional commentary on the changes in the Act instead of providing strategies. The solution below contains three different possibilities; however, only one was required for full credit. Strategies not included below generally received credit if proper justification was provided.

(i) The four main changes from the 2017 Tax Cuts and Job Act and their impact on profitability are:

a. Decreased tax rate from 35% to 21%. This increases profitability since a lower tax rate results in a lower tax obligation.

b. Tax reserve methodology has changed, with a major change being the tax reserve being set to 92.81% of the statutory reserve (subject to some constraints). Generally, this will result in a lower tax reserve which increases tax payable, decreasing profit.

c. Tax DAC capitalization rates increased from 7.7 to 9.2 with amortization increased from 10 to 15 years. This will decrease profitability due to a higher capitalization and longer amortization period.

d. Updated RBC factors due to the lower tax rate resulting in higher capital requirements due to a higher post-tax base. This will decrease profitability.

c

(ii) Possible strategies to offset some of the tax burden from the 2017 Tax Cuts and Job Acts include:

a. Increase premiums in order to reduce the deficiency reserve so that the statutory reserve is closer to the tax reserve.

b. Use reinsurance to reduce RBC requirements. A properly designed reinsurance treaty can reduce required capital, lowering the return required to meet the company's target ROE

c. Redesign asset management strategy to reduce required capital on assets. Care would need to be taken to ensure that the new asset strategy maintains appropriate matching and that any reduction in yields doesn't hurt income more than the reduced capital benefits it.

### Examiner Report

Candidates generally did well on part (i). Some candidates did not describe the capital implications, but generally described the other three impacts.
