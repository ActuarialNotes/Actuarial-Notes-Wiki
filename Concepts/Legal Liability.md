---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:1bfc81b7b35820bb8b7004b8cd3923e90a6313553f7cfcce539b0ed1d2557ab5
  sources:
    - "Cornell LII, Wex: liability. https://www.law.cornell.edu/wex/liability (sha256:674e31d7de3045557aa41d013a20afb478af98a0e595549f72dd2b6f74bce2b0)"
    - "Cornell LII, Wex: tort. https://www.law.cornell.edu/wex/tort (sha256:60a1ebc8756bfefed2470b926a2e3f9506b714d772e8077c9fa8ea4405ccc1ec)"
    - "Cornell LII, Wex: breach of contract. https://www.law.cornell.edu/wex/breach_of_contract (sha256:cea320985d7a465136272659fbe37ce17a373e5955c5e8b6c367a975cc137f0b)"
    - "Cornell LII, Wex: vicarious liability. https://www.law.cornell.edu/wex/vicarious_liability (sha256:91ded73b16ebf3737cbb0c876d0a58b1293ff4404d4f1b5b02846b6cbeff4ee0)"
    - "Cornell LII, Wex: malpractice. https://www.law.cornell.edu/wex/malpractice (sha256:477a69db2fe3552d9cfd245ca52a462536553651468be82a08e3997f7d022cb7)"
    - "Nycal Corp. v. KPMG Peat Marwick LLP, 426 Mass. 491 (1998), quoting Restatement (Second) of Torts 552. https://cyber.harvard.edu/torts3y/readings/CB-R-08.htm (sha256:9489a586f35b0ecd47478cbc75704ceadbedf49b1f9d703c598985b4a3830df5)"
    - "Turnquist, Up to Code: An Ounce of Prevention, Contingencies (Jan/Feb 2007), pp. 1-2. https://actuary.org/wp-content/uploads/2026/01/UpToCode_JanFeb2007.pdf (sha256:e858c2d8e3e4c516119b07d1ac736abbcd7eda114abb9fe6404a4063e98e309b)"
    - "Civil Code of Québec, CCQ-1991, arts. 1457, 1458. https://www.legisquebec.gouv.qc.ca/en/document/cs/ccq-1991 (sha256:3d1afcc100686b41fcab8b65de82099cad8e0235e5c6ce1283c89521b5a2a895)"
    - "Department of Justice Canada, Where our legal system comes from. https://www.justice.gc.ca/eng/csj-sjc/just/03.html (sha256:237dd4a01e845f0f22ba25e571a8e90a7480c3487eda68dccbb6bf7934230dbc)"
    - "CAS Monograph No. 17, Foundations of Actuarial Professionalism (Taub, 2026), PDF pp. 132-133. https://www.casact.org/sites/default/files/2026-11/Foundations_of_Act_Pro_Monograph_17.pdf (sha256:63ffdbb0fff9510e50828951159d2a64b3c257d56a3fbbdc6d260ba6a9c20457)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Legal Liability.md
---

**Legal Liability** is being held responsible by law for a loss or wrong, usually by having to pay [[Compensatory Damages|damages]] to the person harmed. It can follow from a person's own acts or failures to act, or from those of someone they answer for.

Liability has two broad sources:

| Source | What creates it | Examples |
| :--- | :--- | :--- |
| Imposed by law | A [[Legal Duty\|legal duty]] that applies whether or not the person agreed to it | [[Negligence]], [[Intentional Tort\|intentional torts]], [[Strict Liability\|strict liability]], breach of a statute |
| Assumed by contract | A promise | Breach of contract, an agreement to indemnify another party |

> [!example]- What is the source of each of this contractor's liabilities? {Example}
> 1. The contractor's employee carelessly drops a tool on a passer-by.
> 2. The contractor finishes a building two months after the promised date.
> 3. The contractor agreed to pay any claims made against the building's owner, and the passer-by sues the owner.
>
> > [!answer]-
> > - The first is imposed by law. The employee was negligent, and the employer answers for it through [[Vicarious Liability|vicarious liability]].
> > - The second is a breach of contract, owed to the owner who was promised the date.
> > - The third is assumed by contract, because the contractor's duty to pay the owner's claims comes from the agreement.

## Liability of a professional

A professional who fails to follow generally accepted professional standards, and so harms a client, is liable for malpractice. The client must prove the duty, its breach, causation and damages. In the U.S., the [[Code of Professional Conduct]] and the [[Actuarial Standards of Practice]] are routinely cited as the standard of care in claims against actuaries.

> [!example]- Is this U.S. actuary liable to the client? {Example}
> An actuary leaves a large open claim out of a reserve study. The client prices a sale of the business on the study and later has to refund $\$2$ million to the buyer because the reserve was too low.
>
> > [!answer]-
> > - The actuary was engaged by the client, so owed a professional duty of care.
> > - Missing a large open claim that a reasonable review of the data would have found is a breach.
> > - The client would not have made the refund had the reserve been right, so the breach caused the loss.
> > - The $\$2$ million refund is the damage claimed.
> > - All four elements are present.

## Liability to third parties

A report can reach people who never hired its author. Many U.S. courts follow section 552 of the Restatement (Second) of Torts, under which a professional who carelessly supplies false information for others' business transactions is liable to them only if both are true:

1. The person who relied on it is one of a limited group the professional meant it for, or knew the client meant it for.
2. The loss came from the transaction the information was meant to influence, or a substantially similar one.

U.S. states differ on the test.

> [!example]- Under section 552, is the author of a reserve report liable to an investor who read it two years later? {Example}
> - The report was written for the insurer's board, and the author knew of no investor who would receive it, so the investor is outside any limited group it was meant for.
> - Buying the shares was not a transaction the report was meant to influence.
> - The author is not liable to the investor under section 552. The answer could change if the author had known that the report was being prepared for a group of buyers.

## Canada

Outside Quebec, liability follows the common law, including [[Tort Law|tort law]]. Quebec follows civil law. Under article 1457 of the Civil Code of Québec, a person who fails to abide by the rules of conduct incumbent on them is liable for the injury their fault causes, whether bodily, moral or material. Article 1458 makes a person liable for injury caused by failing to honour a contract.

## Limiting liability

Before starting, an actuary can check for conflicts and competence, put the scope and responsibilities in an engagement letter, and agree in the contract who indemnifies whom. [[Professional Liability Insurance]] pays for some of the claims that remain.

> [!trap] Treating discipline and liability as one process
> A court decides liability and awards damages to the person harmed. A professional body decides [[Actuarial Discipline|discipline]] and acts on the actuary's membership. One flawed report can lead to both, to either or to neither.
