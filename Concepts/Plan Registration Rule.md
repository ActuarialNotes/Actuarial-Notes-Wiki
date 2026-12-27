---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:1ea7712b6d2e5a54c7079978922005cea3288264429c43fab98cfe157c5186e2
  sources:
    - "Justice Canada, Income Tax Act, 147.1(2)-(3), (11)-(13), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
    - "Justice Canada, Income Tax Regulations, 8502, 8514, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Plan Registration Rule.md
---

A **Plan Registration Rule** is a condition a pension plan must meet to be accepted, and stay accepted, by the Minister of National Revenue as a [[Registered Pension Plan|registered pension plan]]. Registration is what gives a plan its tax treatment.

The conditions fall into groups:

| Condition | What it requires |
| :--- | :--- |
| Primary purpose | The plan's main purpose is to pay employees periodic pensions after retirement until death |
| Contributions | Only permitted ones: member contributions, employer contributions under a defined contribution provision, eligible contributions to a defined benefit provision, and permitted transfers |
| Benefits | Only [[Permissible Benefit\|permissible benefits]] |
| Payments out | Only [[Permissible Distribution\|permissible distributions]] |
| Start of pension | No later than the end of the year in which the member turns 71, with limited exceptions |
| Assignment | A member's rights can't be assigned, charged or given as security |
| Assets | Held in a [[Permissible Funding Arrangement\|permissible funding arrangement]], with no prohibited investments and limited borrowing |

> [!example]- Does this arrangement meet the primary purpose test? {Example}
> A one-person company sets up a plan for its owner, who has just left a job elsewhere. The company has little business and pays the owner a small salary. The owner wants to move a large commuted value from the old plan into the new one.
>
> > [!answer]-
> > - The plan's main purpose appears to be to receive the transfer, not to provide a pension for work done for the company.
> > - The Canada Revenue Agency looks for a real employment relationship and pay in line with the pension.
> > - It can refuse registration, or revoke it from the day the plan was registered. The transfer would then be taxed as income.

## Applying

The administrator files form T510 with certified copies of the plan text, the funding documents and any related agreements. If a province requires registration, that application must have been made too.

- The registration takes effect on the later of January 1 of the year of application and the day the plan began.
- The plan is treated as registered while a complete application is being reviewed. An incomplete one is returned and doesn't count.

> [!example]- When is this plan's registration effective? {Example}
> A plan began on October 1, 2025. The complete application was made on February 10, 2026.
>
> > [!answer]-
> > - January 1, 2026 is the first day of the year of application, and it is later than October 1, 2025.
> > - Registration is effective from January 1, 2026. Contributions in the last three months of 2025 don't get the treatment of a registered plan.
> > - An application by December 31, 2025 would have covered them.

Amendments go in on form T920 within 60 days. A plan amended to break a condition is at risk even if the amendment is never used.

## Losing registration

A plan becomes revocable if it stops meeting the conditions, isn't run according to its terms, or gives a member too large a [[Pension Adjustment|pension adjustment]]. Failing to file a return or a valuation report can also lead to it. The steps are:

1. The Minister sends the administrator a notice of intent to revoke.
2. After 30 days the Minister can send a notice of revocation with the effective date.
3. The administrator can appeal to the Federal Court of Appeal.

Once revoked, the plan is no longer a registered pension plan. It generally becomes a [[Retirement Compensation Arrangement|retirement compensation arrangement]], so a refundable tax applies.

> [!trap] Relying on the plan text alone
> A plan can meet every condition on paper and still be revoked for how it is run, such as paying a benefit the text doesn't provide.
