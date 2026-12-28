---
paths:
  - "quiz/src/lib/{seo,documentHead}*"
  - "quiz/src/hooks/{useWikiPageHead,usePageHead}.ts"
  - "quiz/index.html"
---

# SEO

- `docs/seo.md` — **how each page is found**: one record per exam, concept and resource
  page — and per practice question (`lib/seoQuestions.ts`, `/wiki/question/<id>`: the
  quiz's own card, answered in place with no setup screen — its static file and structured
  data the question, never its answer; concept and exam pages' static files link to it) — (`lib/seo.ts` — its title, and a description derived from the page itself: a
  concept's opening definition, an exam's counts, a textbook's facts and chapters),
  used three ways — the live head (`hooks/useWikiPageHead.ts`), a static
  `dist/wiki/<kind>/<slug>/index.html` per page with that head and a crawlable copy of
  the article, and the generated `sitemap.xml`. Also why a concept URL shows the concept
  and never redirects. Read before touching `lib/seo*.ts`,
  `documentHead.ts`, `usePageTracking`, `index.html`'s `page-head` markers, or
  `WikiConcept`.

- `seo.ts` / `seoPrerender.ts` / `seoPages.ts` / `documentHead.ts` — **SEO**
  (`docs/seo.md`). `seo.ts` is pure and runs in both the vite config and the app:
  `buildSeoPages` describes every public page from the vault (title, description,
  canonical path, breadcrumb, `noindex` for stubs), `pageHead` / `fallbackHead` say
  what the document head should hold, `headTagsHtml` writes it as HTML and
  `sitemapXml` the sitemap. The heads the app sets on its own (`fallbackHead`, `NOT_FOUND_HEAD`,
  the Store's, Tools' and Data Sources' heads, the site constants) live in `seoHead.ts`, which
  `seo.ts` re-exports: the app shell imports them from there, since `seo.ts` reads front matter
  with the YAML library. `seoPrerender.ts` is build-only (unified → a minimal hast
  serialiser): the crawlable article each page's static file carries. `seoPages.ts`
  looks the build's records up by route (`virtual:seo-pages`, wiki chunk only);
  `documentHead.ts` writes a head into the live document by the same selectors the
  static files use. Imports in `seo.ts` and everything it reaches are relative —
  which is why `findSyllabiForConcept` lives in `wikiParser.ts` (re-exported from
  `conceptMatch.ts`) and `examIds.ts` imports `./wikiParser`.
