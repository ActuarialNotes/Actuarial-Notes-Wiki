---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:fa38dabd13a363896a5c2f8efe2e5ab3b1614585cd87b7c2422b64fd9b30ca55
  sources:
    - "Royal Swedish Academy of Sciences, Contract Theory, popular background to the 2016 prize, pp.1-3, sha256:4ee02febabf2253885e8c7ca6351dfa32fa5c71e1582bca8778d9ed11234e853 — https://www.nobelprize.org/uploads/2018/06/popular-economicsciences2016.pdf"
    - "Royal Swedish Academy of Sciences, Contract Theory, scientific background to the 2016 prize, pp.2-5, sha256:212c82b8be8d2fc6202923134021e13bcebc1329cbaf5313d947d0d6fa394695 — https://www.nobelprize.org/uploads/2018/06/advanced-economicsciences2016.pdf"
    - "OpenStax, Principles of Finance, section 2.4, sha256:0cfb208611359170c98c0b79155d37c58728f13b4a86f7fc204b46910bb54402 — https://openstax.org/books/principles-finance/pages/2-4-agency-issues-shareholders-and-corporate-boards"
    - "SOA CFE 101 March 2026 model solutions, pp.7 and 10-14, sha256:ba334cb2b0f659b9f3427d6d62ceeb7b1b7725d1bc1f1c51bae189a73f0a9617 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cfe101-solution.pdf"
    - "11 NYCRR 33.2(c), managing general agent defined, sha256:d42ddb4a1c3af623e6e53bf74b8fb919cd6c665c862ad2801aac26bdd5a12398 — https://www.law.cornell.edu/regulations/new-york/11-NYCRR-33.2"
    - "SOA CFE 101 curated past exam solutions, pp.127-132, sha256:48546a0b7e15397bbf5ba4fb3ff75ca216438fe489e42b285ae2b386311a6ff1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Agency Theory.md
---

**Agency Theory** is the study of relationships in which one party, the **agent**, acts for another, the **principal**, and may put its own interests first. The conflict between them is called an **agency problem**, or a principal-agent conflict.

An agency problem needs two things:

1. **Different interests.** The agent gains from something the principal doesn't want.
2. **Private information.** The principal can't fully see what the agent does or knows, so it can't simply order the right action.

> [!idea] The idea
> The agent usually responds to what it is paid for, so a badly designed reward can cause the problem it was meant to solve.

> [!example]- Which product does each bonus plan make the sales head promote? {Example}
> The sales head of a life insurer can push one of two products next year, but not both.
>
> | Product | Expected sales premium | Value of new business |
> | --- | ---: | ---: |
> | A | $\$10$ million | $\$0.5$ million |
> | B | $\$15$ million | $-\$0.3$ million |
>
> Plan 1 pays 1% of sales premium. Plan 2 pays 20% of the value of new business, if positive.
>
> > [!answer]-
> > - Plan 1 pays $\$100{,}000$ for A and $\$150{,}000$ for B, so the sales head promotes B.
> > - Plan 2 pays $\$100{,}000$ for A and nothing for B, so the sales head promotes A.
> > - Under plan 1 the owners lose $\$0.3$ million instead of gaining $\$0.5$ million, and also pay $\$50{,}000$ more in bonus.
> > - Plan 2 ties the bonus to what the owners want. It still needs a check on the assumptions behind the value of new business, because the sales head now gains if they are optimistic.

## Agency relationships at an insurer

| Principal | Agent | How interests can differ |
| --- | --- | --- |
| Shareholders | Management | Management can favour its own pay, or this year's results over long-term value |
| Creditors | Shareholders | Risky projects give shareholders the gains, while lenders share the losses |
| Insurer | Sales agent or broker | Commission rewards volume, or another insurer's product, more than good risks |
| Client | Sales agent or broker | A higher commission can steer the advice, or lead to a needless replacement |
| Insurer | Managing general agent | An agent that underwrites for the insurer but doesn't bear the losses can favour volume |

The third and fourth rows show that one intermediary can serve two principals at once.

## Hidden action and hidden information

The two kinds of private information lead to two different problems:

- **Hidden action** is [[Moral Hazard|moral hazard]]. The agent's behaviour after the contract is signed can't be seen. An agency may stop checking applications carefully.
- **Hidden information** is [[Adverse Selection|adverse selection]]. One party knows something before the contract is signed that the other doesn't. An agency may know that an applicant is a poor risk and not say so.

If the principal could see everything, it would pay for the right action directly. When it can't, the contract has to leave the agent with some of the result. That is why a policy has a deductible, and why a manager's bonus depends on profit. Sharing the result makes the agent bear risk, so the best contract trades incentive against the cost of that risk.

## Reducing agency problems

- **Align pay.** Reward value or risk-adjusted profit rather than volume, and set targets inside the [[Risk Appetite|risk appetite]].
- **Pay later.** Defer part of the bonus until the business has matured, or claw back commission when a policy lapses early.
- **Monitor.** Track lapses, loss ratios and complaints by agent, and audit files.
- **Set the terms.** Write the standards of service, training and disclosure into the agency agreement, and review it regularly.
- **Separate duties.** An independent [[Risk Management Function|risk function]], internal audit and a board that challenges management all check the agent on the owners' behalf. This is the work of [[Corporate Governance|corporate governance]].

> [!example]- What is wrong with this bonus, and how would you change it? {Example}
> A business unit's leaders earn a yearly bonus based only on sales growth. The unit sells long-term guarantees whose cost appears many years later.
>
> - Nothing in the bonus reflects risk, so the leaders gain by selling guarantees that are too cheap.
> - It is paid after one year, before the losses can show.
> - Base it on the value of new business or on [[Risk-Adjusted Performance|risk-adjusted return]], so a cheap guarantee lowers it.
> - Pay part of it after three years, reduced if experience is worse than priced.
> - Keep someone other than the leaders responsible for the assumptions.

> [!trap] Treating incentive pay as a complete cure
> Pay linked to a measure gives the agent a reason to manage the measure. Executives paid on embedded value have a reason to choose favourable assumptions, so the measure needs independent review.
