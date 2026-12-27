---
target: Concepts/Executive Retirement Plan.md
created: 2026-12-24
---

## [F-001] A letter of credit is not always cheaper
- entry_type: finding
- author: agent:validate-chk3
- run_id: 2026-12-24T04:55Z/9df5
- date: 2026-12-24
- severity: minor
- status: open
- locus: Funding alternatives, item 5; and the last line of the RCA example
- claim: A letter of credit buys security "for a small fraction of the cost of funding", and "similar security for less".
- evidence: No fee is given and no source read supports it. In the example the RCA costs $67,689 more today. If the letter covers the benefit discounted at 6% and is renewed at the start of each of the 10 years, fees of about 1.5% of its face a year, after tax, cost the same. The SOA's November 2025 solution (question 4) says a lower initial cost that can be costly in the long term.
- proposed_action: Item 5: "The employer pays the bank's annual fee, so it buys security without setting the money aside." Example: "The extra cost buys the executive security. A letter of credit can cost less, depending on the bank's fee."
- applied: false
- fingerprint: bea5deea677f

## [F-002] The three points of view come from the syllabus
- entry_type: finding
- author: agent:validate-chk3
- run_id: 2026-12-24T04:55Z/9df5
- date: 2026-12-24
- severity: minor
- status: open
- locus: Funding alternatives, last paragraph
- claim: The RET-301 readings judge each alternative from three sides.
- evidence: The RET 301 learning objective asks candidates to evaluate retirement funding alternatives "for the plan sponsor, shareholders and participants". The readings were not found to be arranged that way.
- proposed_action: Write: "The RET 301 syllabus asks for the alternatives to be judged for the plan sponsor, shareholders and participants."
- applied: false
- fingerprint: 772f4d1f48f3

## [F-003] Three loose phrases
- entry_type: finding
- author: agent:validate-chk3
- run_id: 2026-12-24T04:55Z/9df5
- date: 2026-12-24
- severity: nit
- status: open
- locus: Opening section ("career-pay formula"); Funding alternatives, items 1 and 6
- claim: A "career-pay formula" exceeds the cap; the member "loses the benefit" if the employer fails; an IPP is a plan "for one owner-manager".
- evidence: The page's formula uses final average earnings. An unsecured creditor may recover part of a claim. Income Tax Regulations 8300(1) defines an individual pension plan as one with fewer than four members.
- proposed_action: Write "a formula based on pay", "can lose the benefit", and "registers a small DB plan for an owner-manager or a few key people".
- applied: false
- fingerprint: 9a547e662b9d

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-24T04:55Z/9df5
- date: 2026-12-24
- status_set: verified
- confidence: medium
- checks_run: Whole page. Item 5 agrees with 207.5(1). RCA deduction, 50% tax, refund and member tax read in the Act and the CRA guide. Plan names, the rabbi trust and tax on a trust safe from creditors read in the IRS guide, which describes the secular trust without using that name. Both examples and the growth formula recomputed: 8,000; 200,000; 95,000; 105,000; 190,000; 475,499; 744,094; 543,189; 67,700 and 14%. Two minor findings and a nit on claims with no source or loose words. The remarks on why companies use these plans, and on corporate-owned life insurance, were read for sense and not sourced.
- sources_checked: Justice Canada, Income Tax Act, 20(1)(r), 56(1)(x), 207.5(1), 207.7, 207.71 and 248(1) "retirement compensation arrangement", sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml; Canada Revenue Agency, Retirement Compensation Arrangements guide, refundable tax and distributions, sha256:188bc71cadd78954e20ed7849bb0108205842fb74e36657155e88eb5729de857 — https://www.canada.ca/en/services/taxes/income-tax/trust-income-tax/retirement-compensation-arrangements-guide.html; Internal Revenue Service, Nonqualified Deferred Compensation Audit Technique Guide, Publication 5528 (Rev. 3-2024), pp. 4-7, sha256:0d2b5d2f90fe7f8ceff694d1ecf3bcf18f4ce87775ac1368fd45f847183d9965 — https://www.irs.gov/pub/irs-pdf/p5528.pdf; SOA RET 301 November 2025 model solutions, pp. 11-14, sha256:85e5e303ac7b3579d30f28d56c0ccebef00bd72df0cfda567128b70cd2fab96d — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-ret301-solutions.pdf

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Item 5 and the example no longer say that a letter of credit costs a small fraction of funding. The page now says that the cost depends on the bank's fee.

## [F-002/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The page now names the syllabus. The RET 301 objective reads "Evaluate retirement funding alternatives for the plan sponsor, shareholders and participants".

## [F-003/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-003
- status: resolved
- note: All three phrases are corrected. "An owner-manager or a few key people" fits the limit of fewer than four members in Regulation 8300(1).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Recheck by a second agent of the letter of credit, the syllabus sentence and the three phrases. The rest is unchanged since the last pass.
- sources_checked: Justice Canada, Income Tax Act, 20(1)(r), 56(1)(x), 207.5(1), 207.7, 207.71 and 248(1) \"retirement compensation arrangement\", sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml; Canada Revenue Agency, Retirement Compensation Arrangements guide, refundable tax and distributions, sha256:188bc71cadd78954e20ed7849bb0108205842fb74e36657155e88eb5729de857 — https://www.canada.ca/en/services/taxes/income-tax/trust-income-tax/retirement-compensation-arrangements-guide.html; Internal Revenue Service, Nonqualified Deferred Compensation Audit Technique Guide, Publication 5528 (Rev. 3-2024), pp. 4-7, sha256:0d2b5d2f90fe7f8ceff694d1ecf3bcf18f4ce87775ac1368fd45f847183d9965 — https://www.irs.gov/pub/irs-pdf/p5528.pdf; SOA RET 301 November 2025 model solutions, pp. 11-14, sha256:85e5e303ac7b3579d30f28d56c0ccebef00bd72df0cfda567128b70cd2fab96d — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-ret301-solutions.pdf; Justice Canada, Income Tax Regulations, 8300(1), individual pension plan, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml; SOA, RET 301 course syllabus, learning objectives, sha256:fecfabdab80723b1993fcaf1c56497cd1e08aec591f6eb83d32ef6da23c241d2 — https://www.soa.org/globalassets/assets/files/edu/2026/ret-301/2026-2027-ret-301-syllabus.pdf
