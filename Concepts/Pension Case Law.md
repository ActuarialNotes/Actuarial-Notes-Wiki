---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2ret-b
  content_hash: sha256:56b67e65e87c7e5d4fefca7c2e4588537c2d2837eb42dd8b6e890dc47dc0fc5e
  sources:
    - "Osgoode Hall Law School, Buschau v Rogers Communication, sha256:8be1de210076cc4b000ddde28087f0aaddacd99025a298734192088c5bed0549 — https://yorku.ca/osgoode/thecourt/2007/01/15/buschau-v-rogers-communication"
    - "Surplus Distribution on the Partial Wind-Up of a Pension Plan (Mondaq), on Monsanto, 2004 SCC 54, sha256:394f599890786c160a846b8c8f6078aba2a824190faeb2d942c6b9965bf16b4f — https://www.mondaq.com/canada/workforce-management/27835/surplus-distribution-on-the-partial-wind-up-of-a-pension-plan"
    - "Supreme Court of Canada, docket 29586, Monsanto, summary of the case, sha256:8b22fb3b76cf0c88b564b8457baa923e729ab4dc215a3eee77d11169aa3223be — https://www.scc-csc.ca/cases-dossiers/search-recherche/29586"
    - "Burke v. Hudson's Bay Co., 2010 SCC 34, judgment as reproduced in a court book of authorities (paragraphs 27 to 29 on Nolan v. Kerry), sha256:0ffb777779fd23c397ff3f6f28315269c60a2ff1c92d9d91788769d47f13360c — https://kmlaw.ca/wp-content/uploads/2021/07/Book-of-Authorities.pdf"
    - "Supreme Court of Canada, docket 32205, Nolan v. Kerry (Canada) Inc., summary and result, sha256:82801e1ecf06b23253bc0603a938d900f4e886cb92a190fa87546e3d62c39480 — https://www.scc-csc.ca/cases-dossiers/search-recherche/32205"
    - "Sun Indalex Finance, LLC v. United Steelworkers, 2013 SCC 6, judgment as reproduced in a court book of authorities, sha256:3ca6a37e38a34634142dde0338b55d5d91c189cda493f6435d06a7748d2486b3 — https://rsmcanada.com/content/dam/rsm/restructuring/vonc/book-of-authorities-fsco-aug-25-tab-10.pdf"
    - "Ecojustice, Legal Backgrounder: Duties of pension funds re climate risk (2021), which cites the opinion page by page, sha256:3e016666bca8c1c247340a5797cd1a8ee11a067de8c13926b8c5af057f73882a — https://ecojustice.ca/wp-content/uploads/2021/10/Appendix-2-2021-09-20-Legal-Backgrounder-Duties-of-pension-funds-re-climate-risk.pdf"
    - "Law Times, Pension fund trustees obligated to consider climate change risk (June 4, 2021), sha256:eebf64248d350fe52641d5cb795ecc2437a5c5bdd211c76210385690d2b81369 — https://www.lawtimesnews.com/news/general/pension-fund-trustees-obligated-to-consider-climate-change-risk-lawyer/356834"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Pension Case Law.md
---

**Pension Case Law** is the body of court decisions that interpret pension plans, pension trusts and pension statutes. Courts fill the gaps where the documents or the statute are silent, and their rulings bind later cases on the same point.

| Case | Question | Result |
|:--|:--|:--|
| *Schmidt v. Air Products* (1994) | Who owns surplus in a pension trust? | [[Trust Law]] applies, so the trust's terms decide |
| *Monsanto v. Ontario* (2004) | Must surplus be distributed on a partial wind-up? | Yes, under Ontario's act |
| *Buschau v. Rogers* (2006) | Can members end the trust themselves? | No, termination follows the plan and the pension statute |
| *Nolan v. Kerry* (2009) | Can the fund pay plan expenses and support contribution holidays? | Yes, where the plan's documents allow it |
| *Burke v. Hudson's Bay* (2010) | Does a sold division's staff get a share of surplus? | No, the original plan could keep it |
| *Sun Indalex v. United Steelworkers* (2013) | How do pension claims rank in a restructuring? | Behind the court-ordered loan |

The Supreme Court of Canada decided all six.

## Monsanto

Monsanto closed a plant and ended the jobs of 146 members of its Ontario plan. The plan was partly wound up, with a surplus of about $\$19.1$ million in the whole plan and about $\$3.1$ million for the affected members. The company said that the surplus could stay in the ongoing plan until the plan ended completely.

The Court held that members affected by a partial wind-up have the same rights as they would on a full one, so their share of the surplus had to be distributed at that time. It didn't decide who owned it. That still depends on [[Surplus Ownership|the plan's documents and the law]]. Ontario has since stopped allowing [[Plan Termination|partial wind-ups]] of ordinary pension benefits.

## Indalex

Indalex administered its own two underfunded plans. It got protection from its creditors under the [[Insolvency Legislation|CCAA]] and then a new loan, which the court ranked ahead of all other claims. The business was sold, and too little was left for the plans.

- **Deemed trust.** For the plan that was being wound up, Ontario's [[Trust Law#Deemed trusts|deemed trust]] covered the whole wind-up deficiency. It didn't cover the plan that hadn't been wound up.
- **Priority.** The lender still came first. The court made the order under a federal statute, and that overrides a conflicting provincial one.
- **Conflict.** Indalex breached its [[Fiduciary Duty|fiduciary duty]] as administrator. It should have dealt with the conflict when it sought the loan, so that members could be represented. Asking for creditor protection wasn't a breach by itself.
- **Remedy.** The majority didn't let members recover ahead of the lender because of that breach.

> [!example]- What should an employer in Indalex's position do differently? {Example}
> A company administers its own underfunded pension plan. It needs a rescue loan within days, and the lender wants to rank first.
>
> > [!answer]-
> > - Seek court protection. That step is the company's own business decision.
> > - Tell the court and the members about the conflict before asking for the loan to rank first, or at the first hearing after an urgent order.
> > - Ask for representative counsel for the members, or for another administrator.
> > - Keep a record of the options considered, including any that would protect the pension claims.

## Legal opinions on climate risk

A legal opinion isn't law, but it guides administrators until a court rules. In 2021 a lawyer at McCarthy Tétrault advised that Canadian pension fiduciaries must consider [[Climate Risk|climate-related financial risk]] where it is material to the fund. The reasons rest on the duties of prudence and even-handedness. The advice covers four steps:

- identify the risk and decide how it affects the fund
- address it in the [[Investment Policy Statement|investment policy]]
- record the decisions made
- tell members about them.

It doesn't tell a fund to sell any particular investment.

> [!trap] Quoting a case beyond its facts
> *Monsanto* doesn't say that members own surplus, and *Indalex* doesn't say that every pension deficit is covered by a deemed trust. Check the plan's documents and the current statute, since a legislature can change the rule after a judgment.
