---
paths:
  - ".syllabus/**"
  - "scripts/{actuarial_bodies*,syllabus_*,publication_readiness,find_concept_gaps,answerability_lib,beta_requirements,vault_links}*"
  - "simulations/**"
  - "*SOA).md"
  - "*CAS).md"
  - "*CIA).md"
---

# Content campaigns, syllabus pages and the simulated learner

- `docs/content-plan.md` — **the one plan for the vault's content** (it absorbed the CAS
  publication plan, the verification waves, the concept-gap and syllabus-pipeline leftovers):
  the eight gates `scripts/publication_readiness.py` measures for both bodies (page verified,
  every objective link lands on a written page, **no catch-all links** — one concept page
  standing in, under other names, for more than two objective lines — concepts verified,
  readings written and verified, a served question for every concept in the exam's own bank,
  the bank verified, and **G8 answerable**: every served question's requirements quoted on a page
  in its reach, re-read in code from the committed answerability record — see the simulated
  learner below), the rules every campaign keeps (read every link first, for the wrong page
  and the wrong country; the clean-up round's limits; never cite an unauthorized copy), where
  every exam stands, every open content item by workstream, the **phases** they are done in
  (1: ready means ready; 2: the converter, then the beta exams; 3: the SOA ASA prelims; 4: the
  rest), the missing concept pages in waves (its §3.3b; `find_concept_gaps.py --finish` orders the
  study guides by the fewest pages left to write), the content decisions, and the campaign records (the DISC redesign — one page per
  lettered section, written from the primary documents the course teaches — and Exam 7).
  `publication_readiness.py --hold` (CI, `content-validation.yml`) fails a PR that costs a
  `ready` exam a structural gate (G2, G3, G6) or takes a passage off a page that a `ready` exam's
  answerability record quotes (the quote guard: `relocate --apply`, then `resolve`, in the same PR),
  and warns on the rest. **Leaving development takes
  the beta bar** (its §1.1a, `--beta <exam>` / `--check-beta <exam>`): concepts covered, three
  different questions a concept, page and bank fact checked, no open critical, the app set up
  (`lib/examSetup.test.ts`); CI holds a promotion to it (`--hold --base`), and
  `scripts/beta_requirements.json` is its record (exams promoted before it, objective lines that
  need no concept). Run
  `publication_readiness.py --check <exam>` before promoting an exam in `examStatus.ts`. Read
  before starting any content campaign.

- `docs/syllabus-pipeline.md` — the **syllabus PDF → exam page** pipeline:
  `scripts/syllabus_extract.py` reads the examining body's syllabus into
  `.syllabus/<wiki id>/syllabus.json` (verbatim, hashed, no model), `scripts/syllabus_write.py`
  renders the page — every noun phrase of an objective linked to its concept page, or to the
  page that should exist — and `syllabus_lint.py` holds a page with a `syllabus:` block to its
  JSON word for word. It wrote the study guides of every SOA exam past FM (FAM, SRM, PA, ALTAM,
  ASTAM, ATPA and the 23 FSA exams, all `development`); P and FM keep hand-made pages. Its CIA
  reader (`--cia`) wrote the Canadian Institute of Actuaries' own pathway: ACIA Modules 1–2 and
  the Capstone Exam, and each FCIA track's two modules and three exams (`Exam F1PC (CIA).md`,
  `PC-M1 (CIA).md`, all `development`), whose one source is the syllabus document itself —
  the FCIA syllabi list no readings. The linker's links are then curated by hand: a re-render
  keeps a line's links while its words are unchanged, and `scripts/syllabus_plain.json`
  (`syllabus_plain.py list` / `record`) holds, per exam, the phrases read and left plain, which
  the lint stops asking about (its "Curating the links"). `scripts/syllabus_watch.py` compares every
  exam page with the syllabus its body posts today (CAS overwrites its outlines in place), and
  `.syllabus/seen.json` lists the documents read and found to change nothing. Read
  before touching `scripts/syllabus_*.py` or regenerating a page for a new sitting.

- `docs/simulated-learner.md` — the **simulated learner** (`simulations/`, `./run-learner`): a model
  playing a configured student (YAML profiles) who studies the vault and practices questions, so
  reports show where guides and questions fail which learners. The learner may see study pages and
  question stems/options only — enforced by an allowlist loader, a context guard and a tool-less,
  MCP-less headless Claude Code backend, and proven by `simulations/tests/test_isolation.py` (CI).
  Its working is never asked for or kept; what the guide taught is measured instead, by a **control
  learner** — the same student with no pages and no notes, put to the same questions — whose score
  is subtracted (`control.py`, the report's *What studying added*). Never edits the vault; only the
  run reports are committed. Beside it is the **answerability check** (`./check-answerable --exam
  <exam>`, `learner_sim/answerability.py`): no student — one model lists what each served question's
  official solution uses without seeing any page, a second quotes where the pages teach each item,
  and code checks every quote is really on the page; the report ranks the gaps by the page that
  should hold them. It is the better instrument for content gaps (on MAS-II the control learner,
  unstudied, outscored the studied one): run it before the learner, and fix a gap from the reading,
  never with the question's own numbers. Each run is merged into a committed record per bank,
  `simulations/answerability/<bank>.json`, which `scripts/answerability_lib.py` (standard library)
  re-reads against the vault as the publication gate **G8**: a quote still on its page, the page
  still tagged, one link away, on the exam's own syllabus (a page its learning objectives link) or
  on a prerequisite exam's page (the exam page's *Prerequisite knowledge* callout), or the item
  recorded `not-required`. Items are closed with its `resolve` /
  `not-required` commands, which refuse a quote that isn't on the page; `status --exam` lists
  what is open, and `relocate --exam` re-finds the quotes a page edit reworded (no model; `--apply`
  records only the safe ones, beside the quote they replace). A page edit re-finds its quotes in
  the same PR (content plan §1.2 rule 13).

- `docs/actuarial-bodies.md` — **the world's actuarial bodies and every exam they set** (roadmap C25),
  built from `scripts/actuarial_bodies.json` by `scripts/actuarial_bodies.py build`. Change the JSON,
  never the tables. Each body carries the four tests for covering it: open syllabus, open questions,
  English, and terms that allow the use. No body beyond the SOA, CAS and CIA is covered, and none
  starts before decision D65.
