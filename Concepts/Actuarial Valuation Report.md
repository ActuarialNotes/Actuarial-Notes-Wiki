---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:9de04ce7ca05df3064945f95f09694a2a99d37f678a48528c7a367d62680b48a
  sources:
    - "CIA, Standards of Practice (revised April 1, 2026), 1710.04, 3260, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/publications/226011e/"
    - "Ontario, R.R.O. 1990, Regulation 909, ss. 14 and 16.1, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Actuarial Valuation Report.md
---

An **Actuarial Valuation Report** is the document in which an actuary sets out a pension plan's financial position at a date and the contributions required until the next valuation. In Canada it is filed with the [[Pension Regulator|pension regulator]] and the [[Canada Revenue Agency]], and it is the legal basis for the employer's contributions.

A funding report normally contains these parts:

1. The purpose of the report, the calculation date and the terms of the engagement.
2. The membership data, with the tests made on it.
3. The plan's provisions and any amendments.
4. The [[Going-Concern Valuation|going-concern]] result, with its assumptions, cost method and [[Actuarial Gain and Loss|gains and losses]] since the last report.
5. The [[Solvency Valuation|solvency]] and [[Hypothetical Wind-Up Valuation|hypothetical wind-up]] results, with the [[Solvency Valuation#Incremental cost|incremental cost]].
6. The [[Sensitivity Analysis|sensitivity]] of the results, and [[Plausible Adverse Scenario|plausible adverse scenarios]].
7. The required contributions until the next valuation, and the date of that valuation.
8. The actuary's opinions.

The report must give enough detail for another actuary to judge whether the work is reasonable (CIA Standards of Practice, paragraph 3260.17).

## The four opinions

Paragraph 3260.15 of the Standards asks for four statements, in this order and in one place:

1. The membership data are sufficient and reliable for the purpose.
2. The assumptions are appropriate for the purpose.
3. The methods are appropriate for the purpose.
4. The report was prepared in accordance with accepted actuarial practice in Canada.

An actuary who can't give one of them must change the wording to say so.

> [!example]- How should the actuary word the opinion when the data are incomplete? {Example}
> The administrator can't supply service records for 3% of the members of an acquired group. The actuary has estimated them from hire dates.
>
> > [!answer]-
> > - The report describes the gap, how it was filled and the possible effect on the liability.
> > - If the effect is small, the data can still be sufficient and reliable for the purpose. The actuary gives the usual opinion after the disclosure.
> > - If it could change the required contributions, the actuary qualifies the first opinion and says which results depend on it.
> > - Silence isn't an option, because the regulator and the members rely on the figures.

## How often

A full valuation is due at least every three years in Ontario. It is due after one year if the solvency ratio is below 85% (Regulation 909, section 14). The federal Superintendent sets how often federal plans file. A report is also needed when an [[Plan Amendment|amendment]] changes the contributions or the plan's deficits.

> [!example]- When is the next valuation due? {Example}
> An Ontario plan's valuation at January 1, 2026 shows solvency assets of $\$41$ million and solvency liabilities of $\$50$ million.
>
> > [!answer]-
> > - The solvency ratio is $41/50 = 82\%$, which is below 85%.
> > - The next valuation date must be within one year, by January 1, 2027.
> > - The report on the 2026 valuation itself is due nine months after its date, by October 1, 2026.

## Actuarial information summary

The **actuarial information summary** (AIS) is a short form that repeats the report's main figures in a fixed layout, such as the liabilities, assets, discount rate, mortality table and contributions. The regulator uses it to screen plans and to compare them. In Ontario it goes with every filed report, and the actuary who signs the report signs it too (Regulation 909, section 16.1).

Because the form and the report cover the same valuation, a difference between them is one of the first things a regulator will ask about.

> [!trap] Quoting an old report as today's position
> The report speaks at its calculation date. An actuary who learns afterwards of something that makes it wrong must withdraw or amend it (paragraph 1710.04). An ordinary market change since that date is reported in the next valuation.
