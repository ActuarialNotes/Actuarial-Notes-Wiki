# Growth: CAS and DISC study guides

_Direction set by the maintainer, 2026-12-14. Roadmap item **G13** (Now, Growth lane)._

## The direction

**Grow where the buyers come from: the CAS and DISC study guides.** Both paying customers so far
are CAS candidates, and one of them found a DISC study guide through Google. Two customers are too
few to rule out SOA candidates, but the CAS and DISC guides are the only lead so far. The SOA's free
sample questions are everywhere, so an SOA candidate has less reason to pay for practice. A CAS
candidate past MAS-II has few free questions, and a DISC candidate has none: The Institutes sells
the DISCs' sample questions.

This is a direction for where effort goes, not a ban on SOA work. Nothing SOA is removed or
demoted. The rule while it holds: **when two pieces of work are worth the same, the CAS or DISC one
goes first.** Review it once there are ten paying customers.

## What the search traffic says (GA4, 1 Aug to 14 Dec 2026)

Sessions that landed from organic search, with bots and the team not removed (this is a direction,
not the usage report). 1,075 sessions in all.

| Landing page | Pages landed on | Sessions | Engaged | Sessions a page |
|---|---|---|---|---|
| DISC study guides | 3 | 47 | 46 | **15.7** |
| CAS exam study guides | 8 | 49 | 43 | 6.1 |
| SOA exam study guides | 25+ | 146 | 123 | about 4 |
| CIA study guides | 9 | 23 | 20 | about 2.5 |
| Concept pages | many | 160 | 117 | — |
| Resource pages | many | 197 | 163 | — |
| Question pages: SOA (P, FM, FAM, ALTAM, SRM, ASTAM) | many | 136 | 110 | — |
| Question pages: CAS and DISC | many | **11** | 8 | — |

Three readings:

1. **The DISC guides are the best search pages on the site.** Three pages, more landings each than
   any other study guide, and 46 of 47 sessions engaged. DISC-RM alone is the fifth most-landed
   page from search.
2. **CAS question pages are almost never found.** Thousands of CAS past-paper questions have pages
   of their own (G8), and they brought 11 sessions in four months, against 136 for the SOA's
   samples. What a CAS candidate searches for isn't known yet: that needs Search Console (G2).
3. **DISC landings started in late October** (ISO week 44): 8 to 11 a week for three weeks, 1 a
   week in the two weeks around the rename below, then 8 and 5 in the first two weeks of December.
   The dip began the week before the rename, so it isn't the rename's doing, but the December
   landings were still on the old addresses Google had indexed.

## Step 1 (done): the old DISC addresses answered 404

On 2026-11-28 the pages for requirements that aren't exams were renamed (`Exam DISC-RM (CAS).md`
→ `DISC-RM (CAS).md`). The app redirects the old address, but only once it has run: the server
answered **HTTP 404** for `/wiki/exam/Exam+DISC-RM+(CAS)`, because no static file was there
(`quiz/vercel.json` sends a missing page under `/wiki/exam/` to `404.html`). Google drops a page
that answers 404. The address Google had indexed for the best search pages on the site was going
out of the index.

Fixed 2026-12-14: the build writes a page at every old address (`movedSyllabusPages` and
`movedPageHtml` in `lib/seo.ts`, written by `seoPagesPlugin`). It answers 200 with a zero-second
refresh to the new address, which Google reads as a permanent redirect, the new address as its
canonical, and `noindex` on itself. 26 addresses: the three DISCs, the VEEs, ASF, ATPA, the SOA's
modules, COP and the CIA's modules. `seo.test.ts` holds every one to `renamedSyllabusPage`.

**For the maintainer, once deployed** (needs Search Console, G2):
- In URL Inspection, request indexing of the three new DISC addresses
  (`/wiki/exam/DISC-DA+(CAS)`, `DISC-RM+(CAS)`, `DISC-IA+(CAS)`), and inspect one old one to
  check Google sees the redirect.
- In Page indexing, check *Not found (404)* for other old addresses still listed.

## The plan

In order. Each step names the roadmap or content-plan item it moves.

| # | Step | Item | Who |
|---|---|---|---|
| 1 | Old DISC and requirement addresses redirect instead of 404 | G13 | ✅ 2026-12-14 |
| 2 | **Search Console**, so we know what CAS and DISC candidates type. Then the path-preserving `wiki.actuarialnotes.com` redirect | G2, moved to Now | Maintainer |
| 3 | **The DISCs and the CAS exams first in Phase R.** Step 5's page re-checks start with the three DISCs (their pages are their own, so checking them first costs no rework), then MAS-I, Exam 5, MAS-II, Exams 7, 9 and 8, then P, FAM and SRM. The *Beta* tag on a landing page is what a searcher sees first | content plan Phase R | Sessions |
| 4 | **Measure by body.** The usage report splits search landings, sign-ups, trials and Pro by the body of the exam landed on (CAS, DISC, SOA, CIA), so the next customer says something | `usage-report.md` | Sessions |
| 5 | **A DISC landing leads somewhere.** A DISC study guide's visitor is shown the bank's practice questions on the page they landed on: the DISCs have no free questions anywhere else, which is the reason to come back and to pay | G11's pattern | Sessions, after 4 |
| 6 | **CAS question pages that are found.** Once Search Console shows the queries, name and describe CAS question pages the way candidates search (by reading and topic, not only by sitting) | G8, `seo.md` | Sessions, after 2 |
| 7 | **More DISC questions.** DISC-DA has 70 questions against DISC-RM's 146 and DISC-IA's 221; write to its objectives with the `question-writer` skill | content plan | Sessions |

What waits: the SOA ASA prelims' Phase 3 work past what Phase R needs, the FSA modules (C10) and
new CIA content. None is stopped; each goes after a CAS or DISC piece of the same worth.
