# Licensing

Copyright © Actuarial Notes and contributors.

Actuarial Notes is open source. The repository holds two kinds of work, each under its own
license, plus material that belongs to other people and keeps its owners' terms.

| What | License | Text |
|---|---|---|
| **Code**: the app (`quiz/`), the serverless functions (`api/`, `quiz/api/`), `supabase/`, `scripts/`, `simulations/`, and the build and test configuration | GNU Affero General Public License v3.0 or later (`AGPL-3.0-or-later`) | [`LICENSE`](LICENSE) |
| **Content we wrote**: concept pages, exam and requirement pages (our text, not the syllabus wording they quote), resource pages, guides, the vault's own practice questions (ids with `-an-`, and `p-901` to `p-964`), comprehension checks, the Assumptions Bank's tables, the generated figures and covers (`Media/Figures/`, `Media/Attachments/… - Cover.svg`), and the docs in `docs/` | Creative Commons Attribution-ShareAlike 4.0 International (`CC-BY-SA-4.0`) | [`LICENSE-CONTENT`](LICENSE-CONTENT) |
| **Third-party material**, listed below | Its owner's terms | Its source |

## What the two licenses mean in practice

- **Code (AGPL-3.0).** You may use, study, change and share it, including commercially. If you
  share a changed version, or **run a changed version as a website or service for others**, you
  must make your source available to its users under the same license.
- **Content (CC BY-SA 4.0).** You may copy, adapt and share it for any purpose, including
  commercially, if you credit Actuarial Notes, link to the license, say what you changed, and
  share your adaptation under CC BY-SA 4.0. A suitable credit:
  *"Based on Actuarial Notes (https://quiz.actuarialnotes.com), CC BY-SA 4.0."*

## Not covered by either license

These are in the repository so the app can cite, quote and teach from them. Neither license
above applies to them, and reusing them needs the owner's permission or your own fair use or
fair dealing.

- **Exam questions, solutions and examiner's reports** published by the Society of Actuaries
  (SOA), the Casualty Actuarial Society (CAS) and the Canadian Institute of Actuaries (CIA):
  every question in `questions/` that comes from a past paper or a sample set (everything but the
  vault's own questions named above), including its prompt, options, exhibits, answer key and the
  published solution or report it quotes, and the scans of their figures in `Media/Attachments/`.
- **Syllabus wording** transcribed from the SOA, CAS, CIA and The Institutes: the learning
  objectives, weights and reading lists on the exam and requirement pages, and
  `.syllabus/`.
- **Quotations** from textbooks, papers, standards and regulators' documents on concept and
  resource pages, and book jackets and other covers that are not generated (`Media/Attachments/`
  images not named `… - Cover.svg`).
- **Published data**: the life tables, price indexes and yield curves under
  `quiz/src/lib/tools/data/datasets/`, the OSFI filings under `quiz/src/lib/tools/data/filings/`
  and `.osfi/`, and the CAS's pass marks, each under the license its file records (for example
  the Open Government Licence – Canada, Statistics Canada's Open Licence, or the public domain for
  U.S. federal works).
- **Photos and maps**: the Wikimedia Commons photos in `quiz/public/community-photos/` (each
  under the license credited beside it in `quiz/src/data/communityPhotos.json`), the distribution
  plots in `Media/*.svg`, and Natural Earth's geography (public domain) in
  `quiz/src/data/communityMap*.json`.
- **Logos and product images** of other organizations in `quiz/public/` (`community-logos/`,
  `copy-sources/`, `review-sources/`, `store-products/`, `store-sellers/`), and reviews quoted in
  `quiz/src/data/storeReviews.ts`. These remain their owners' trademarks and copyrights.
- **Third-party packages** installed by `npm`, each under its own license.

## The name and logo

The licenses cover code and text, not the **Actuarial Notes** name or logo
(`quiz/public/actuarialnotes-logo-*`, the favicons). A fork or adaptation should use its own name
and logo and must not suggest it is the official Actuarial Notes.

## Contributing

By contributing to this repository you agree that your code is licensed under AGPL-3.0-or-later
and your content under CC BY-SA 4.0, as set out above.
