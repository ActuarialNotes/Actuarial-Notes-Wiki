---
verification:
  status: stale
  confidence: null
  last_checked: 2026-10-10
  last_checked_by: agent:validate-v1
  content_hash: sha256:080a76c4aa6b6f8e3a6bc495d99a2b49b57e46e9288f0007f3ff882ae27d18d4
  sources:
    - "NAIC Life and Health Insurance Policy Language Simplification Model Act (#575, 1995), s.5A-B, s.7, sha256:f35b42a1540ecf9afa159d13ff31e35c08ffd4be9b6ab75ba5c34edd5da70d10 — https://content.naic.org/sites/default/files/model-law-575.pdf"
    - "N.Y. Insurance Law s.3102, (a), (c)(1), read via WebFetch 2026-10-10 (host refuses scripted fetch, no hash) — https://www.nysenate.gov/legislation/laws/ISC/3102"
    - "N.Y. Insurance Law s.3404, (b)(1), (d)(1), (f)(1), read via WebFetch 2026-10-10 (host refuses scripted fetch, no hash) — https://www.nysenate.gov/legislation/laws/ISC/3404"
    - "NAIC P&C Commercial Rate and Policy Form Model Law (Condensed) (#777, 2002), s.3A, 3B(4)-(5) and drafting note, 3C(1), 3I, 3J, s.4, sha256:811c7c1579aaf33f16ab03f1ac27d474e93744e1aed89e452ee847938a385f84 — https://content.naic.org/sites/default/files/model-law-777.pdf"
    - "PropertyCasualty360 / FC&S, \"Standard Fire Insurance Policy\" (2012, rank 3), history paragraphs, sha256:22880effff57d5d338301afc0f02b4f9a07cd4350913a53308a6095d77e4e760 — https://www.propertycasualty360.com/fcs/2012/10/04/standard-fire-insurance-policy"
    - "Cornell LII Wex, \"contra proferentem\", whole entry, sha256:e17e688d536be7c5603d1061dd780ba795f218487fddb7b78bff817bb6f654f1 — https://www.law.cornell.edu/wex/contra_proferentem"
    - "Cornell LII Wex, \"adhesion contract\", whole entry, sha256:6cb7999ec8c8f828d339722af1b7e4a3944886565464c14ef86ac9571e590b6f — https://www.law.cornell.edu/wex/adhesion_contract_(contract_of_adhesion)"
    - "NAIC Standard Nonforfeiture Law for Life Insurance (#808), s.2, sha256:627c7440efe9047fbd0e941b19c90efe0e39a3920cc95ec960db2e9e9cd416b9 — https://content.naic.org/sites/default/files/model-law-808.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Policy Form Regulation.md
---

**Policy Form Regulation** is a government's control over the wording of insurance contracts. In the United States the states exercise it. It exists because an insurance policy is a contract the insurer drafts and the buyer accepts or rejects as a whole, so the buyer can't bargain over its terms.

The control comes from four places:

1. **Legislatures** prescribe standard policies and required provisions.
2. **Insurance departments** review the forms insurers file, before or after use.
3. **Courts** interpret disputed wording against the insurer that wrote it.
4. **Readability laws** require consumer policies to be written so a buyer can understand them.

## Standard forms and required provisions

Some policies are written into law word for word. Massachusetts adopted the first standard fire policy in 1873, and New York's 1943 standard fire policy, with minor statutory variations, came to be used in most states. New York law forbids issuing a fire policy on New York property that does not conform to its standard form, unless an approved form gives the insured terms no less favorable. Supplemental contracts and endorsements adding other perils may be attached with the superintendent's approval.

More often the law requires certain provisions rather than whole forms. A life insurance policy must contain nonforfeiture provisions giving the owner a paid-up benefit or a cash value if premiums stop. Auto and workers compensation policies must include the coverage those laws make mandatory. Most policy language is filed by each insurer or its advisory organization rather than fixed by statute.

## Filing and approval

Insurers must file their policy forms, endorsements and other contract language with the insurance department. An advisory organization may file forms for its member insurers, and no insurer may issue a policy except under the filings in effect. The filing laws differ in when a form may be used:

- Under a *prior approval* law, forms must be approved before use, often with a *deemer* provision that treats a filing as approved if it is not disapproved within a set period.
- Under file and use an insurer may use a filed form without waiting for approval, and the department can still disapprove it later.

