---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:7d85c109c4ef86c03f8812f4d77f131be14611ee0026ae17547acf7de8531be4
  sources:
    - "Ontario, R.R.O. 1990, Regulation 909, ss. 6.2, 14(10), 16.1, 18, 37, 76(4), 77 and 78(6), sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc"
    - "Pension Benefits Standards Act, 1985 (Canada), ss. 10.1 and 12(4), sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Pension Regulatory Filings.md
---

**Pension Regulatory Filings** are the documents a pension plan's administrator must send to the [[Pension Regulator|pension regulator]] to show that the plan is registered, funded, invested and run as the law requires. A late or missing filing is itself a breach, and regulators can charge penalties for it.

These are the main filings for an Ontario [[Defined Benefit Plan|defined benefit plan]], with the federal deadline beside each. The section numbers are Regulation 909's.

| Filing | Ontario deadline | Federal deadline (PBSA, section 12) |
|:--|:--|:--|
| [[Annual Information Return\|Annual information return]] (section 18) | Nine months after the plan's year-end | Six months |
| [[Actuarial Valuation Report\|Actuarial valuation report]] with its summary (sections 14 and 16.1) | Nine months after the valuation date | Six months after the plan year-end |
| Financial statements (section 76) | Six months after the year-end | Six months |
| Investment information summary, Form 8 (section 77) | Six months after the year-end | None by that name |
| Guarantee Fund assessment certificate (sections 18(7) and 37) | Assessment due nine months after the year-end | No such fund |
| Plan amendments and investment policy changes | Investment policy changes within 60 days (section 78) | Amendments within 60 days |

> [!example]- What must this plan file, and by when? {Example}
> An Ontario defined benefit plan has a December 31 year-end. Its last valuation was at December 31, 2023, with a solvency ratio of 91%. List its main filings about the year 2026.
>
> > [!answer]-
> > - The ratio was above 85%, so the next valuation can wait the full three years. It is at December 31, 2026, and the report is due by September 30, 2027.
> > - The financial statements and the investment information summary are due by June 30, 2027.
> > - The annual information return and the Guarantee Fund assessment are due by September 30, 2027.

## Contributions and the trustee

In Ontario the administrator also gives the fund's trustee a **summary of contributions** (Form 7) that sets out the amounts expected for the year. It is due within 60 days of the start of each year after the first, and within 60 days of any change (Regulation 909, section 6.2). It isn't filed with the regulator. If a contribution isn't paid when due, the regulator must be told.

Employers send members' contributions within 30 days after the month they were deducted.

> [!trap] Counting every deadline from the year-end
> The valuation report's deadline runs from the valuation date and comes around every three years, or every year for a plan with solvency concerns. The return, the statements and the investment summary come every year.
