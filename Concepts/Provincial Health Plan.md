---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e9a4699f32691fc1db35728f6b3723560805230d9cd78b5ce3e7f5f491e336f1
  sources:
    - "Canada Health Act Annual Report 2023-2024 (Health Canada), opening chapters — https://www.canada.ca/en/health-canada/services/publications/health-system-services/canada-health-act-annual-report-2023-2024.html (read on 2026-12-23 through WebFetch; no local copy to hash)"
    - "Canada's health care system (Health Canada), whole page — https://www.canada.ca/en/health-canada/services/canada-health-care-system.html (read on 2026-12-23 through WebFetch; no local copy to hash)"
    - "Canada Health Act (Health Canada), whole page — https://www.canada.ca/en/health-canada/services/health-care-system/canada-health-care-system-medicare/canada-health-act.html (read on 2026-12-23 through WebFetch; no local copy to hash)"
    - "What OHIP covers (Ontario, updated 2026-11-09), whole page — https://www.ontario.ca/page/what-ohip-covers (sha256 d630f173c3414c68ae11a47f39f59b6e28dec042d0e9f0f4c9dcd0add42c5a6a)"
    - "Apply for OHIP and get a health card (updated 2026-11-09), Who qualifies — https://www.ontario.ca/page/apply-ohip-and-get-health-card (sha256 37703d270375f6766644d8a59f8c7c8443358266d232b782ee3f6d6164818c4f)"
    - "OHIP coverage while outside Canada (updated 2026-01-16), emergency services — https://www.ontario.ca/page/ohip-coverage-while-outside-canada (sha256 5e0865efcb503eb7d4d668f4a84f94200c8981f9789fbc443be794911c07229d)"
    - "CLHIA Guideline G4 (2016), section 4, Government Health Plan — https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/G4.pdf (sha256 965f5c51321ea5a79b1be2baab85f9844f1e5e68a74399f85145c28fb1ae6491)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Provincial Health Plan.md
---

A **Provincial Health Plan** is the public insurance plan through which a Canadian province or territory pays for its residents' medically necessary hospital, physician and certain surgical-dental services. Each province runs its own plan and decides who counts as a resident. Ontario's is the Ontario Health Insurance Plan (OHIP).

A plan's coverage falls into three layers:

| Layer | Who sets it | Examples |
| :--- | :--- | :--- |
| Insured services | The *Canada Health Act* sets what a province must cover to receive its full federal transfer | Medically necessary hospital and physician care |
| Supplementary benefits | Each province, often only for seniors, children or people on social assistance | Drugs, dental care, vision care, home care |
| Not covered | Left to private insurance or the patient | Cosmetic surgery, medical certificates for work |

The Act's five criteria are set out under [[Health Care Insurance|health care insurance]]. If a province allows extra-billing or user charges for insured services, the federal government deducts the same amount from its transfer.

> [!example]- Which of these costs does OHIP pay for a 40-year-old employee? {Example}
> The employee visits a family doctor, takes a prescribed antibiotic at home, has an appendix removed in hospital with a stay in a private room by choice, and buys glasses. No special program applies.
>
> > [!answer]-
> > - OHIP pays for the doctor's visit, the surgery and the standard hospital stay, including drugs given in hospital.
> > - It does not pay for the antibiotic taken at home, the extra charge for the private room or the glasses.
> > - A [[Group Health Insurance|group health plan]] is the usual source of cover for those three.

## Eligibility

Coverage goes with residence. In Ontario, a person must generally make the province their primary home and be there for 153 days in any 12-month period. A province may make new residents wait up to three months, and a person moving within Canada stays covered by the former province during that time. Ontario has no waiting period as of 2026. Members of the Canadian Armed Forces and inmates of federal penitentiaries are covered by the federal government instead.

## Travel

Under the Act, an insured service in another province is paid at the host province's rate. Outside Canada the home province pays only its own rate, which can be far below the bill. For emergency care abroad, OHIP pays up to $\$400$ a day for intensive or similar inpatient care, $\$200$ a day for other inpatient care and $\$50$ a day for outpatient care, as of 2026.

> [!example]- How much of this foreign hospital bill does OHIP leave unpaid? {Example}
> An Ontario resident spends three days in intensive care and two days on a ward in a foreign hospital. The hospital bill is 60,000 Canadian dollars.
>
> > [!answer]-
> > - OHIP pays at most $3(400) + 2(200) = \$1{,}600$ of the hospital bill.
> > - The remaining $60{,}000 - 1{,}600 = \$58{,}400$ falls on travel insurance or the patient.

## Private group plans

A group plan is designed around the provincial plan. The provincial plan generally pays first, and the group plan covers what is outside it or left over ([[Coordination of Benefits|coordination of benefits]]). Supplementary benefits differ by province, so what is left for the group plan differs too.

> [!trap] Treating Canadian public coverage as one plan
> The federal Act sets conditions for funding. Supplementary benefits, residence rules and amounts paid abroad are set province by province, so check the province before saying what is covered.
