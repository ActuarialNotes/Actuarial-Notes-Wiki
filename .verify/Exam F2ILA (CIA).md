---
target: Exam F2ILA (CIA).md
created: 2026-12-24
---

## [F-001] The page on policy form regulation is about the United States
- entry_type: finding
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:31Z/88ef
- date: 2026-12-24
- severity: major
- status: open
- locus: Actuarial requirements of product implementation and monitoring, item 1
- claim: The link from "policy-form regulations" to Policy Form Regulation
- evidence: The linked page says that the states exercise this regulation, and covers state filing laws, New York and Massachusetts standard forms and U.S. readability scores. It has nothing on Canada, so a candidate for this exam would learn the wrong rules.
- proposed_action: Add a Canadian section to Policy Form Regulation: what the provincial Insurance Acts require a life policy to contain (Ontario's Insurance Act, sections 183 to 186, was opened for this check), and what a province requires before a form is used, if a source states it.
- applied: false
- fingerprint: 61a262894707

## [F-002] The page on insurance marketing has no Canadian content
- entry_type: finding
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:31Z/88ef
- date: 2026-12-24
- severity: minor
- status: open
- locus: Objective on the insurance market, internal stakeholders
- claim: The link to Insurance Marketing
- evidence: The linked page covers U.S. state licensing and advertising rules, and gives life insurance two sentences. It doesn't describe marketing as a stakeholder in product design.
- proposed_action: Add a section on marketing life insurance in Canada, or link the line to Insurance Market Stakeholder.
- applied: false
- fingerprint: 144b424c6025

## [F-003] The page on expenses doesn't cover life insurance pricing
- entry_type: finding
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:31Z/88ef
- date: 2026-12-24
- severity: minor
- status: open
- locus: Relationship between the product features, risks, assumptions, and modelling, item on expenses
- claim: The link to Expenses for fixed, variable and marginal expenses
- evidence: The linked page is written for property and casualty rates. It doesn't define a marginal expense, or show expenses per policy, per $1,000 of insurance and as a percentage of premium.
- proposed_action: Add a section on expenses in life insurance pricing, with marginal expenses.
- applied: false
- fingerprint: b4c504007937

## [F-004] The page on securitization doesn't cover life insurance
- entry_type: finding
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:31Z/88ef
- date: 2026-12-24
- severity: minor
- status: open
- locus: Relationship between the product features, risks, assumptions, and modelling, item 4
- claim: The link to Securitization as a solution to capital requirements
- evidence: The linked page covers mortgages and catastrophe risk. The objective asks how securitization changes the capital a life product needs.
- proposed_action: Add a section on securitizing life insurance risk and future profits, and its effect on capital.
- applied: false
- fingerprint: f413546b5b15

## [F-005] Four linked pages use only property and casualty or group examples
- entry_type: finding
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:31Z/88ef
- date: 2026-12-24
- severity: minor
- status: open
- locus: Links to Mix of Business, Homogeneity, Claims Handling and Product Development Process
- claim: The examples on the four pages
- evidence: The principles carry over. The examples are property and casualty or group benefits, and Claims Handling doesn't describe a death or disability claim.
- proposed_action: Add a life insurance example to each page.
- applied: false
- fingerprint: ea47c2ab196e

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:31Z/88ef
- date: 2026-12-24
- status_set: in_review
- checks_run: every objective, code and weight compared word for word with the CIA's syllabus, in code; every linked page read against its objective
- sources_checked: CIA, FCIA Syllabus: Individual Life and Annuities Track, pp. 10-12, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:50Z/ea40
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The link opens the page's new section on life policies in Canada: filing, required contents, entire contract, contestability, misstated age and reinstatement, read against the Ontario Act.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:50Z/ea40
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: The link opens the new section on life insurance marketing in Canada, read against Ontario's regulation on agents and the CCIR and CISRO guidance.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:50Z/ea40
- date: 2026-12-24
- resolves: F-003
- status: resolved
- note: Both links open the new section on expenses in life insurance pricing, followed by one on marginal expense.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:50Z/ea40
- date: 2026-12-24
- resolves: F-004
- status: resolved
- note: The link opens the new section on life insurance securitization, with its treatment in LICAT.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:50Z/ea40
- date: 2026-12-24
- resolves: F-005
- status: resolved
- note: Mix of Business, Homogeneity, Claims Handling and Product Development Process each have a life insurance section with a worked example, and the links open it.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:50Z/ea40
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The ten changed links each open a heading that exists and covers the objective; the wording of the objectives is unchanged and the syllabus lint reports no errors. The Canadian rules are Ontario's and the pages say so, which is enough for an objective that asks for compliance with policy-form regulations in general.
- sources_checked: CIA, FCIA Syllabus: Individual Life and Annuities Track, pp. 10-12, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064
