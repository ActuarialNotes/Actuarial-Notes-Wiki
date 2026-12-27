---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us
  content_hash: sha256:77f19debaef8b4d29bf960b9f964601325b85c5ed8311e4342ae34778399c5e6
  sources:
    - "American Academy of Actuaries, P&C Practice Note 2025, PDF pages 15 and 149 to 150, sha256:299cb328818f8669014180a0e1c8543121996b2f9c94f83ea0d8f131d3afe4c3 — https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf"
    - "Insurance Companies Act (Canada), Department of Justice XML, ss. 2, 357 to 370, sha256:cbada01408adbdfa3a30b676e395f64f87ac7d5c9bd68ab7209b1eded9e077f1 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-11.8.xml"
    - "Insurance Companies Act (Canada), Department of Justice XML, ss. 2, 357, 360 and 363 to 370, sha256:cbada01408adbdfa3a30b676e395f64f87ac7d5c9bd68ab7209b1eded9e077f1 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-11.8.xml"
    - "OSFI, Guideline E-15, qualifications, professional development, and reporting, sha256:76fdab602dbe2d894fd6082ac55052a87b7f64aaed805d5992f9956311165323 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/appointed-actuary-legal-requirements-qualifications-peer-review-guideline-2023"
    - "CIA, Standards of Practice, 1520, 2230.25 to 2230.30, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Appointed Actuary.md
---

![[Media/Figures/Appointed_Actuary.svg|340]]

The **Appointed Actuary** (AA) is the actuary the directors of a federally regulated Canadian insurer appoint under the [[Insurance Companies Act]] to value the company's [[Insurance Contract Liabilities|policy liabilities]], report on its financial position and give the [[Statement of Actuarial Opinion]]. The role is statutory, with duties to the company, its directors and, in defined circumstances, [[OSFI]].

Under the [Act](https://laws-lois.justice.gc.ca/eng/acts/I-11.8/FullText.html), the Appointed Actuary's core duties are to:

1. Value the liabilities at year end in accordance with [[Accepted Actuarial Practice|accepted actuarial practice]] (s. 365), and state whether the annual statement presents the results fairly (s. 367).
2. Meet with the directors or their audit committee at least once a year to report on the company's financial position (s. 368). OSFI also expects a yearly report on its expected future financial condition, the [[FCT]] report ([Guideline E-15](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/appointed-actuary-legal-requirements-qualifications-peer-review-guideline-2023)).
3. Report matters with material adverse effects on financial condition in writing to the CEO and CFO, with a copy to the directors at once, and to OSFI if suitable action is not taken (s. 369). This is the [[Duty to Report|duty to report]].

The [[Appointed Actuary's Report]] filed with OSFI documents the valuation.

## Appointment and protections

Only the directors can remove the AA (s. 360). The company notifies OSFI of an appointment (s. 357) or a removal (s. 360), and an actuary who resigns or is removed must give the directors and OSFI a written statement of the reasons (s. 363).

The AA has a right of access to the records needed for the work (s. 366), and is not liable in a civil action for a report of adverse matters made in good faith (s. 370).

The actuary must be a Fellow of the [[Canadian Institute of Actuaries (CIA)]] (s. 2). OSFI also expects three years of Canadian experience in the last six, at least one of them valuing Canadian liabilities and doing FCT for a similar insurer, and up-to-date continuing professional development ([Guideline E-15](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/appointed-actuary-legal-requirements-qualifications-peer-review-guideline-2023)).

The AA is not the auditor. The [[External Auditor]] audits the financial statements and may use the actuary's work, and a joint policy statement in the [CIA's Standards of Practice](https://www.cia-ica.ca/publications/226011e/) (section 1520) sets out how the two communicate ([[Actuary and Auditor Relationship]]).

## Disagreement with management

The Act gives the valuation to the actuary, not to management. The AA may use an assumption another party sets only if able to take responsibility for the work. If the financial statements report liabilities materially different from the actuary's, the opinion gives both amounts, says where the difference is explained, and says that the reported amount is not appropriate ([CIA Standards of Practice](https://www.cia-ica.ca/publications/226011e/), 2230.25 to 2230.30).

> [!example]- What must the Appointed Actuary do here? {Example}
> The AA values the policy liabilities at $\$318$ million. Management reports $\$285$ million in the financial statements, arguing that the actuary's assumptions are pessimistic. Surplus is $\$160$ million. The actuary judges the difference to be material and the matter to need rectifying.
>
> > [!answer]-
> > - Section 365 requires the actuary's valuation to follow accepted actuarial practice, so the actuary does not adopt management's number.
> > - The opinion gives both amounts, $\$318$ million and $\$285$ million, and says that the reported amount is not appropriate.
> > - The $\$33$ million shortfall is about $21\%$ of surplus. The actuary reports it in writing to the CEO and CFO, sends the directors a copy at once, and sends a copy to OSFI if suitable action is not taken (s. 369).
> > - Section 370 protects the report made in good faith.

> [!trap] Resigning instead of reporting
> Resigning is not a way to stay silent. An Appointed Actuary who resigns must still give the directors and OSFI a written statement of the reasons (s. 363), and a successor must ask for that statement before accepting the appointment (s. 364).

## The Appointed Actuary in the United States

In the United States, the Appointed Actuary of a property and casualty insurer is the actuary its board of directors appoints to give the opinion on its loss reserves. The person must be a Qualified Actuary under the National Association of Insurance Commissioners' instructions, or be approved by the insurance commissioner of the insurer's home state. A new appointment must be made by December 31 of the year the opinion covers, and the actuary reports to the board each year on the items the opinion covers ([NAIC 2025 instructions, reprinted in the American Academy of Actuaries' practice note](https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf)). The full duties are under [[Appointed Actuary Responsibilities]].
