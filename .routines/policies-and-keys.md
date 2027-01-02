---
title: Review policies, keys and domains
when: yearly 01-28
runs: here
order: 2
needs: Supabase
---

Most of this is the maintainer's to do. Prepare the list.

1. The Privacy Policy and Terms against what the app does now: each table that holds something about a
   reader, each outside service, each email. Draft the changes in a pull request.
2. Deleting an account removes its rows from every table added this year
   (`supabase/functions/delete-account`).
3. What to renew or rotate, by name and never by value: the domains, and the keys for Stripe, Resend,
   Supabase, ElevenLabs and the scheduled jobs, with where each is changed.
4. Exam bodies' terms for reusing their questions: any that changed.

**Done when** the maintainer has one checklist, and the drafts are in a pull request.
