---
id: "cfe201-cfefd-2024f-q1"
exam: "Exam CFE-201"
originally_exam: "Exam CFEFD"
topic: "Capital Budgeting"
learning_objective: "Corporate Finance"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Capital+Budgeting
  - Concepts/Mergers+and+Acquisitions
  - Concepts/Business+Valuation
points: 9
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:ac3f4e00b81bca4730243119700c733445608fd4e93006a092ba35ce8934a066
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2024f-q1.md
---

ABC Life is currently in the process of bidding on purchasing a new annuity carrier, ANC. Management wants to understand the profitability of the ANC annuity product.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-excel.xlsx), tab *F24 Q1b*, *F24 Q1e(ii)*.

## Part a (1 point)

Describe how a hurdle rate is used to evaluate an investment.

### Explanation

The minimum required rate of return or target rate that investors are expecting to receive on an investment.

Before accepting and implementing a certain investment project, its internal rate of return (IRR) should be equal to or greater than the hurdle rate. The hurdle rate is often set to the weighted average cost of capital (WACC), also known as the benchmark or cut-off rate.

### Examiner Report

The goal is for candidates to understand that different types of businesses can look at the same opportunity differently. We expect the candidate to be able to perform a discounted cashflows profitability analysis.

In general, candidates did well on part a, which is to compare the minimum required rate and the hurdle rate (WACC).

Part b, some candidates did not use XNPV function. Therefore they missed the first year cash flow. Also, some used 8% as the discount rate.

Part c, most candidates were able to recognize the IRR > hurdle rate. A small number of candidates mentioned the NPV was a small positive number so it may not be worth to pursue the project. The graders felt such statement was a reasonable assessment; and gave credits for such answer as well.

Part d, this part was asking for the potential scaling and expense savings for a PE company. Some candidates failed to recognize from a PE's perspective.

Part e, most candidates did well on this part.

## Part b (2 points)

The ABC team has put together a simplified projection to analyze the product's profitability, as shown in the Excel tab 1\_b. You decide to use a hurdle rate of 8%.

Calculate the following metrics, using the assumptions given in the Excel file. Include time zero cash flows. Show your work.

(i) NPV

1. Fall 2024 Continued

(ii) IRR

### Explanation

Part (i)

If they use this ""=XNPV(8%,C31:M31,C16:M16)"" they should get \$0.37M If they were to use the NPV function in excel, they would need to add in the time 0 outside of the function, otherwise it will be off in discounting.

"=NPV(8%,D31:M31)+C31"

Part (ii)

They can either use the IRR function, XIRR, or use goal seek to get an NPV of 0. If they use one of the methods listed above and get the correct result of 9.68%

## Part c (1 point)

Explain whether ANC's product offering is a good addition to ABC, using the results of your calculation in (b).

### Explanation

Before accepting and implementing a certain investment project, its internal rate of return (IRR) should be equal to or greater than the hurdle rate. The IRR of 9.68% exceeds the 8% hurdle rate so it is a good investment"

If the resulting Net Present Value (NPV) is greater than zero, the project exceeds the hurdle rate, and if the NPV is negative it does not meet it. The NPV is greater than 0 using the 8% hurdle rate so it is a good investment.

## Part d (1 point)

Another company also rumored to be bidding on ANC is Private Equity Inc. ("PEI").

Describe two specific benefits that draw private equity companies to life and annuity business.

### Explanation

The cost of servicing the liabilities is significantly lower than the potential investment return. The spread represents an attractive margin.

Second, investing these assets provides a stable base for GPs to rapidly build their alternative credit capabilities.

They can also talk about permanent capital, or quickly reaching scale in alternative credit capabilities.

## Part e (4 points)

ABC's management wants to understand better how PEI's view of the business may differ from its own.

(i) Explain how two of the assumptions provided in the Excel spreadsheet might be different for a private equity firm.

(ii) Analyze the impact to the IRR (Excel tab 1\_e-ii) after adjusting the two assumptions in part (i) to reflect what the private equity firm might reasonably assume. Show your work.

### Explanation

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cfe201-cfefd-2024f-q1-1.png)

For example, if they say that the investment returns would be triple for the PE firm, that is much higher than the article indicated and would lead to an IRR of 250%. That would show a lack of understanding of the article.

If there is an error in part (b) calculating the IRR and NPV, do not penalize them for that.

Example of reasonable answers:

Higher Investment Return -> 7% increased to 7.25% increases the IRR from \~10% to 15%.

More efficient cost structure -> Could lower the expenses for maintenance from 1% to .5% , increases the IRR from \~10% to \~11%.

Increased retention -> Could decrease the lapse assumption or lapse growth, small increases to IRR.

Increased Cross sell -> Could decrease acquisition expense, drop from 6% to 5% would increase IRR from \~10% to \~14%.
