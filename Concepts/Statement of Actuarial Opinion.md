---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us
  content_hash: sha256:0a3a95ca296927661d078685ff35c7c918ddea189d66c1f97a5ccc3d5e2621c3
  sources:
    - "American Academy of Actuaries, P&C Practice Note 2025, PDF pages 9, 12, 54 and 149 to 155, sha256:299cb328818f8669014180a0e1c8543121996b2f9c94f83ea0d8f131d3afe4c3 — https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf"
    - "CIA, Standards of Practice, 1430.02 to 1430.09, 1440.01, 1440.12 and 2230.09 to 2230.26, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
    - "OSFI, Memorandum for the Appointed Actuary 2026, section 4.4, sha256:27be0daeb93ae5ca6f9ab03dd4e75c45ac74ba39bc1b556925f4a46a522aab08 — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/memorandum-appointed-actuary-2026"
    - "IAA, ISAP 4 (2019), introduction, 1.2, 2.2.2, sha256:49561af4b5ebcf4a1cf65b06017e46cf8b3e6e369a36b704720a4f88d62048fe — https://actuaries.org/app/uploads/2025/04/IAA_ISAP4_ApprovedFinal_21Nov2019-1.pdf"
    - "IAIS, Insurance Core Principles and ComFrame (December 2024), 8.3 and 8.6, sha256:a380ef874c62e97932f4151abbb1b4f60623cb8b4171bf3769b2fcdbd32547f9 — https://www.iais.org/uploads/2025/06/IAIS-ICPs-and-ComFrame-December-2024.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Statement of Actuarial Opinion.md
---
![[Media/Figures/Statement_of_Actuarial_Opinion.svg|340]]

The **Statement of Actuarial Opinion** is an actuary's formal written opinion on the [[Insurance Contract Liabilities|insurance contract liabilities]] an insurer carries. In Canada the [[Appointed Actuary|appointed actuary]] signs it. It goes to the policyholders and shareholders with the financial statements, and to [[OSFI]] in the [[Appointed Actuary's Report]] ([OSFI's 2026 memorandum](https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/memorandum-appointed-actuary-2026)).

The standard Canadian report has two paragraphs ([CIA Standards of Practice](https://www.cia-ica.ca/publications/226011e/), section 2230):

1. The **scope** paragraph says that the actuary has valued the policy liabilities for the company's financial statements for the year.
2. The **opinion** paragraph says that the amount of policy liabilities is appropriate for this purpose, that the valuation conforms to [[Accepted Actuarial Practice|accepted actuarial practice]] in Canada, and that the financial statements fairly present its results.

The [[Appointed Actuary's Report]] documents the work behind the opinion.

## Types of opinion

In Canada the actuary uses the standard wording only when able to report without reservation. OSFI treats any other wording as a **qualified** opinion ([2026 memorandum](https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/memorandum-appointed-actuary-2026), section 4.4). The CIA's Standards of Practice give wording for several cases:

- **Reservation.** The liabilities are appropriate subject to a stated exception, such as a new actuary's use of a predecessor's work, or unreliable records taken over from another insurer.
- **Not appropriate.** The financial statements report an amount materially different from the actuary's valuation. The opinion gives both amounts and says that the reported one is not appropriate.

> [!example]- Which opinion does the actuary give if the carried liability is $\$412$ million, and which if it is $\$380$ million? {Example}
> The actuary values the liability at $\$418$ million, and judges that a carried amount from $\$395$ million to $\$440$ million is not materially different.
>
> > [!answer]-
> > - $\$412$ million is inside that range, so the actuary can use the standard wording, an **unqualified** opinion.
> > - $\$380$ million is $\$15$ million below the range, so it is materially different.
> > - The opinion on $\$380$ million is **qualified**. It gives both $\$418$ million and $\$380$ million, says where the difference is explained, and says that the amount carried is not appropriate.

## Data sufficiency

The actuary must reach a conclusion on whether the data are sufficient and reliable. If they are not, the actuary first tries to correct them, and then considers whether to report with a reservation about the data or to decline the work ([CIA Standards of Practice](https://www.cia-ica.ca/publications/226011e/), section 1440).

> [!example]- Which opinion is available when a newly acquired insurer's policy records, behind $22\%$ of the liabilities, are unreliable? {Example}
> - The actuary can't use the standard wording, which says that the valuation conforms to accepted practice with no exception.
> - The Standards of Practice give wording for this case. The report says that the records taken over are unreliable, that valuing those policies involves an unusual degree of uncertainty, and that they are $22\%$ of total policy liabilities.
> - The opinion then says that, **except for that reservation**, the amount is appropriate and fairly presented.

## Subsequent events

A [[Subsequent Events|subsequent event]] is one the actuary first learns of after the calculation date and before the report date. The actuary takes it into account if it gives information about the insurer as it was at the calculation date, or makes the insurer different at that date retroactively. One that is not taken into account is reported ([CIA Standards of Practice](https://www.cia-ica.ca/publications/226011e/), section 1430).

> [!example]- What does the actuary do before giving the opinion? {Example}
> Three weeks after year end, and before the opinion is signed, a court decision significantly changes the law on a benefit, back to a date before year end. It adds $\$30$ million to open claims.
>
> > [!answer]-
> > - The Standards of Practice name such a decision as an event that makes the insurer different at the calculation date retroactively.
> > - The actuary therefore includes the $\$30$ million in the valuation, as if it had been known at year end.
> > - If the financial statements include it too, the standard wording still applies.
> > - If they leave it out and the difference is material, the opinion says that the amount carried is not appropriate.

## Requirements outside Canada

Each regulator decides whether it needs an opinion. Under the Insurance Core Principles, a supervisor that requires one should define:

1. When an opinion must be submitted.
2. Who is qualified to sign it.
3. What it must contain at least.

The conclusion is left to the actuary, who signs for the opinion only. The insurer remains responsible for the information in its financial statements, and an auditor gives assurance on them separately. Signing is part of the [[Actuarial Function|actuarial function]]'s oversight role.

Under [[International Standards of Actuarial Practice|ISAP 1]], data are deficient enough to matter if the actuary expects the gap to affect an intended user's decisions significantly. If the gap cannot be resolved, the actuary considers whether to:

- Decline or stop the work.
- Change the assignment with the client, or obtain more data.
- Do the work as well as possible and disclose the gap and its possible effect, if the code of conduct allows it.

## The Statement of Actuarial Opinion in the United States

A U.S. property and casualty insurer attaches the opinion to page 1 of its [[NAIC Annual Statement]]. It covers loss and loss adjustment expense reserves and has four sections: Identification, Scope, Opinion and Relevant Comments. The [[Appointed Actuary Responsibilities|Appointed Actuary]] says whether the reserves make a **reasonable provision** for the insurer's unpaid claims, and marks the opinion as reasonable, deficient, redundant, qualified or no opinion ([NAIC 2025 instructions, reprinted in the American Academy of Actuaries' practice note](https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf)). The required wording is under [[SAO Language]].
