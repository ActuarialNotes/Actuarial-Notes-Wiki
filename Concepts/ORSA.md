---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-2014fb
  content_hash: sha256:8d93248fc9aa57d2e21ea573abc6d748f2c41e92e7d6b1d282834dfcbf4fbfe7
  sources:
    - "OSFI, Guideline E-19, Own Risk and Solvency Assessment (effective 2018), Parts I to V and Appendix, sha256:c4f175c23ddf1c7de821432b8b5693150a2f23964419726950864d4c1a74c2fe — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/own-risk-solvency-assessment"
    - "NAIC Model #505, Risk Management and Own Risk and Solvency Assessment Model Act (2012), Sections 2 to 8, sha256:d5df715f08b8061178f58fbf5d6aefd4b5993d845584455f0fa7eef492108798 — https://content.naic.org/sites/default/files/model-law-505.pdf"
    - "OSFI, Minimum Capital Test Guideline (2026), sections 4.1, 6.1 and 8.1, sha256:54961bf4bbd642853b759bbea2374d0ae56d34464a7c9563fb345391866649bb — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2026"
    - "PACICC, Why Insurers Fail: Mapping the road to ruin (2022), pp. 6 and 9, sha256:04f869322b7cdbf796390f54655b7fd571d949ec528655ac4fa10933290e6f9f — https://www.pacicc.ca/wp-content/uploads/Why-Insurers-Fail-Mapping-the-road-to-ruin-2022.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/ORSA.md
---

![[Media/Figures/ORSA.svg|340]]

The **Own Risk and Solvency Assessment (ORSA)** is an insurer's own forward-looking assessment of the risks it faces and the capital it needs to support them. [[OSFI]]'s [Guideline E-19](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/own-risk-solvency-assessment) expects every federally regulated insurer to conduct one regularly, document it in a report at least annually, and use it to set its [[Internal Target Capital Ratio|internal target capital ratio]].

Guideline E-19 expects an ORSA to contain at least five key elements:

1. **Comprehensive identification and assessment of risks**: all material risks, whether or not the regulatory capital formula captures them.
2. **Relating risk to capital**: the insurer works out its own capital needs and sets its internal target from them.
3. **Oversight**: senior management understands the insurer's risk exposures and reviews whether the methods used to quantify them are appropriate.
4. **Monitoring and reporting**: senior management gets regular reports on risks and capital, and the ORSA is documented in a report at least once a year, more often if circumstances warrant.
5. **Internal controls and objective review**: the insurer reviews its ORSA process regularly, and someone who wasn't responsible for the work reviews it periodically.

The question an ORSA answers is whether the standardised [[MCT]] captures this insurer's risks. Where it does not, the insurer decides, risk by risk, whether to hold capital for it, and the ORSA is where that judgement is made and documented. Examples are an unusual catastrophe concentration, an unproven new line, a reinsurance programme with counterparty concentration and an aggressive growth plan.

An ORSA is forward-looking over the business planning horizon. It considers the risks of the plan the insurer intends to execute as well as the balance sheet it has now, so a growth plan, a new product or an acquisition belongs in it before it is done.

> [!example]- What should this insurer's ORSA identify beyond the MCT calculation? {Example}
> An insurer writes $\$600$ million of premium: $70\%$ personal auto in one province and $30\%$ commercial property. It buys $80\%$ of its catastrophe reinsurance from a single reinsurer and plans to enter cyber liability next year. Its MCT ratio is $172\%$ against a $150\%$ supervisory target.
>
> > [!answer]-
> > - Jurisdictional concentration: $70\%$ of the book depends on one province's [[Rate Regulation|rate regime]] and [[Automobile Insurance Reform|reform]] politics. The MCT charges for line-of-business mix, not for the book being under one legislature ([[Concentration Risk|concentration risk]]).
> > - Reinsurer concentration: $80\%$ of catastrophe protection from one counterparty fails in exactly the scenario it is for. The [[Credit Risk Margin|credit risk margin]] applies the same factor regardless of concentration, so this is an ORSA judgement, and probably a limit.
> > - A new line with no experience: cyber has no credible internal data, correlated losses and rapidly changing exposure. Inappropriate diversification into new lines of business is one of the causes of insurer failure that [[PACICC]]'s [2022 report](https://www.pacicc.ca/wp-content/uploads/Why-Insurers-Fail-Mapping-the-road-to-ruin-2022.pdf) lists. The ORSA should decide how much capital to hold for the line.
> > - Correlation between them: a cyber event, a catastrophe and a rate freeze are individually modest and jointly severe. The MCT's [[Diversification Credit|diversification credit]] is only between insurance risk and the combined credit and market risk, so it says nothing about how these three interact. The ORSA should test them together.
> > - An internal target equal to the $150\%$ supervisory target would not do. OSFI expects it to exceed the supervisory target, and to be based on the insurer's own capital needs, tested with scenarios covering these four risks.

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
> An ORSA whose internal target is not reflected in capital management, pricing, reinsurance buying and the dividend policy has failed. OSFI expects the ORSA to support the insurer's management, governance and other decisions.