Under the NAIC's commercial rate and form model, forms in a competitive market are filed a set number of days, no more than 30, before use, while in a market the commissioner finds noncompetitive they wait 30 days and are deemed approved unless disapproved. The same model exempts a form written for one particular risk. It lets an insurer use a commercial form that is broader and in no respect narrower than its filed form and file it within 30 days. It applies a state's form rules only to commercial risks primarily located in that state, and some specialty lines, such as directors and officers and employment practices liability, are outside its filing section altogether.

> [!example]- Which filing rule applies to each of these commercial forms? {Example}
> A state has adopted the NAIC commercial rate and form model with a 30-day filing period.
>
> 1. A new contractors endorsement for general use, in a market the commissioner treats as competitive.
> 2. The same endorsement after the commissioner finds, after a hearing, that the market is not reasonably competitive.
> 3. A manuscript endorsement drafted for one stadium's unusual exposure.
> 4. An endorsement that broadens the filed form's definition of insured contract and narrows nothing.
>
> > [!answer]-
> > 1. **Filed before use,** up to 30 days ahead of its effective date. It needs no affirmative approval first.
> > 2. **Filed and held for a 30-day waiting period,** which may be extended by up to 30 more days. It is deemed to meet the law unless the commissioner disapproves it within the period.
> > 3. **Exempt from filing,** as contract language unique to a particular risk, though the commissioner may restrict the exemption.
> > 4. **Used now and filed within 30 days,** if the state's regulation allows broadening forms to be used before filing.

> [!trap] Treating file and use as prior approval
> Under file and use an insurer may use a filed form at once, and the department can still disapprove it later. Under prior approval the insurer waits for approval or for the deemer period to run out.

## The courts' role

An insurance policy is a contract of adhesion, offered on a take-it-or-leave-it basis by a party with far more bargaining power. Under the rule of *contra proferentem*, an ambiguous term is construed against the party that drafted it, so a court reads ambiguous policy language in favor of coverage. The rule applies only when a term is genuinely ambiguous. Clear wording is enforced as written, even if the insured did not read it.

The rule has pushed insurers to spell out exclusions as specific lists rather than rely on general words. Courts may also refuse to enforce an adhesion contract's terms that the buyer would not reasonably have accepted. The provisions courts most often read are on [[Policy Provisions]].

> [!example]- How is a court likely to read this water damage clause, and how might the insurer prevent the dispute? {Example}
> A homeowner's policy covers "water damage" without defining it and has no exclusion for earth movement. A rainstorm sets off a mudslide that pushes mud and water into the house. The insurer argues that the policy meant water escaping from plumbing, not mud.
>
> > [!answer]-
> > - "Water damage" can reasonably be read to include a rain-driven mudslide, so the term is ambiguous.
> > - Under contra proferentem a court construes it against the insurer, which drafted it, and finds the loss covered.
> > - The insurer can prevent the dispute by defining the covered water perils, adding an express exclusion of earth movement and mudslide, and filing the revised form.

## Readability requirements

Readability laws measure a policy form's text by its Flesch reading ease score. For a text of $W$ words in $S$ sentences with $Y$ syllables, the score is

> $$F = 206.835 - 1.015\,\frac{W}{S} - 84.6\,\frac{Y}{W}$$

Longer sentences and longer words lower the score, so a higher score means easier text. Headings, schedules, defined terms and language a law requires are left out of the count.

A state's readability law sets a minimum score, $F_{\min}$: 40 under the NAIC Life and Health Insurance Policy Language Simplification Model Act, and 45 under New York's law for the policies it covers. A form complies only if $F \ge F_{\min}$, so the minimum is a floor on readability. The NAIC life and health model also requires at least ten-point type, no undue prominence for any part of the text, and a table of contents or index for a policy of more than 3,000 words or more than three pages. An officer of the insurer certifies the score in the filing, and the commissioner may accept a lower score where the form's nature or legally required language justifies it. Which policies a state's readability law covers varies. New York's applies to life and health policies, private passenger auto policies and policies on dwellings of up to four units.

