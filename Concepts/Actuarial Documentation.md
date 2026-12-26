---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-26
  last_checked_by: agent:validate-agent
  content_hash: sha256:e191044fb73451c2013d4ede806cfc99f5910a6a11d9eadf281d6f1a603f6be6
  sources:
    - "ASB, ASOP No. 41, Actuarial Communications (2010), §§2.2, 2.4, 2.8, 3.2, 3.4, 3.6, 3.8, 4.1-4.2; sha256:7b3cb1144736290c1a53075f869c8b6514af8c5c24008798e1449a6d9dce1999 — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop041_120.pdf"
    - "ASB, ASOP No. 56, Modeling (2019), §§3.6-3.7, 4.1; sha256:f3e159300fde3ff3f9db4198eb6b0a660f182875b2cc47a2da92c2567b7bd799 — https://www.actuarialstandardsboard.org/wp-content/uploads/2020/01/asop056_195.pdf"
    - "ASB, ASOP No. 23, Data Quality (2016), §§3.3, 4.1; sha256:784c57a1379b189b234452dc7fe18d391ae86e7f5fb8815d14d35400eb3e7bdf — https://www.actuarialstandardsboard.org/wp-content/uploads/2017/01/asop023_185.pdf"
    - "SOA, Fundamentals of Actuarial Practice (FAP) Descriptions and Objectives (2020), pp. 17-18; sha256:e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Actuarial Documentation.md
---

**Actuarial Documentation** is the record of what an actuary did: the data, methods, assumptions, judgments and results, and the reasons for them. Good documentation lets another qualified actuary assess the work or take it over.

U.S. standards of practice set out what an actuarial report should disclose. A file that supports such a report covers:

1. The purpose and scope of the work, and who will use it.
2. The data used, where they came from, how they were reviewed and their limitations.
3. The methods and models, and the purpose of each model.
4. The assumptions, and which of them were prescribed by law or chosen by someone else.
5. The results, and the tests made of them.
6. Cautions about uncertainty, and any reliance on other people's work.

> [!example]- A file says "Trend: 6%". What is missing? {Example}
> - The data and period the trend was measured on.
> - The other values considered, and why 6% was selected.
> - Who selected it, and when.
> - Without these, another actuary can't judge whether 6% was reasonable, or whether it still applies next year.

## Requirements in U.S. practice

[[ASOP 41 - Actuarial Communications|ASOP No. 41]] sets the standard for communicating actuarial findings:

- An **actuarial document** is an actuarial communication in any recorded form, including e-mail, spreadsheets and presentations.
- An **actuarial report** is the set of documents that the actuary decides are relevant to specific findings, and that is available to an intended user. It should be clear enough for another actuary qualified in the same practice area to make an objective appraisal of the reasonableness of the work.
- For a recurring project, the actuary should consider keeping enough information for another actuary to take over the assignment.

[[ASOP 56 - Modeling (ASB - 2019)|ASOP No. 56]] adds that the actuary should consider keeping documentation of a model. How much depends on the complexity and purpose of the work. [[Actuarial Communication]] covers the report itself, and the Canadian requirements.

> [!example]- An actuary gives a client a reserve estimate by phone, and the client will quote it to an auditor. What should be considered? {Example}
> - A phone call that isn't recorded is an oral communication, and not an actuarial document.
> - The auditor didn't hear the conditions attached to the estimate.
> - ASOP No. 41 says the actuary should consider following up with an actuarial document when the findings may be passed on to someone else.

## Documentation while monitoring

The SOA's Fundamentals of Actuarial Practice module stresses communication and documentation when [[Monitoring Results|results are monitored]]. The record for that stage can note each deviation found, its explanation and the decision taken. A decision to change nothing belongs there too, so that a later reader can see it was considered.

> [!trap] Recording the answer without the reasons
> A file of final numbers doesn't meet the test in ASOP No. 41. Another actuary needs the methods, procedures, assumptions and data to appraise the work.
