# Actuarial data in the AI connector

_Written 2027-01-01. A proposal (roadmap §3.4, **A23**), not built. Read `ai-connector.md` and
`actuarial-tools.md` §4.11 first._

The maintainer asked us to do what **ActuaryMCP** (mcp.actuary.meridianbridgegroup.com, Meridian
Bridge Group) does: give Claude and ChatGPT the published tables an actuary looks up, so they stop
answering from memory.

## 1. What they have, and what we have

Read from their public pages on 2027-01-01. Their page counts 20 tools and names two
(`search_tables`, `lookup_rate`). The endpoint answers 401 without an account, so the other 18 are
unknown. We didn't register or read their source code.

| They offer | We have | Gap |
|---|---|---|
| 3,000+ SOA mortality tables (their count), by age and duration | Two population life tables: NCHS, Statistics Canada | **Large.** No CSO, VBT, annuity or pension table |
| NAIC VM-20 default costs and spreads (Tables A, F, G) | Nothing | **Large** |
| FRED rates, described as real time | The Treasury's month-end par curve. Our copy's last day is 2026-10-09 | **Stale**, and no daily curve |
| Moody's, S&P, Fitch and NAIC rating conversions | Nothing | Small |
| A landing page: one address, one example, three steps | The address, in a Settings popup | **Large**, and the cheapest to close |
| An account (name, work email, company, department) or Google sign-in | No sign-in | Ours is easier |
| — | Syllabi, concepts, practice questions, calculators, OSFI filings, the Assumptions Bank | Ours is broader |

### What their own example teaches

Their page asks for *q* at 45, "2017 CSO ANB unloaded nonsmoker", male. We checked it against the
SOA's files:

- All six rates they show are right. The sources line is not: it cites tables 3341, 3343 and
  **3345**, and 3345 is *Preferred **Female***. The Preferred Male rates are in **3342**.
- The AI answer they call "off by 6.9x" (0.001720) is the Residual Standard **ultimate** rate in
  table 3343. The question never said which class or duration.

So two things matter more than the number of tables: **the source is written by code, never by the
model**, and **an underspecified question gets the choices, not one rate**.

## 2. Terms: what we may publish

| Source | What its terms say (read 2027-01-01) | So |
|---|---|---|
| US Treasury par yields | Public domain; already bundled | Build now |
| Federal Reserve Board (H.15) | "in the public domain and may be copied and distributed without permission"; cite the Board. Some series belong to others | Build now, Board series only |
| FRED | Bars storing or caching its content, and redistributing it without written permission | **Don't use.** Read the original publisher |
| SOA tables (mort.soa.org) | Provided "for informational purposes only". Neither grants nor forbids redistribution | Ask. Decision D66 |
| NAIC VM-20 tables | A disclaimer and an indemnity, no grant; partly "information provided by various third-parties" | Ask. Decision D67 |
| Bank of Canada benchmark yields | The Valet API marks them proprietary to CanDeal | Leave out |
| Bank of Canada zero-coupon curves; CIA tables | Not checked | Phase 4 |

This is our reading, not legal advice. `actuarial-tools.md` §14 already holds a dataset back until
its terms are confirmed, and D3's default is to leave the SOA's tables out. This plan keeps both.

## 3. The plan

### Phase 1: a front door, and current rates (needs nobody's permission)

1. **`/connect`, a public page**, prerendered for search like the other static pages (`seo` rule).
   The address and Copy first, then one worked exchange, then the steps for Claude, ChatGPT and
   Claude Code. `AiAssistantsSheet` links to it. Every figure on it comes from a run of the
   engine at build time, so the example can't go stale or cite the wrong table.
2. **Current Treasury rates.** `dataset_extract.py` gains a daily curve for the last 12 months
   (month-ends before that). A weekly workflow re-runs it and opens a PR, as
   `actuarial-tools.md` §4.11 planned. Runs stay reproducible: the edition is in the input hash.
3. **Say how old a figure is.** A Yield Curve result whose date asked for is after the edition's
   last day warns with the number of days between them.
