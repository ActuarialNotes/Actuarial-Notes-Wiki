---
verification:
  status: stale
  confidence: null
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2ret-b
  content_hash: sha256:ab73dc3370db24138776b552f445a3b570f9326e484b085ee568071a5cad4e1d
  sources:
    - "Ontario, Employment Standards Act, 2000, sections 44, 51, 57 to 61, 64 and 65, sha256:778af7afb2a5795741241465362d85cb2180d20c2967ae860f03999968f6e5ac — https://www.ontario.ca/laws/docs/00e41_e.doc"
    - "Ontario, O. Reg. 288/01, sections 3 and 9, sha256:c579ad78be8c61e4e47819dbc2ec2a2fed20566270cf3ba37a57efdcf355ca91 — https://www.ontario.ca/laws/docs/010288_e.doc"
    - "Ontario, O. Reg. 286/01 (Benefit Plans), section 2(1), sha256:2a590a9d8c3d7dc31597322dcdd29ad7ecf2b0ffbfb46aadaaf07d5b2fa2cde7 — https://www.ontario.ca/laws/docs/010286_e.doc"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Employment Standards Legislation.md
---

**Employment Standards Legislation** is the law that sets the minimum terms of employment in a jurisdiction, such as pay, hours, leaves, notice of termination and severance pay. A contract can give more than the minimum, but an employee can't agree to less. Each province has its own act. Federally regulated employers are under the *Canada Labour Code*.

These laws don't require an employer to offer a pension. They do affect an existing plan during leaves, at termination and in how it treats groups of employees. The rules below are from Ontario's *Employment Standards Act, 2000*.

## Benefits during a leave

During a protected leave such as a parental leave, the employee keeps taking part in the pension plan and in life, health and similar benefit plans. The employer must keep paying its contributions, unless the employee gives written notice that he or she won't pay the employee's share.

## Notice of termination

An employer must give written notice, or pay in lieu of it. The notice grows with service, from one week in the first year to eight weeks after eight years. Larger group layoffs need longer notice: 8 weeks for 50 to 199 employees, 12 weeks for 200 to 499 and 16 weeks for 500 or more.

The employer must also continue its benefit plan contributions for the notice period, even if it pays the wages as a lump sum. For a pension plan this can mean one more period of accrual.

## Severance pay

Severance pay is separate from notice. An employee with at least five years of service gets it if the employer's payroll is at least $\$2.5$ million, or if 50 or more employees lose their jobs within six months because part of the business closes. It is

> $$S = W \times \min\!\left(Y + \frac{m}{12},\ 26\right)$$

- $W$ is regular pay for a regular week.
- $Y$ is completed years of service, and $m$ is the completed months in the last part year.

If the employer doesn't give the required notice, service is counted as if the employee had stayed until the notice would have ended. Pay in lieu of notice can therefore add to severance pay.

> [!example]- What minimum notice and severance does this employee get? {Example}
> An Ontario employee is let go after exactly 11 years and 6 months of service. Regular pay is $\$1{,}200$ a week, and the employer's payroll is $\$9$ million. It isn't a mass layoff.
>
> > [!answer]-
> > - Notice is eight weeks, or $8 \times 1{,}200 = \$9{,}600$ in lieu.
> > - If the notice is paid in lieu, eight more weeks count as service, which is one more completed month. Severance pay is $1{,}200 \times (11 + 7/12) = \$13{,}900$. The employer also makes its pension contributions for the eight weeks.
> > - If the notice was worked, and the 11 years and 6 months include it, severance pay is $1{,}200 \times 11.5 = \$13{,}800$.

An employee who leaves with an actuarially unreduced pension can lose severance pay for the service counted in that pension.

## Equal treatment in benefit plans

An employer's benefit plans can't treat employees differently because of age, sex or marital status, unless a regulation allows it. The regulation on benefit plans allows, for example, a pension plan to use different employer contributions for men and women where actuaries need them to give equal pensions. [[Human Rights Legislation]] adds a wider ban on discrimination.

> [!trap] Ending pension contributions on the last day of work
> Paying the notice as a lump sum lets the employee leave at once, but it doesn't end the employer's benefit plan contributions. They are owed to the end of the notice period that the act requires.
