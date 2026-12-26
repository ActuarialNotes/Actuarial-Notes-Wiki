---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:4bd3cb2a5a93df221bc44568f36f2c0902c5c99e279e24d619fbfbf5c0f18668
  sources:
    - "Cornell LII, Wex: legal duty. https://www.law.cornell.edu/wex/legal_duty (sha256:80ef73d6edf35218723a02be44d43759cdd3e24482fbc3d6d1894a6cb22944ad)"
    - "Cornell LII, Wex: duty. https://www.law.cornell.edu/wex/duty (sha256:f46c4b26e65a289c87b1cdd83fa65ef2a8bacec79eba09247d87b9a2c8f7be17)"
    - "Cornell LII, Wex: negligence. https://www.law.cornell.edu/wex/negligence (sha256:13438673e5c2ffc33d668da8693eeca449fa4ecc685a9f5061554580cebd6618)"
    - "Cornell LII, Wex: malpractice. https://www.law.cornell.edu/wex/malpractice (sha256:477a69db2fe3552d9cfd245ca52a462536553651468be82a08e3997f7d022cb7)"
    - "Cornell LII, Wex: fiduciary duty. https://www.law.cornell.edu/wex/fiduciary_duty (sha256:7e913de22b601a7f24975205d5bb5a19984fb6669f87a2e7fbebd0d2b4e3dfd9)"
    - "Cornell LII, Wex: breach of contract. https://www.law.cornell.edu/wex/breach_of_contract (sha256:cea320985d7a465136272659fbe37ce17a373e5955c5e8b6c367a975cc137f0b)"
    - "29 U.S.C. 1104, (a)(1). https://www.law.cornell.edu/uscode/text/29/1104 (sha256:c41884f90446e9f75256cf0b89d094130d745a69718827c1cdebb573bdbe3e6a)"
    - "29 U.S.C. 1109, (a). https://www.law.cornell.edu/uscode/text/29/1109 (sha256:0367782c69cbbc2522e78bb6f9699475ab7dd26386d5c0a047a5d1072df8b410)"
    - "29 U.S.C. 1002, (21)(A). https://www.law.cornell.edu/uscode/text/29/1002 (sha256:867966d2a30b1d796e6ae2932dff424c26d3cf85ad57c3295972e5e138c8f3a3)"
    - "Civil Code of Québec, CCQ-1991, arts. 1457, 1458, 2100. https://www.legisquebec.gouv.qc.ca/en/document/cs/ccq-1991 (sha256:3d1afcc100686b41fcab8b65de82099cad8e0235e5c6ce1283c89521b5a2a895)"
    - "Department of Justice Canada, Where our legal system comes from. https://www.justice.gc.ca/eng/csj-sjc/just/03.html (sha256:237dd4a01e845f0f22ba25e571a8e90a7480c3487eda68dccbb6bf7934230dbc)"
    - "Code of Professional Conduct (effective January 1, 2001), American Academy of Actuaries, Precept 14. https://www.actuary.org/sites/default/files/files/code_of_conduct.8_1.pdf (sha256:611f8101cf7bebd9cf8cfc1d5dfdc5f4e5b86e8d1fedca50069d291db9ec950c)"
    - "CAS Monograph No. 17, Foundations of Actuarial Professionalism (Taub, 2026), PDF pp. 51, 133. https://www.casact.org/sites/default/files/2026-11/Foundations_of_Act_Pro_Monograph_17.pdf (sha256:63ffdbb0fff9510e50828951159d2a64b3c257d56a3fbbdc6d260ba6a9c20457)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Legal Duty.md
---

A **Legal Duty** is an obligation, created by law or by contract, to act or refrain from acting to a particular standard for the benefit of the person it is owed to. The law enforces it, so a person who breaches it can be held to [[Legal Liability|legal liability]].

Describing a legal duty means answering four questions:

1. **Who owes it?** For example, an actuary, an employer or an insurer.
2. **To whom?** Only a person the duty is owed to can rely on it.
3. **Where does it come from?** From the common law, a statute or civil code, or a contract.
4. **What standard does it set?** For example, reasonable care, loyalty or performance of a promise.

## Common duties

| Duty | Standard | Typical source |
| :--- | :--- | :--- |
| Duty of care | Act as a reasonable person would in the same circumstances. | [[Tort Law]] |
| Professional duty of care | Follow generally accepted professional standards. | Tort law |
| Fiduciary duty | Act in another's best interests, with loyalty and care, and without personal gain. | A position of trust, or a statute |
| Contractual duty | Do what was promised. | The contract |

A duty of care is the first element of [[Negligence|negligence]], so a careless person who owed the injured party no duty is not liable in negligence.

> [!example]- Which duties does a consulting actuary owe under an engagement to deliver a reserve report by March 1? {Example}
> - The March 1 delivery date is a contractual duty, owed to the client under the engagement.
> - Doing the work with the skill of the profession is a professional duty of care, owed to the client.
> - A late but accurate report breaches the first duty only. A prompt but careless one breaches the second.

## Duties set by statute

A statute can create a duty or raise its standard. In the U.S., ERISA requires a pension plan fiduciary to act solely in the interest of participants and beneficiaries, with the care, skill, prudence and diligence of a prudent person familiar with such matters.

> [!example]- Does this U.S. pension plan trustee breach a legal duty? {Example}
> A trustee moves plan assets into a fund run by a relative. The fund's fees are higher than those of comparable funds, and the trustee made no comparison.
>
> > [!answer]-
> > - The trustee controls the plan's assets, so is a fiduciary who owes ERISA's duties to participants and beneficiaries.
> > - Favouring a relative's fund is not acting solely in the participants' interest.
> > - Making no comparison falls short of the care of a prudent person familiar with such matters.
> > - Both duties appear to be breached, and ERISA makes a fiduciary personally liable for the plan's resulting losses.

## Canada

Canada has two systems of private law. Outside Quebec, duties of care come from the common law, which judges develop through precedent. In Quebec they are written in the Civil Code:

- Article 1457 gives every person a duty to abide by the rules of conduct incumbent on them, so as not to cause injury to another.
- Article 1458 gives every person a duty to honour their contractual undertakings.
- Article 2100 requires a provider of services to act in the client's best interests, with prudence and diligence.

## Legal and professional duties

A professional code creates duties enforced by the profession. A court enforces legal duties, and it may use the profession's code and [[Actuarial Standards of Practice|standards]] as evidence of what reasonable care required.

In the U.S., an actuary who ignores a letter from the disciplinary body breaches Precept 14 of the [[Code of Professional Conduct]]. That alone gives no client a claim for damages.

> [!trap] Treating a moral duty as a legal one
> A duty can rest on custom, ethics or personal commitment alone. Unless law or a contract also creates it, a court won't enforce it.
