---
target: Concepts/Legal Liability.md
created: 2026-12-23
---

## [F-001] Contractor example gives a wrong reason
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:27Z/c25d
- date: 2026-12-23
- severity: minor
- status: open
- locus: contractor example, third answer
- claim: The contractor would owe the owner nothing for the suit without the agreement.
- evidence: Wex (liability; vicarious liability) makes the person whose employee was careless answerable for the harm, and nothing in the sources rules out a claim by the owner against that contractor without an agreement. What the sources support is that a promise to pay another's claims is a duty from contract.
- source_rank: 3
- proposed_action: Say that the contractor's duty to pay the owner's claims comes from the agreement.
- applied: true
- fingerprint: 2422b5dd78e8

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:27Z/c25d
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected. The answer now says the contractor's duty to pay the owner's claims comes from the agreement.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:27Z/c25d
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Definition, the two sources of liability, malpractice elements, both parts of section 552(2) as quoted by the court, the Quebec articles and the ways to limit liability read against the sources. Nycal concerned an auditor; section 552 covers anyone who supplies information in the course of a business or profession.
- sources_checked: Cornell LII, Wex: liability. https://www.law.cornell.edu/wex/liability (sha256:674e31d7de3045557aa41d013a20afb478af98a0e595549f72dd2b6f74bce2b0); Cornell LII, Wex: tort. https://www.law.cornell.edu/wex/tort (sha256:60a1ebc8756bfefed2470b926a2e3f9506b714d772e8077c9fa8ea4405ccc1ec); Cornell LII, Wex: breach of contract. https://www.law.cornell.edu/wex/breach_of_contract (sha256:cea320985d7a465136272659fbe37ce17a373e5955c5e8b6c367a975cc137f0b); Cornell LII, Wex: vicarious liability. https://www.law.cornell.edu/wex/vicarious_liability (sha256:91ded73b16ebf3737cbb0c876d0a58b1293ff4404d4f1b5b02846b6cbeff4ee0); Cornell LII, Wex: malpractice. https://www.law.cornell.edu/wex/malpractice (sha256:477a69db2fe3552d9cfd245ca52a462536553651468be82a08e3997f7d022cb7); Nycal Corp. v. KPMG Peat Marwick LLP, 426 Mass. 491 (1998), quoting Restatement (Second) of Torts 552. https://cyber.harvard.edu/torts3y/readings/CB-R-08.htm (sha256:9489a586f35b0ecd47478cbc75704ceadbedf49b1f9d703c598985b4a3830df5); Turnquist, Up to Code: An Ounce of Prevention, Contingencies (Jan/Feb 2007), pp. 1-2. https://actuary.org/wp-content/uploads/2026/01/UpToCode_JanFeb2007.pdf (sha256:e858c2d8e3e4c516119b07d1ac736abbcd7eda114abb9fe6404a4063e98e309b); Civil Code of Québec, CCQ-1991, arts. 1457, 1458. https://www.legisquebec.gouv.qc.ca/en/document/cs/ccq-1991 (sha256:3d1afcc100686b41fcab8b65de82099cad8e0235e5c6ce1283c89521b5a2a895); Department of Justice Canada, Where our legal system comes from. https://www.justice.gc.ca/eng/csj-sjc/just/03.html (sha256:237dd4a01e845f0f22ba25e571a8e90a7480c3487eda68dccbb6bf7934230dbc); CAS Monograph No. 17, Foundations of Actuarial Professionalism (Taub, 2026), PDF pp. 132-133. https://www.casact.org/sites/default/files/2026-11/Foundations_of_Act_Pro_Monograph_17.pdf (sha256:63ffdbb0fff9510e50828951159d2a64b3c257d56a3fbbdc6d260ba6a9c20457)