> [!example]- Does each version of this dwelling policy form pass New York's readability law? {Example}
> An insurer files a dwelling policy form in New York, where the minimum Flesch score is 45. The countable text of the first version has 6,000 words in 300 sentences with 9,000 syllables. A rewrite has the same 6,000 words in 200 sentences with 9,900 syllables.
>
> > [!answer]-
> > - The first version averages $6{,}000/300 = 20$ words a sentence and $9{,}000/6{,}000 = 1.5$ syllables a word.
> > - Its score is $206.835 - 1.015(20) - 84.6(1.5) = 59.6$, which is at least 45, so it passes.
> > - The rewrite averages $6{,}000/200 = 30$ words a sentence and $9{,}900/6{,}000 = 1.65$ syllables a word.
> > - Its score is $206.835 - 1.015(30) - 84.6(1.65) = 36.8$, which is below 45, so it fails. It would also fail the NAIC model's minimum of 40.

## Product approval and principles

The Insurance Core Principles describe two ways a supervisor can control what insurers sell:

| Approach | How it works | Main weakness |
| --- | --- | --- |
| Product approval | The insurer submits the product, and the supervisor approves it before launch | Can slow new products and reduce choice |
| Principles-based | The supervisor sets principles, and the insurer's board must meet them | Depends on the board's judgment |

A supervisor can combine the two. Approval is more appropriate where:

- Customers are vulnerable or less able to judge a financial product.
- The product is new or complex.
- The law requires people to buy the cover.

A review of a form may check that it has the policy limits the law sets, covers the risks it must cover, contains no prohibited exclusion and uses any required wording. An exclusion in different words can have a prohibited effect, so the reviewer reads what the clause does.

Form approval replaces part of the customer's judgment with the supervisor's. Public disclosure works differently, through [[Market Discipline|market discipline]].

## Life policies in Canada

In Canada, a province's insurance act sets what a life policy has to say and what an insurer has to do before using a form. In Ontario the rules are in the *[Insurance Act](https://www.ontario.ca/laws/statute/90i08)*, and the supervisor is the Chief Executive Officer of the Financial Services Regulatory Authority of Ontario (FSRA).

**Before a form is used**

- For any policy or application form, the Chief Executive Officer may require the insurer to file a copy. If the form is unfair, fraudulent or not in the public interest in the Chief Executive Officer's opinion, its use can be prohibited (section 117).
- A variable insurance contract, such as a segregated fund contract, can't be sold until the insurer has filed a specimen of the contract and an information folder, and has a receipt for them (section 110). The folder has to disclose all the material facts in plain language, and the customer gets it before the application is accepted.

**What the policy has to say**

An individual life policy has to state (section 175):

- the names of the insured and of the person whose life is insured
- the insurance money, or how it is worked out, and when it is payable
- the premium, or how it is worked out, and any grace period
- whether the policy shares in the insurer's surplus or profits
- the conditions for reinstating the policy after it lapses
- any options to surrender it for cash, take a loan, or convert it to paid-up or extended insurance.

The policy, the application, any document attached at issue and any later amendment agreed in writing are the entire contract (section 174).

**Rules that limit what the insurer can do**

| Situation | Rule |
| --- | --- |
| A material fact wasn't disclosed (sections 183 and 184) | The insurer can void the contract. After two years in effect during the life insured's lifetime, it can do so only for fraud |
| Age was misstated (section 186) | The insurance money becomes the amount that the same premium would have bought at the correct age |
| The policy lapsed (section 189) | The insured can pay an overdue premium in the 30 days after the grace period. For two years, the insurer has to reinstate the policy if the insured applies, pays the overdue premiums with interest and proves insurability, unless the cash value was paid out |

The two-year limit doesn't apply to disability benefits in a life policy.

The form is one of several rules that a new product has to meet. [[Policy Illustration]] covers the illustrations shown at the sale.

> [!example]- What does the insurer owe on the misstated age, and which of its new forms needs a filing first? {Example}
> An Ontario insurer pays a claim on a $\$500{,}000$ term policy with an annual premium of $\$600$. The application gave the age as 40, and the claim shows that it was 45. The insurer's annual rates per $\$1{,}000$ were $\$1.20$ at age 40 and $\$1.60$ at age 45.
>
> It is also about to launch two products, a new 20-year term policy and a segregated fund contract. The draft term policy says nothing about reinstatement.
>
> > [!answer]-
> > - The $\$600$ premium would have bought $\frac{600}{1.60} \times 1{,}000 = \$375{,}000$ at age 45, so the insurer pays $\$375{,}000$. A misstated age changes the amount and isn't a reason to void the policy here.
> > - The segregated fund contract needs its specimen and information folder filed, and a receipt, before any sale.
> > - The term policy needs a copy filed only if the Chief Executive Officer asks for one, but the draft has to be corrected to state the conditions for reinstatement.
