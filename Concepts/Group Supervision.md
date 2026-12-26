---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-26
  last_checked_by: agent:validate-agent
  content_hash: sha256:01d013c67fa3d86081947f64fd4efea9ae6311910319059ced0ea468a12c0e11
  sources:
    - "IAIS, Insurance Core Principles and ComFrame (December 2024), ICP 23 and ComFrame 23.0.a-b, PDF pp. 355-362; ICP 16.1.7-16.1.8, PDF p. 188; ICP 17.2.12 and 17.11.47, PDF pp. 235, 264; ComFrame 9.2.b.3-6, PDF p. 106; ICP 25.4-25.6, PDF pp. 379-380; sha256:a380ef874c62e97932f4151abbb1b4f60623cb8b4171bf3769b2fcdbd32547f9 — https://www.iais.org/uploads/2025/06/IAIS-ICPs-and-ComFrame-December-2024.pdf"
    - "SOA, Fundamentals of Actuarial Practice (FAP) Descriptions and Objectives (2020), p. 15; sha256:e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Group Supervision.md
---

**Group Supervision** is the supervision of an insurance group as a whole, in addition to the supervision of each insurer in it. It looks at the risks that come from belonging to a group. The International Association of Insurance Supervisors (IAIS) covers it in Insurance Core Principle (ICP) 23, where it is called group-wide supervision.

The IAIS describes several such risks. Three of them are:

- **Double counting of capital.** The same money can count as capital in both a parent and its subsidiary, which overstates the group's capital. The IAIS calls this **double gearing**.
- **Contagion.** Trouble in one company can spread to others through loans, guarantees, reinsurance or reputation.
- **Non-regulated companies.** The activities of a company that no supervisor regulates can affect the insurers in the same group.

> [!example]- How much capital does this group really have? {Example}
> A parent raises $\$100$ million from shareholders and uses $\$60$ million of it to buy all the shares of a new insurance subsidiary. Neither has any other capital.
>
> > [!answer]-
> > - The parent reports capital of $\$100$ million, and the subsidiary reports $\$60$ million.
> > - Adding them gives $\$160$ million, but only $\$100$ million came from outside the group.
> > - The parent's $\$60$ million investment in the subsidiary has to be removed, which leaves $\$100$ million.

## Supervisors of a group

A group often operates in several countries, each with its own supervisor. One is the **group-wide supervisor**. In cooperation with the other involved supervisors, it identifies the insurance group and determines which companies the group supervision covers. If they can't agree in time, the group-wide supervisor has the final responsibility for that decision.

The supervisors can set up a **supervisory college** to share information and coordinate their work.

## Internationally active insurance groups

The IAIS has further standards, called ComFrame, for internationally active insurance groups (IAIGs). A group is an IAIG if it meets both criteria:

| Criterion | Test |
| :--- | :--- |
| Internationally active | Premiums are written in at least three jurisdictions, and at least 10% of gross written premiums come from outside the home jurisdiction |
| Size, on a three-year average | Total assets of at least US$\$50$ billion, or gross written premiums of at least US$\$10$ billion |

In limited circumstances the group-wide supervisor can decide otherwise. For example, it can treat a group as an IAIG when a merger is expected to bring it within the criteria soon.

> [!example]- Is this group an IAIG? {Example}
> It writes in five jurisdictions. Its gross written premiums are US$\$12$ billion, both this year and as a three-year average. This year US$\$0.9$ billion of them are from outside its home jurisdiction. Its assets average US$\$40$ billion over three years.
>
> > [!answer]-
> > - It meets the size criterion on premiums, since $12 \ge 10$. Assets of 40 don't matter, because either test is enough.
> > - The share from outside is $0.9/12 = 7.5\%$, below 10%.
> > - It isn't internationally active, so it doesn't meet both criteria and isn't an IAIG under them.
