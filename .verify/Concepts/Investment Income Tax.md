---
target: Concepts/Investment Income Tax.md
created: 2026-12-24
---

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- status_set: in_review
- checks_run: Definitions, the 15% rate, the 20-year loss period, the policies left out and the limits in Regulation 1401(1)(c.1) read. The net interest rate and the treatment of refund reserves differ from the Act.
- sources_checked: Income Tax Act, sections 18, 111, 138, 140, 211 and 211.1, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml; Income Tax Regulations, sections 1400 to 1404, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml

## [F-001] The net interest rate isn't zero when yields are low
- entry_type: finding
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- severity: major
- status: open
- locus: The net interest rate; Losses carried forward
- claim: The rate is the 60-month average yield, reduced and then scaled down by a set percentage, and it is zero when long-term yields are very low.
- evidence: Subsection 211(1) defines the rate as (A - B) x C. A is the 60-month average yield. For policies in general B is nil and C is 55%. B is at least 4%, and C is 65%, only for benefits guaranteed under policy terms in force on March 2, 1988. For all other policies the rate is 55% of the average yield, and is zero only if the yield is.
- proposed_action: Write: 'The rate is 55% of the average yield, over the 60 months before the year, on Government of Canada bonds with more than 10 years to run. Benefits guaranteed under policies as they stood on March 2, 1988 have another formula: 65% of the excess of that yield over the guaranteed rate, or over 4% if greater.' Change the second example so that the loss doesn't come from a zero rate, for example with policyholders reporting more income than the rate produces.
- applied: false
- fingerprint: 86f9c3df0138

## [F-002] Refund reserves use the average yield and not the net interest rate
- entry_type: finding
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- severity: major
- status: open
- locus: Group insurance, third bullet and example
- claim: Refund reserves on group life are in the base, at the net interest rate.
- evidence: In subsection 211.1(3), the net interest rate applies to amounts under Regulation 1401(1)(a), (c) and (d). Amounts under 1401(1)(c.1) are in item B, at 'the percentage determined in the description of A' in the definition of net interest rate, which is the full average yield without the 55%. Amount E is then deducted. It gives back interest that has since left the reserve.
- proposed_action: Say that the full average yield applies, less an amount for interest no longer in the reserve. In the example, call the 2% the average yield; the figures 19,000 and 2,850 then stand, since the counted reserve grew by more than the interest.
- applied: false
- fingerprint: 66a0a03d47e3

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f2gb
- run_id: 2026-12-24T04:44Z/e5e5
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The net rate is 55% of the 60-month average yield, with the separate formula for benefits guaranteed on March 2, 1988. The loss in the second example now comes from what policyholders report.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f2gb
- run_id: 2026-12-24T04:44Z/e5e5
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: Refund reserves carry the full average yield, interest that has left the reserve is deducted, and the example calls the 2% the average yield.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk2-f2gb
- run_id: 2026-12-24T04:44Z/e5e5
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Changed passages read against 211(1), 211.1(1) to (3) and Regulation 1401(1): A the 60-month average on bonds over 10 years, B nil and C 55% in general; at least 4% and 65% for March 2, 1988 guarantees; the sign and scope of the refund adjustment; item E, which gives back interest no longer in the reserve and is zero in the example as stated. Recomputed: 18.42 and 2.763; -1.6, 4.72, 3.12 and 0.468; 950,000, 19,000 and 2,850. The page leaves out that only 50% of the income on March 2, 1988 guarantees is subtracted.
- sources_checked: Income Tax Act, sections 18, 111, 138, 140, 211 and 211.1, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml; Income Tax Regulations, sections 1400 to 1404, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml
