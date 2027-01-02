---
title: Test whether the pages answer the questions
when: quarterly 03-25
runs: session
order: 5
needs: an Anthropic API key
---

This spends API credit, so it asks first.

1. Choose the exam nearest to `ready` whose bank hasn't been checked since its pages changed
   (`docs/content-plan.md` §3.9).
2. Work out the cost from that exam's last run, and **ask the maintainer before running**
   `./check-answerable` (in `simulations/`). No answer: record `blocked`.
3. Close the items it lists by rule 10 of the content plan: from the reading, never with the question's own
   numbers.

**Done when** the run's report and the closed items are in a pull request.