4. **Server instructions and the skill** name the new coverage. They already tell the model not to
   quote a published figure from memory.

Done when: the page is live and indexed, a run asked for yesterday's 10-year is at most a week
behind, and the connector's tests pass in both protocol eras.

### Phase 2: rate tables (built behind a flag; opened by D66)

1. **Write to the SOA first.** Ask for permission to serve single lookups with the table's name,
   number and link, and separately to redistribute whole tables. Draft in §5.
2. **The reader.** `lib/tools/data/rateTable.ts` parses the SOA's XTbML: aggregate, ultimate,
   select-and-ultimate and two-dimensional improvement scales. Tested against the SOA's own pages.
3. **The index.** `scripts/rate_table_index.py` lists each table's number, name, provider, usage,
   nation and age range. No rates in it. We publish a table count only once this has counted them.
4. **Two tools.**
   - `find_rate_table` (connector): words in, up to 10 matching tables out, with what tells them
     apart (sex, class, smoker, ANB or ALB, loaded or unloaded).
   - `data.rate_table` (engine, so `run_tool` and the app's Data Sources): table, age, duration →
     the rate. On a select-and-ultimate table a missing duration returns the select **and** the
     ultimate rate, labelled. The source line is the file's own name and number.
5. **Installed, not carried.** A table is fetched when a run names it, as an OSFI filing page is
   (`installFilingPage`). The SOA's server sends no CORS header, so the app reads through a small
   function. The file's sha256 joins the run.

Done when: 2017 CSO, 2015 VBT, CPM2014 and Pri-2012 lookups match the SOA's pages at every age,
the six figures in §1 come back with the right table numbers, and D66 is settled.

### Phase 3: VM-20 (opened by D67)

Tables A, F, G, H, I, J and K from the NAIC's `.xlsx` files, one edition per year, through
`dataset_extract.py`. Two tools: **PBR Spread** (rating, weighted average life, date → default cost
and spread) and **PBR Rating** (an agency rating → its PBR numeric rating, from Table K). That covers
rating conversion without inventing a mapping between agencies.

### Phase 4: what neither of us has

- **Canada**: the CIA's tables and the Bank of Canada's zero-coupon curves, once their terms are read.
- **Lookups that lead somewhere**: a rate table feeding Survival Probability, Net Premium and the
  other life tools planned in `actuarial-tools.md` §4.9, and the concept page beside each result.

## 4. What we don't copy

- **An account or an API key.** The connector stays public and read-only.
- **"No hallucination."** A model can still misquote a correct result. We say where each figure is from.
- **Their words, layout or code.**
- **Twenty tools.** Every tool's description takes room in the assistant's context. This adds one
  connector tool; the rest run through `run_tool`.

## 5. Decisions and the letter

| # | Decision | Default |
|---|---|---|
| D66 | SOA tables: wait for a written yes, serve single lookups with a link while we wait, or leave them out | Ask, and keep the flag off until they answer |
| D67 | NAIC VM-20 tables: the same question | Ask, and keep them out until they answer |

Draft to the SOA, for the maintainer to send:

> Actuarial Notes is a free study site for the actuarial exams. We would like people to be able to
> look up a rate from your Mortality and Other Rate Tables through our site and its AI connector.
> Each answer would show the table's name and number and link to its page on mort.soa.org.
>
> May we (1) serve single lookups this way, and (2) keep a copy of the table files so that lookups
> don't load your server? If you require particular wording or a notice, we'll use it.

## 6. Risks

- **The SOA says no, or doesn't answer.** Phase 1 stands by itself. The reader could still open an
  XTbML file the person downloaded, which needs nothing republished.
- **A life-and-annuity feature on a study product.** It serves the SOA's life and retirement exams
  and practitioners using Tools. If the exams come first, stop after Phase 1.
- **A table changes at the source.** The sha256 in each run shows it.
- **mort.soa.org is slow or down.** The tool says the table couldn't be read. It never falls back to
  a remembered figure.
