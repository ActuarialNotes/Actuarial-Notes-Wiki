---
title: Fact check the next batch
when: weekdays
runs: session
order: 2
---

1. Choose one packet, about ten pages that share a reading, in this order:
   - a page with an open critical finding (`python3 scripts/verify_targets.py --limit 10`)
   - the exam that `docs/content-plan.md` Phase R step 5 is on. Its pages are brought to §3.3c's standard
     first, so each is checked once
   - otherwise `python3 scripts/verify_targets.py --by-source --limit 10`

   An open pull request may already hold some of them. Leave those out.
2. Run `/validate` on that packet, by `.claude/commands/validate.md`. Its rules decide everything: a page
   is `verified` only from a source read in this session.
3. Regenerate the status page: `python3 scripts/generate_validation_status.py`.
4. Open the one pull request `/validate` describes.

**Done when** the pull request is open, with any critical finding at the top, and `verify_check.py`
passes.
