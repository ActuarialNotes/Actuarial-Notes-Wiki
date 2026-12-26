---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:9667443a1a5e8ecc58835e50732732ac7a4141a6a0b18a81e464067f8088de09
  sources:
    - "IAS 1, paragraphs 10, 38, 49 and 50, and IAS 19, paragraph 147, as adopted in Commission Regulation (EU) 2023/1803, sha256:277e50295f33dee5ca91bf71bb735764145f3d8c613f270ad02ac80d4c10d57c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
    - "Ontario Regulation 909 under the Pension Benefits Act, section 76, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/regulation/900909"
    - "Canadian Institute of Actuaries, Standards of Practice (April 2026), subsections 1440 and 1520, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Audited Financial Statement.md
---

An **Audited Financial Statement** is a financial statement on which an independent auditor has given an opinion. Management prepares it. The auditor says whether it is prepared, in all material respects, in accordance with the accounting framework it claims to follow. Under IFRS a complete set of [[Financial Statements|financial statements]] has these parts:

| Statement | What it shows about a pension plan |
| :--- | :--- |
| Financial position ([[Balance Sheet\|balance sheet]]) | The net pension liability or asset |
| Profit or loss and other comprehensive income | Service cost and net interest, then remeasurements |
| Changes in equity | Accumulated remeasurements |
| Cash flows | Contributions paid |
| [[Notes to Financial Statements\|Notes]] | Reconciliations, assumptions, sensitivities, risks |

The set also includes figures for the previous year.

## The report around the statements

An **audited financial report**, such as a company's annual report, is the wider document that contains the audited statements and the auditor's report. It also has material that isn't part of the statements: management's review of the year, governance, and environmental reports. IFRS applies only to the financial statements, and the auditor's opinion is on them. The company must make clear which part of the document is which.

> [!example]- Which of these figures in an annual report are covered by the audit opinion? {Example}
> 1. The discount rate used for the pension obligation, in the notes.
> 2. Management's forecast of pension contributions over the next five years, in its review of the year.
> 3. The pension remeasurement in other comprehensive income.
> 4. A chart of the pension fund's carbon footprint in the environmental report.
>
> > [!answer]-
> > - Items 1 and 3 are covered, because the notes are part of the financial statements.
> > - Items 2 and 4 are outside the statements, so the opinion doesn't cover them.
> > - IAS 19 requires next year's expected contributions in the notes. That one figure is audited, and the longer forecast isn't.

## A pension plan's own statements

A pension plan has statements separate from its employer's. In Ontario, the plan's administrator files them within six months of the plan's year-end. They are a statement of net assets and a statement of changes in net assets, on the [[Accrual Accounting|accrual basis]], following the [[CPA Canada Handbook]]. An auditor's report is required if the plan has $\$10$ million or more in assets at market value, unless it provides only defined contribution benefits.

## Compared with the custodian's report

The **custodian** holds the plan's investments, and its report lists them with the transactions of the period. Both documents describe the same fund, but they answer different questions:

| | Custodian's report | Audited statements |
| :--- | :--- | :--- |
| Purpose | A record of what the custodian holds and has moved | A fair picture of the whole plan |
| Covers | Assets with that custodian | All the plan's assets and amounts payable |
| Contributions and benefits due but unpaid | Often left out | Included |
| Independent opinion on the plan | None | The auditor's |

An actuary starts from one and reconciles it to the other:

> $$\text{Net Assets} = \text{Custodian Total} + \text{Other Assets} + R - P$$

- $\text{Other Assets}$ are investments held elsewhere, such as a pooled fund or an insurance contract.
- $R$ and $P$ are the receivables and payables at the reporting date.

> [!example]- Do these two reports agree? {Example}
> The custodian's report shows $\$72.4$ million at December 31. The audited statements show net assets of $\$78.9$ million. The plan also holds a $\$7.0$ million insurance contract. The December contribution of $\$0.4$ million was received in January, and benefits of $\$0.9$ million were owed at year-end.
>
> > [!answer]-
> > - The custodian's figure adjusted is $72.4 + 7.0 + 0.4 - 0.9 = \$78.9$ million.
> > - It equals the audited figure, so the reports agree.
> > - The actuary uses $\$78.9$ million, provided that the $\$0.9$ million isn't also in the liabilities.

## Benefits still owed to former members

Some benefits remain after a member has left: a lump sum not yet paid, the part of a transfer held back because the plan is underfunded, or a pension for someone who can't be found. The statements show amounts already due as payables, and they reduce net assets. The rest stays in the pension obligation. The actuary has to know which treatment was used, so that each benefit is counted once.

## Using the auditor's work

An actuary may use audited statements as evidence for the asset data, but stays responsible for judging whether the data are sufficient and reliable. The [[Actuary and Auditor Relationship|Joint Policy Statement]] sets out how the two professionals communicate.

> [!trap] Reading a clean opinion as proof that the plan is healthy
> The opinion says that the statements follow the accounting framework. A badly underfunded plan can have a clean opinion.
