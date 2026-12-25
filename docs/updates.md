# Updates

`/updates` is a public page of weekly posts: what changed in the app, and which study notes were
corrected, added and fact checked. Built 2026-12-25 from Idea 94 ("What changed this week"),
widened by the maintainer to a development blog. It is linked from the account menu and from You.

Decided with the maintainer: it lives at `/updates`; they write each post's introduction and
Claude writes the rest; a notice on Today for a page the reader has studied ("We corrected…") is
for later.

## A post is two files

`Updates/<the week's Monday>.md` is the words and `Updates/<Monday>.json` the figures. A week runs
Monday to Sunday, UTC.

```markdown
---
title: "You can now study from 25 more exams"
summary: "Partly right answers earn points, and the Jobs map covers more employers."
tiles_label: "The 25 exams that moved to Beta this week"   (the picture, said to a screen reader)
tiles: FSA-CP311, CAS-6=6I                                 (exam_progress keys; `=` a label of its own)
---

## Introduction      the maintainer's. Empty, or only a comment: the post is a draft
## Lead              a paragraph under the picture
## In the app        `### Item`, `{Pro}` after its name for a Pro feature
## Corrected         `### <vault path>`, then `- Before: …` and `- Now: …`
```

An item may hold a ` ```marks ` block, one `7/8 1 point` a line, drawn as squares.

**A post is public once its introduction is written.** `collectUpdates` in `quiz/vite.config.ts`
leaves drafts out of a production deploy (`VERCEL_ENV=production`). Every other build, a preview
deploy included, shows them marked **Draft**. The account menu's and You's rows are drawn only when
there is a post to open (`virtual:updates-live`).

## The figures

`python3 scripts/weekly_update.py count --week 2026-12-21` reads git and the VERIFY logs
(`docs/verification.md`). Nothing in the `.json` is typed by hand.

- **Corrected**: a page readers already had, on which a finding above `nit` was resolved that week.
  A page written and corrected in the same week isn't listed, nor one since removed.
- **Added**: a question, concept page or reading that wasn't there when the week began. A renamed
  file isn't new.
- **Fact checked**: a page a check marked `verified` that week.
- Each is counted for every exam it is on: a question for its bank's, a concept or reading for the
  exams whose syllabus page links it.

The merge history decides what was there when the week began, so the script needs a full clone, and
a finished week should be counted once it is over: a `.json` whose `through` is before the Sunday
can't be published. `check` holds every post to these rules (CI: `content-validation.yml`).

## The page

`quiz/src/lib/updates.ts` (pure, tested) reads the two files at build time into `virtual:updates`;
`pages/Updates.tsx` draws the list and a post. The study notes can be narrowed to the exam in focus
(`?exams=yours`), and the lists opened ride the address (`?open=corrected added`). A concept opens
in the reader over the post; a question, syllabus or reading opens its own page. A public post has
a static page and a sitemap entry (`docs/seo.md`).

## Each week

The `weekly-update` skill is the procedure: count, read, write, check, hand over. The maintainer
adds the introduction to the `.md` and merges.
