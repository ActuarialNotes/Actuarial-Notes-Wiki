---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret-b
  content_hash: sha256:06c48b3285189f2d993b7be1bf74d003d7800b1d63ac09597b57dd1782d14192
  sources:
    - "2020 Agreement Respecting Multi-Jurisdictional Pension Plans (Ontario Gazette, vol. 153, issue 24), ss. 3, 5, 6, 8, 9, 10, 13, 19 and Schedule B, sha256:4396347be889ed09c5f392581ac7243f8c7bec565961159d6d5239b1b92c8daf — https://www.ontario.ca/document/ontario-gazette-volume-153-issue-24-june-13-2020/government-notices-aeu-o"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Agreement Respecting Multi-Jurisdictional Pension Plans.md
---

The **Agreement Respecting Multi-Jurisdictional Pension Plans** is a contract among Canadian governments that sets which [[Pension Regulator|pension regulator]] supervises a pension plan with members in more than one jurisdiction, and which law applies to each part of the plan. The current version, the 2020 Agreement, took effect on July 1, 2020 for Alberta, British Columbia, New Brunswick, Nova Scotia, Ontario, Québec, Saskatchewan and the federal government. Manitoba and Newfoundland and Labrador joined on July 1, 2023.

Without an agreement, a plan with members in five provinces would have to register, file reports and fund under five laws at once.

## The major authority

The **major authority** is the one regulator that supervises the plan. It is the authority of the jurisdiction with the most active members (section 3(2)). The regulators of the other jurisdictions are minor authorities.

- If two jurisdictions tie, the major authority is the one whose main office is closest to the plan administrator's main office.
- The count comes from the plan's most recent information return.

> [!example]- Which regulator supervises this plan? {Example}
> A plan has 900 active members in Ontario, 700 in Alberta, 400 in Québec and 1,100 retired members in Nova Scotia.
>
> > [!answer]-
> > - Only active members count, so Nova Scotia's retired members have no weight.
> > - Ontario has the most active members, 900 of 2,000. It doesn't need more than half.
> > - Ontario's regulator is the major authority. Alberta and Québec are minor authorities.

## Which law applies

Section 6(1) divides the rules in two.

| Matter | Law that applies |
|:--|:--|
| Matters listed in Schedule B, such as registration, the administrator's duties, funding and investments | The major authority's law, for the whole plan |
| Everything else, which is mostly what each member is entitled to, such as [[Vesting\|vesting]], [[Portability\|portability]] and [[Death Benefit\|death benefits]] | The law of each member's own jurisdiction |

> [!example]- Which law decides each question for the Alberta member of this plan? {Example}
> The plan above is supervised by Ontario. An Alberta member leaves. The administrator must decide how fast a solvency deficiency is paid off, and what the member's spouse may waive.
>
> > [!answer]-
> > - The payment of a deficiency is a funding matter in Schedule B. Ontario's rules apply to the whole fund, including the share that belongs to Alberta members.
> > - The spouse's rights are a benefit matter. Alberta's rules apply to this member, and Ontario's to the Ontario members.

## Dividing the assets

When part of the plan leaves, section 13 allocates the assets among the jurisdictions first, and only then among members by each jurisdiction's own law. This happens on a wind-up, a transfer to another plan, an employer's withdrawal or a payment of surplus to the employer (section 10). The assets are assigned in this order:

1. Contributions, with interest.
2. Pensions in payment and deferred vested pensions.
3. Other benefits.
4. What is left.

A plan that provides only defined contribution benefits doesn't need this step, because each account already belongs to a member.

## When the major authority changes

The regulator can change as members move. The major authority loses its role when its jurisdiction has fewer active members than another for the third fiscal year in a row, has less than 75% of another's number, or has none left while another has some (section 5). The regulator where the most active members work then takes over, if it is subject to the agreement. The plan keeps the old funding rules until its next valuation report is due, and has five years to bring investments into line with the new law (section 8). The [[Pension Benefits Guarantee Fund]] still covers only Ontario benefits, whichever regulator is in charge (section 9).

> [!trap] Applying the major authority's law to everything
> The major authority's law governs the plan's funding and administration. A member's benefit entitlements still follow the law of the member's own jurisdiction.
