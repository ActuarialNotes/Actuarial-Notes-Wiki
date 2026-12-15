# Community guidelines (draft)

Drafted 2026-12-15 for the live profile (`community-makeover.md` §3, roadmap X18). Phase 1 is
built: the rules as the app shows them are `quiz/src/lib/community/guidelines.ts`, worded for a
profile alone (Phase 1 has no posts), with *I am 18 or older* under them. D49 (18) and D50 (the
maintainer moderates alone) were settled on 2026-12-15. Part 1 is what a reader sees and accepts before their profile goes live; it follows
`writing-style.md` and goes through the `app-copy` skill before it ships. Part 2 is how it is
kept, for us. Part 3 is what is still open.

## 1. What the reader reads

> **Community guidelines**
>
> Community is where people studying for actuarial exams find each other. When your profile is
> live, other readers can see it and what you post. We check what is posted, and we remove what
> breaks these rules.
>
> 1. **Be kind.** Argue with ideas, not people. No harassment, insults, slurs or threats.
> 2. **Keep exams confidential.** Don't share, ask for or hint at the questions on an exam that
>    hasn't been released, including your own sitting. Released papers and the questions in
>    Actuarial Notes are fine to discuss.
> 3. **Don't help anyone cheat.** No answers for a project or assessment someone is being graded
>    on while it is open.
> 4. **Be yourself.** Don't pretend to be someone else, an examining body or an employer, and
>    don't claim a credential you don't hold.
> 5. **Keep personal details private.** Don't post anyone's address, phone number, workplace or
>    photos, including your own. Swap contact details only after a study-together request is
>    accepted.
> 6. **No selling.** No ads, referral links or paid tutoring pitches. Sharing something free is
>    fine.
> 7. **Keep it safe for work.** Nothing sexual, violent or illegal.
>
> **How we check.** New posts pass automatic word checks before they show. The first few posts
> from a new profile are read by a person before anyone else sees them. Anyone can report a
> post or a profile, and we read every report.
>
> **What happens if a rule is broken.** We hide the post and tell you which rule it broke. If it
> happens again, or the break is serious (threats, sharing exam questions, someone's private
> details), we pause your profile or close your account. You can ask us to look again from the
> notice.
>
> You can turn your profile off at any time in Settings. It disappears straight away.
>
> [ I agree ]  [ Not now ]

The rules are numbered so a removal notice can name one ("Hidden: rule 2, exam confidentiality").
Rule 2 is the one that matters most to this audience: the SOA and CAS both require candidates to
keep exam content confidential, and a breach can cost a candidate their result. The guideline is
written in our own words and doesn't quote or paraphrase either body's terms.

## 2. How it is kept (internal)

**Who must accept.** A reader accepts once, before the profile's first switch to *Live*. The
version accepted and the date are stored with the account. A new version of the guidelines asks
again on the next visit to Community, and the profile stays live meanwhile only if the change is
a wording fix (decided per version).

**What is checked, and how.**

| Layer | What it does | Where |
|---|---|---|
| Word rules | Hold a post or a handle that matches a block list (slurs, contact details, links outside an allowlist, and during an exam's window phrases that name its sitting) | Server, before insert, plain patterns like `community/topics.ts`. Never a model's judgment, by the app's rule |
| First posts held | A profile's first 3 posts wait in the queue for a person | `community_posts.status = 'held'` |
| Reports | Any reader, on any post or profile; categories mirror the 7 rules | Extends `content_reports` (`20260823_content_reports.sql`) or a sibling table with the same RLS shape |
| Rate limits | Posts per hour and study-together requests per day, per account | Server |
| Exam windows | While a sitting's window is open (`data/examSittings.ts`), posts in that exam's cohort that use words from the held list wait for review | Server, reads the sittings table |

**The queue.** One screen for the maintainer (or a named moderator) listing held posts and open
reports, oldest first, with Approve, Hide (choose the rule) and Pause profile. Every action is a
row in an append-only log: who, what, when, which rule. A reader's notice is written from that
row.

**Targets.** Held posts reviewed within 24 hours; reports within 48. If the queue can't keep up,
the fix is to narrow what can be posted, not to drop the review.

**What the app never does.** It never sends a private message on a reader's behalf, never shows
a profile that isn't live, and never shows how many reports a reader has had.

## 3. Open

- **D49** settled 2026-12-15: 18.
- **D50** settled 2026-12-15: the maintainer moderates alone. The targets above are what that
  allows; posting (Phase 3) waits on it.
- **D51** Whether free-text posting comes in Phase 3 at all, or Community stays replies, RSVPs,
  follows and study-together requests.
- The privacy policy and terms need a section for live profiles before launch (what is public,
  how long a hidden post is kept, deletion). Canadian (PIPEDA) and EU readers are in the
  audience.
