---
id: "cp341-ilalpm-2023f-q4"
exam: "Exam CP-341"
originally_exam: "Exam ILALPM"
topic: "Coinsurance Reinsurance"
learning_objective: "Types of Reinsurance Arrangements and Methods"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Coinsurance+Reinsurance
  - Concepts/Funds+Withheld+Reinsurance
points: 4
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e12b38150ac2b17d4e091632b2fddccf6a7b210629b05f17bd5625ca17bcfd60
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-341/cp341-ilalpm-2023f-q4.md
---

XYZ Insurance is developing a new term life product. You are given the following pricing assumptions and projections:

| End of year | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---|---|---|---|---|
| Statutory Reserve | 0 | 350 | 700 | 650 | 0 |
| GAAP Benefit Reserve | 0 | 250 | 500 | 700 | 0 |
| Tax Reserve | 0 | 325 | 650 | 603 | 0 |
| Earnings Reserve | 0 | 100 | 375 | 600 | 0 |

| | 2023 | 2024 | 2025 | 2026 |
|---|---|---|---|---|
| Premium Income | 400 | 390 | 380 | 350 |
| Investment Income | 15 | 68 | 86 | 85 |
| Investment Income on Required Capital | 10 | 25 | 20 | 35 |
| Benefits | 100 | 125 | 200 | 995 |
| Expenses | 175 | 0.5 | 0.5 | 0.5 |
| DAC Amortization | -150 | 25 | 25 | 100 |
| PermDiff\* | 0 | 0 | 0 | 0 |
| Tax Rate | 21% | 21% | 21% | 21% |

\* Permanent difference between solvency earnings and taxable earnings

*Parts (a), (b), (c) are left out: we didn't find them in this exam's learning outcomes.*

## Part d (3 points)

You are given the following graph detailing the current statutory cash flow and reserve pattern of XYZ's term product without reinsurance.

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp341-ilalpm-2023f-q4-1.png)

XYZ Insurance is considering three reinsurance treaty options with the following terms:

- Initial expense allowance equal to 125
- 50% quota share
- Mod Co interest rate equal to the asset earned rate, where applicable

You are given three graphs illustrating XYZ's statutory cash flow and reserve pattern under the three reinsurance treaty options.

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp341-ilalpm-2023f-q4-2.png)

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp341-ilalpm-2023f-q4-3.png)

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp341-ilalpm-2023f-q4-4.png)

Identify which of the following reinsurance methods corresponds to each treaty option above. Justify your response.

(i) Coinsurance

(ii) Funds Withheld Coinsurance

(iii) Modified Coinsurance

### Explanation

(i)

ANSWER:

(ii)

ANSWER:

(iii)

ANSWER:

### Examiner Report

The first few parts of this question provided an opportunity for candidates to demonstrate their mastery of several pricing and earnings concepts, through a series of calculations on a term life insurance product. The latter parts of the question evaluated the candidate's understanding of basic reinsurance structures by analyzing statutory cash flows, statutory reserves, and invested assets vis-à-vis the term life product without reinsurance.

## Part e (1 point)

Recommend one of the above three reinsurance methods for XYZ Insurance. Justify your response.

### Explanation

ANSWER:

(a) Calculate the pre-tax stockholder earnings for each year 2023 through 2026. Show all work.

Pre-tax stockholder earnings = ProdCashFlow – BenResIncr – DACAmort + InvIncome + InvIncRC

ProdCashFlow = Prem – Ben – Exp

BenResInc(t) = BenRes(t) – BenRes(t – 1)

Year 2023: (400 – 100 – 175) – (250 – 0) – -150 + 15 + 10 = 50.00 Year 2024: (390 – 125 – 0.5) – (500 – 250) – 25 + 68 + 25 = 82.50 Year 2025: (380 – 200 – 0.5) – (700 – 500) – 25 + 86 + 20 = 60.50 Year 2026: (350 – 995 – 0.5) – (0 – 700) – 100 + 85 + 35 = 74.50

(b) Calculate the taxes payable on solvency earnings for each year 2023 through 2026, assuming no DAC tax. Show all work.

TaxableEarn = ProdCashFlow + InvIncome – TaxResIncr + PermDiff† OR

TaxableEarn = Prem + InvIncome – Ben – Exp – TaxResIncr + PermDiff†

TaxResIncr = TaxRes(t) – TaxRes(t – 1)

TaxOnEarn = TaxableEarn × EarnTaxRate

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp341-ilalpm-2023f-q4-5.png)

Year 2023: [125 + 15 – (325 – 0) + 0] × 21% = -38.85

Year 2024: [264.5 + 68 – (650 – 325) + 0] × 21% = 1.58

Year 2025: [179.5 + 86 – (603 – 650) + 0] × 21% = 65.63

Year 2026: [-645.5 +85 – (0 – 603) + 0] × 21% = 8.93

