---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:9416787f01123d448af872310aaac6649e2bfe62dffced09a6a8b872ffd01445
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/ORSA.md
---

![[Media/Figures/ORSA.svg|340]]

The **Own Risk and Solvency Assessment (ORSA)** is an insurer's own forward-looking assessment of the risks it faces and the capital it needs to support them. [[OSFI]]'s guideline requires every federally regulated insurer to conduct one at least annually, own it at the board level, and use it to set its [[Internal Target Capital Ratio|internal target capital ratio]].

The five elements OSFI expects of an ORSA are:

1. Comprehensive identification and assessment of all material risks.
2. A link between risk and capital needs.
3. The internal target derived from that link.
4. Board and senior management oversight, including challenge.
5. Monitoring and reporting through the year, not once annually.

The question an ORSA answers is whether the standardised [[MCT]] captures this insurer's risks. Where it does not, the insurer must hold capital beyond what the formula requires, and the ORSA is where that judgement is made and documented. Examples are an unusual catastrophe concentration, an unproven new line, a reinsurance programme with counterparty concentration and an aggressive growth plan.

An ORSA is forward-looking over the business planning horizon. It considers the risks of the plan the insurer intends to execute as well as the balance sheet it has now, so a growth plan, a new product or an acquisition belongs in it before it is done.

> [!example]- What should this insurer's ORSA identify beyond the MCT calculation? {Example}
> An insurer writes $\$600$ million of premium: $70\%$ personal auto in one province and $30\%$ commercial property. It buys $80\%$ of its catastrophe reinsurance from a single reinsurer and plans to enter cyber liability next year. Its MCT ratio is $172\%$ against a $150\%$ supervisory target.
>
> > [!answer]-
> > - Jurisdictional concentration: $70\%$ of the book depends on one province's [[Rate Regulation|rate regime]] and [[Automobile Insurance Reform|reform]] politics. The MCT charges for line-of-business mix, not for the book being under one legislature ([[Concentration Risk|concentration risk]]).
> > - Reinsurer concentration: $80\%$ of catastrophe protection from one counterparty fails in exactly the scenario it is for. The [[Credit Risk Margin|credit risk margin]] applies the same factor regardless of concentration, so this is an ORSA judgement, and probably a limit.
> > - A new line with no experience: cyber has no credible internal data, correlated losses and rapidly changing exposure. This is the "rapid growth into an unfamiliar line" pattern in [[PACICC]]'s failure research, and it warrants explicit capital above the formula.
> > - Correlation between them: a cyber event, a catastrophe and a rate freeze are individually modest and jointly severe. The [[Diversification Credit|diversification credit]] assumes they diversify, and the ORSA should test whether they do.
> > - An internal target that merely matches the $150\%$ supervisory target would be indefensible here. A target in the region of $190$–$200\%$, derived from scenarios covering these four risks, is what the analysis supports, and the board should be shown the derivation.

## ORSA and the FCT

The ORSA determines how much capital is needed and sets the internal target. The [[FCT]] tests whether the insurer's condition holds up under specified adverse scenarios. The ORSA is management's process and the FCT is the [[Appointed Actuary|appointed actuary]]'s report, so the two overlap in content and differ in ownership.

## ORSA in the United States

In the United States, the ORSA is required by the NAIC's [Risk Management and Own Risk and Solvency Assessment Model Act](https://content.naic.org/sites/default/files/model-law-505.pdf) (#505), as each state enacts it. An insurer must maintain a risk management framework and conduct an ORSA at least annually, and again whenever its risk profile changes significantly. The assessment covers the material and relevant risks of the current business plan and whether capital is sufficient to support them.

- **ORSA Summary Report**: a confidential high-level summary of the ORSA, prepared consistently with the NAIC's ORSA Guidance Manual. The insurer files it when the commissioner asks, no more than once a year. The chief risk officer, or the executive responsible for [[Enterprise Risk Management|enterprise risk management]], signs it and attests that a copy went to the board or its committee.
- **Lead state**: an insurer in a group files the report with its own commissioner, asked or not, if that commissioner is the group's lead state commissioner.
- **Exemption**: an insurer is exempt if its own annual direct written and unaffiliated assumed premium is under $\$500$ million and its group's is under $\$1$ billion. Premium reinsured with the Federal Crop Insurance Corporation and the Federal Flood Program is left out of both.
- **Confidentiality**: the report is privileged and is not open to public records requests, subpoena, or discovery in a private civil action. The commissioner may use it in regulatory or legal action, and may share it with other regulators and the NAIC if they agree in writing to keep it confidential.

If the insurer is under its limit and its group is not, the report must cover every insurer in the group. If the group is under its limit and the insurer is not, the report need only cover that insurer. The commissioner may still require an ORSA from an exempt insurer, for example one at the company action level of [[Risk-Based Capital|risk-based capital]] or in hazardous financial condition.

> [!example]- Must these two insurers conduct an ORSA under the model act? {Example}
> Insurer A writes $\$300$ million a year and its group writes $\$1.4$ billion. Insurer B writes $\$450$ million and its group writes $\$800$ million. Neither commissioner has made an exception.
>
> > [!answer]-
> > - Insurer A must. It is under $\$500$ million, but its group is over $\$1$ billion, and both limits have to be met. The report covers every insurer in the group.
> > - Insurer B is exempt, since it is under both limits.

## ORSA as principles-based regulation

The ORSA is the clearest expression of [[Principles-Based Regulation|principles-based regulation]]. OSFI does not prescribe the risks, the methods or the target. It requires the insurer to do the work, defend it and act on it.

> [!trap] An internal target that nothing uses
> An ORSA whose internal target is not reflected in capital management, pricing, reinsurance buying and the dividend policy has failed. OSFI's reviews focus as much on use as on content.
