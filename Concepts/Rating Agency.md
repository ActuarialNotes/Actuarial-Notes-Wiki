---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us2
  content_hash: sha256:179481049d6e68a5ca2855dab7a2e04f14b87452901cfe7cb7bc4664af369d8b
  sources:
    - "Feldblum, Rating Agencies, CAS, October 3, 2011, pp.1-7, 11-16, 18, 20 and 21, sha256:e204140e711073078e51af372c5dc0d749deebf8dd52a9470983fd83efbf424d — https://www.casact.org/sites/default/files/2021-03/6C_Feldblum.pdf"
    - "OSFI, Minimum Capital Test guideline, 2024, minimum and supervisory target ratios, sha256:671be765493de4f40950623d4412e37b6cab390726a3eec701510ce3d89a747d — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2024"
    - "Public Law 111-203 (Dodd-Frank Act), sec. 939A, sha256:8460069ded90a39c98fffe52d169d021b91335cf0540138f30f9778084271466 — https://www.govinfo.gov/content/pkg/PLAW-111publ203/pdf/PLAW-111publ203.pdf"
    - "15 U.S.C. § 78o-7, (a)(1), sha256:6bba5066be2cbb3ddd769fa2b92930aa2f47b3239332ff96a2cd5290385e3b8b — https://www.law.cornell.edu/uscode/text/15/78o-7"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Rating Agency.md
---
![[Media/Figures/Rating_Agency.svg|340]]

A **Rating Agency** assigns an insurer a financial strength rating, its opinion of the insurer's ability to pay its policyholders' claims. The four major agencies are A.M. Best, S&P, Moody's and Fitch.

An agency looks at:

1. Balance sheet strength, including capital and the adequacy of loss reserves.
2. Operating performance.
3. Management quality and strategy.
4. Competitive advantages.
5. Enterprise risk management.

The first two are measured from financial data. The others are judgments. An insurer need not be rated. In 2011 few U.S. insurers were unrated, and agents and reinsurance buyers may avoid one that is.

## Ratings and regulatory assessment

A rating is a published opinion for the people who rely on the insurer. A regulator sets a minimum the insurer must meet, and can act when it isn't met.

Agencies apply their own capital models, such as Best's Capital Adequacy Ratio (BCAR), so their view of an insurer's capital can differ from its [[MCT]] ratio. Each agency publishes the capital ratio it expects for each rating, then adjusts for its judgments.

> [!example]- How should the Appointed Actuary and the board respond to this negative outlook? {Example}
> An insurer maintains an MCT ratio of $172\%$, comfortably above the $150\%$ supervisory target, and OSFI has raised no concerns. Its rating agency places it on negative outlook, citing reserve development and business concentration.
>
> > [!answer]-
> > - The two assessments answer different questions, so their disagreement is informative rather than a reason to dismiss the outlook.
> > - The agency's capital model may charge more for reserve risk on this line mix, or apply a concentration charge the MCT's standardised formula does not.
> > - The MCT is a point-in-time measure. The agency also weighs where the insurer is heading, and here it has weighed the reserve development.
> > - The [[Appointed Actuary]] tests whether the agency is right about reserves. A negative outlook citing development is the same signal a [[Canadian Annual Return]] development exhibit would give. If actual-versus-expected analysis confirms it, the reserves need strengthening and the MCT ratio is overstated too.
> > - The board models the downgrade as an [[FCT]] scenario: the business lost below A-, and the higher reinsurance and funding costs. That consequence can be larger than the reserve deficiency behind it.
> > - Neither treats "we exceed the supervisory target" as an answer. The target is OSFI's cushion above the $100\%$ minimum, and it does not say which rating the capital supports.

## Why a rating matters commercially

Other parties rely on ratings because they can't assess an insurer's finances themselves:

- **Agents** place business with higher-rated insurers.
- **Primary insurers** use a reinsurer's rating to judge credit risk. A treaty's downgrade clause may make the reinsurer post security if it falls below a set rating, such as A-.
- **Banks** may require homeowners cover from an insurer with an investment grade rating.
- **Courts.** Some Canadian courts require structured settlements from A-rated insurers.

A downgrade can feed on itself. Agents move policies to higher-rated insurers, and the lost business and the look of weakness lead more agents to leave. An [[FCT]] scenario can carry a downgrade as a [[Ripple Effect|ripple effect]] of the first loss, rather than treat the rating as fixed.

## How quickly ratings move

Agencies change ratings more slowly than the stock and bond markets move. They wait to verify information, and often repeat the current rating with a **negative outlook** for several months before a downgrade. A negative outlook is therefore worth acting on.

Ratings can also be wrong. Enron had investment grade ratings until four days before its bankruptcy. The insurer pays for its own rating, which is a potential conflict of interest.

> [!trap] Treating the MCT ratio as the answer to a rating concern
> An MCT ratio above the supervisory target says the insurer clears the regulator's target. It does not answer an agency's concern, because the agency uses a different capital model and weighs things the ratio leaves out.

## Rating agencies in the United States

A.M. Best rates mainly insurers. Standard & Poor's, Moody's and Fitch rate mainly bonds, and rate insurers too. In 2011, Best or another agency rated over 90% of insurers.

In 2011, Best divided insurers into two groups. Ratings from A++ down to B+ were **secure**, which meant the insurer was likely to meet its obligations. Ratings of B and below were **vulnerable**, which meant it might not meet them in adverse scenarios.

An agency gives one of two kinds of rating:

| Kind | What it uses |
| :--- | :--- |
| Interactive | Public data, the insurer's own data and meetings with its senior managers. The insurer pays for it |
| Public | Published data only, with no input from the insurer |

An interactive rating has five steps:

1. The analyst studies public data, and the insurer sends its own.
2. The analysts meet the insurer's senior managers.
3. The lead analyst prepares a proposal.
4. A ratings committee, not the analyst, decides the rating.
5. The agency publishes the rating, and sells the analysis to subscribers.

Ratings also enter U.S. regulation. The 2011 reading says the Securities and Exchange Commission (SEC) designated some agencies as Nationally Recognized Statistical Rating Organizations, whose ratings its rules could use. The Dodd-Frank Act of 2010 told federal agencies to take credit ratings out of their rules.

State insurance regulation uses them too. Risk-based capital charges on bonds depend on the bond's rating. The Appointed Actuary considers reinsurers' ratings when judging whether reinsurance can be collected, and some insurance departments require an A- or better to write surety.

> [!example]- Can an insurer avoid a downgrade by stopping its interactive rating? {Example}
> An insurer expects a downgrade after a bad year, so it declines to pay for this year's interactive rating.
>
> - The agency can still issue a public rating, from the insurer's published statements.
> - It may do so to tell investors that the old rating is no longer valid.
> - The insurer has then lost its chance to explain its results, and has less control over the information the agency uses.

## Sources

The page is from Feldblum, [*Rating Agencies*](https://www.casact.org/sites/default/files/2021-03/6C_Feldblum.pdf) (Casualty Actuarial Society, 2011), pp. 1 to 7, 11 to 16, 18, 20 and 21. Two points come from elsewhere:

- The $100\%$ minimum and $150\%$ supervisory target are from the Office of the Superintendent of Financial Institutions, [*Minimum Capital Test*](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2024).
- The change to federal rules is from the [Dodd-Frank Act](https://www.govinfo.gov/content/pkg/PLAW-111publ203/pdf/PLAW-111publ203.pdf), section 939A.
