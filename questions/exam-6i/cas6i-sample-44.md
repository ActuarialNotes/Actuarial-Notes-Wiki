---
id: "cas6i-sample-44"
exam: "Exam 6I"
topic: "IFRS 17"
learning_objective: "Financial Reporting"
difficulty: hard
type: multi-part
wiki_link:
  - Concepts/IFRS+17
  - Concepts/Loss+Component
  - Concepts/IFRS+17+Discount+Rates
  - Concepts/Reinsurance+Contracts+Held
  - Concepts/Reinsurance+Accounting
points: 4.25
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:eb14bb2cb3712d823a738ab5d2d0b1db68a92239338e6e02814a28ac3f39dd1e
  sources:
    - "CAS, IFRS 17 Sample Questions workbook, December 2024, question 18, https://www.casact.org/sites/default/files/2025-04/SampleQuestions_IFRS17_202412.xlsx (sha256:11063ad6d699aa53186969cd9e50a1e5c270b7a313c368a778c15e722288c934)"
    - "CIA educational note on discount rates and cash flows, October 17, 2025 edition, p.15-17, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628504&fid=628505 (sha256:ba5d55e4e3429fa74681b03719336d5e186a812856f0445a5c4f8438fec5c4dc)"
    - "CIA educational note on the liability for remaining coverage, June 2022, p.16, 21, https://www.casact.org/sites/default/files/2023-05/6C_CIA_Educational_Note_IFRS_17_Actuarial_Considerations_Related_to_Liability.pdf (sha256:a7e5ecea716dc20bffcc88045f20c950e71400ac3de3bfb1544736dac46a0333)"
    - "CIA educational note on reinsurance contracts, June 17, 2025 edition, p.18-19, 27, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=610928&fid=610931 (sha256:ce688039c5e2007481b5c2a36788b7b3ff885423c8798ddd8f93e66ae1a08a19)"
    - "EY, Applying IFRS 17, p.207, 220 of the PDF, https://www.casact.org/sites/default/files/2023-05/6I_EY_Applying_IFRS17.pdf (sha256:7725d88a25f15d8e90b50b89d30411c40953ff4ed57759552fbec7b9976bb54b)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-sample-44.md
---

The following information is available for a federally regulated property and casualty insurance company as at December 31, 2023. All amounts are in thousands of dollars (\$000s).

| Direct unearned premium | 48,000 |
|---|---|
| Discounted premium receivable | 42,723 |
| Discounted future acquisition costs | 225 |
| Discounted other attributable costs | 3,338 |
| Risk adjustment (% of discounted losses and ULAE) | 10% |
| Expected loss ratio | 80% |
| Unallocated loss adjustment expenses (ULAE), as a % of losses | 14% |
| Premium allocation approach liability for remaining coverage (excluding loss component) | -2,500 |

- Assume that all policies have 12-month terms with equal earning and mid-period payments.
- Assume that there are no cancellation of policies.

Unpaid claims and adjustment expenses will be paid as follow :

| Average Time (Years) | % Paid | Selected Yield |
|---|---|---|
| 0.5 | 75% | ? |
| 1.5 | 15% | 2.49% |
| 2.5 | 10% | 2.61% |

Credit ratings for average time to maturity of 0.5 Year:

Credit Rating

|  | Federal | AAA | AA | A | BBB |
|---|---|---|---|---|---|
| Unadjusted yield to maturity | 1.79% | 2.28% | 2.25% | 3.09% | 2.85% |
| Credit adjustment | 0.00% | 0.06% | 0.07% | 0.19% | 0.57% |
| Market adjustment | 0.00% | 0.00% | 0.00% | 0.00% | 0.00% |

Reference portfolio :

Credit Rating

|  | AAA | AA | A | BBB |
|---|---|---|---|---|
| % selected | 9% | 28% | 28% | 35% |

## Part a (0.75 points)

Calculate the selected yield to maturity for a 0.5 year term using the top-down approach.

### Explanation

Educational Note: IFRS 17 Discount Rates and Cash Flow Considerations for Property and Casualty Insurance Contracts - Illustrative Examples (Basic)

.25 for reference portfolio yield

2.70%

.25 for credit adjustment

0.28%

.25 for A

2.42%

## Part b (0.5 points)

Briefly describe the purpose of the market adjustment and a possible situation when it is not required.

### Explanation

IFRS 17 Discount Rates and Cash Flow Considerations for Property and Casualty Insurance Contracts page 43

.25 for the purpose

To eliminate any factors that are not relevant to the insurance contracts

.25 for the reason

not required if the reference portfolio is comprised solely of bonds

## Part c (1.75 points)

Calculate the loss component at inception for this group of contracts.

### Explanation

Excel file AppendixA-EndOfYear from CIA IFRS 17 - LRC

.25 for expected losses and ULAE

Undiscounted losses and ULAE : 43776

.25 for average accident date, to apply the payment pattern and to calculate the present value

| Average time | Average accident date | Expected loss and ULAE | Present value |
|---|---|---|---|
| 0.5 | 0.33 | 32832 | 32574 |
| 1.5 | 0.33 | 6566 | 6355 |
| 2.5 | 0.33 | 4378 | 4123 |

Discounted losses and ULAE : 43052

.25 for risk adjustment

4305

.25 for FCF

8,197

.25 for LC

10,697

## Part d (0.75 points)

Fully describe how the loss component of the company would be impacted if the company entered into a reinsurance agreement that resulted in a net gain or a net loss.

### Explanation

CIA IFRS 17 – Actuarial Considerations Related to Reinsurance Contracts Issued and Held page 33

.25 to talk about the loss-recovery component (LRECC) and describe it a bit (expected loss ratio, etc.)

.25 to talk about the fact that it is still required even if the reinsurance would result in a net loss

.25 to say the LC will be reduced

An important implication of the approach prescribed in IFRS 17 is that the establishment of a loss recovery component does not depend on whether entering into the reinsurance agreement results in a net gain or a net loss. In both instances, the LRECC would be identical.

Inversely, when an entity is "worse off" by purchasing reinsurance, the entity is still required to record a LRECC to offset the loss on the underlying direct contracts based on the percentage of claims expected to be recovered.

The approach prescribed in IFRS 17 is generally consistent with the concept of proportionate reinsurance, where financial cash flows (e.g., premiums, claims, acquisition expenses) are proportional. Under these circumstances, it follows that the reinsurance effect on the LC would also be proportional to the claims recovered.

> [!note] Editor's note
> The reinsurance doesn't reduce the loss component of the direct contracts. That loss stays in the liability for the direct contracts. The loss-recovery component is recorded in the reinsurance asset, and its gain offsets part of the loss in profit or loss. It equals the loss times the percentage of claims expected to be recovered, so it is the same whether the reinsurance is bought at a net gain or a net loss.

## Part e (0.5 points)

Identify two contract provisions that may indicate the need to assess whether a non-distinct investment component (NDIC) needs to be reported.

### Explanation

CIA IFRS 17 – Actuarial Considerations Related to Reinsurance Contracts Issued and Held page 22-23

Any two of the following (.25 each)

Sliding scale commissions

Pre-paid reinstatement premiums repayable in all circumstances

Loss or deficit carry-forward

Profit sharing/Experience adjustment/No-claims bonus

Contingency fee

Premium rebate or refund

Stabilization fund
