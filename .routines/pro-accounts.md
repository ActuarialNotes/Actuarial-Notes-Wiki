---
title: Review Pro and payments
when: monthly 18
runs: here
order: 3
needs: Supabase
---

Read only.

1. In Supabase, `user_subscriptions` and `pro_extensions`: how many accounts have Pro, by how they got it;
   those `past_due`; and those whose period ended but still read `active`, which means a webhook was
   missed.
2. Accounts whose Pro ends just before the exam date they set. List them with the command that would
   extend each (`docs/pro-extensions.md`), as a dry run. Running it with `--yes` is the maintainer's: it
   sends an email.
3. The Upgrade page's price and promises match what the app does today.

**Done when** the report has the counts and any account that needs a decision. Accounts are named in the
chat only.