(c) Calculate the Deferred Tax Liability for years 2024 and 2025. Show all work.

DefTaxLiab = (TaxRes – EarnRes) × EarnTaxRate

Year 2024: [650 – 375] × 21% = 57.75

Year 2025: [603 – 600] × 21% = 0.63

(d) Identify which of the following reinsurance methods corresponds to each treaty option above. Justify your response.

(i) Coinsurance

(ii) Funds Withheld Coinsurance

(iii) Modified Coinsurance

Coinsurance – Design C

In a coinsurance arrangement, the reinsurer establishes its proportionate share of the policy reserves. Since there is a 50% quota share agreement, the reinsurer bears 50% of the reserve and takes 50% of the assets. Compared to no reinsurance, design C shows a 50% reduction in reserve and assets and is therefore coinsurance.

Funds Withheld Coinsurance – Design A

Similar to ModCo, under funds withheld coinsurance the assets are retained by XYZ. Under design A, invested assets match the no reinsurance design. Additionally, the ceding company has a reserve credit similar to coinsurance. Under design A, the reserves are 50% of the no reinsurance design. Therefore, design A is funds withheld coinsurance.

Modified Coinsurance – Design B

Unlike coinsurance, under ModCo the statutory reserve on the ceded portion of the policy is an obligation of, and held by the ceding company rather than the reinsurer. The ceding company also retains the assets. Under design B, the statutory reserves and invested assets match the no reinsurance scenario and is therefore ModCo reinsurance. Additionally, cash flows are impacted vs no reinsurance due to the initial expense allowance and ModCo adjustment.

(e) Recommend one of the above three reinsurance methods for XYZ Insurance. Justify your response.

Option 1: Coinsurance

- This is the most commonly used reinsurance for term products since term products have little or no cash value build up, and, therefore minimal investment risk. From the graphs in part d, coinsurance shows the greatest reduction in reserves.
- Product features such as dividends, policy loans, and non-forfeiture status (ETI/RPU) can present reinsurance problems under a coinsurance arrangement. Since Term does not have these features, coinsurance provides a simple risk transfer solution for XYZ.

Option 2: Modified Coinsurance

- ModCo allows XYZ to retain the assets for investment purpose (giving them more control over investment decisions) while still obtaining the surplus relief aspects of coinsurance. Under the ModCo design, invested assets remain in full and year 1 cash flows are higher than the no reinsurance scenario which may relieve some of the initial shock of developing a new term insurance product.
- ModCo eliminates some of the problems with coinsurance. Since XYZ maintains the policy reserves, there is no question about reserve credits.
- ModCo allows the ceding company to maintain a higher level of assets and, therefore, can attain a higher comparative asset ranking than coinsurance.

Option 3: Funds Withheld Coinsurance

- This allows XYZ to retain the assets for investment purposes (giving them more control over investment decisions) while still getting the quota share reserve relief like coinsurance. XYZ will need to set up a liability for funds withheld since they are retaining the assets while getting reserve relief. Under this design, invested assets remain in full but the reserve is reduced by half. Since term insurance does not have product features such as dividends, policy loans, funds withheld coinsurance provides an appropriate derisking solution for XYZ.

### Examiner Report

The first few parts of this question provided an opportunity for candidates to demonstrate their mastery of several pricing and earnings concepts, through a series of calculations on a term life insurance product. The latter parts of the question evaluated the candidate's understanding of basic reinsurance structures by analyzing statutory cash flows, statutory reserves, and invested assets vis-à-vis the term life product without reinsurance.

Most candidates performed well on this question, as they were able to successfully recall and apply the pre-tax stockholder earnings formula. Partial credit was assigned if candidates had minor errors in the formula, such as using a reserve other than the Benefit Reserve, but the calculation was otherwise correct.

Candidates generally did well on this question and were able to apply tax formulas to determine the taxes payable. Partial credits were assigned for formula errors, such as including InvIncRC or using a reserve other than TaxRes. No points were deducted for not explicitly including PermDiff in the calculation since it is given in the question as 0 in all years.

Candidates generally had difficulty with this question.

A common mistake was using the incorrect reserve basis in the calculation, which is a key part of the question.

Several candidates did not apply the tax rate at all, and did not receive any credit.

Candidates generally did well on this question and were able to correctly match the graphs to the basic reinsurance methods. Most candidates explicitly described effects on assets, reserves and cashflows. To receive full credit, the correct treaty along with appropriate justification in comparison to the scenario with no reinsurance was required.

Most candidates did well by recommending one of the reinsurance frameworks with justification. However, only some candidates tied the recommended reinsurance framework back to the given scenario. To receive full credit, candidates must recommend one of the three reinsurance frameworks given, justify their recommendation, and tie the recommendation back to either company XYZ or to Term Insurance.
