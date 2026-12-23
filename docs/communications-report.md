# The communications report

How much email the app sends, of what kind, to whom, and what readers send back. It is the
usage report's sibling (`docs/usage-report.md`): the same private config, credentials and
privacy rules, and it only reads.

```bash
python3 scripts/usage_report/comms.py --mail mail.json --notes notes.html
```

It writes `usage-reports/<end>/comms.html` and `comms.json` (git-ignored: they hold what
readers wrote). `--from-data comms.json` draws the page again without pulling, `--previous
<last page>` prints what changed, and `--notes` is the "What to do" section, written fresh
each time from the figures. Tests: `scripts/test_comms_report.py`.

## Counting the email

| Email | Sent by | Counted from |
|---|---|---|
| Confirm your email address, Reset your password | Supabase Auth, over Gmail SMTP | `--mail`: the sending mailbox's Sent folder |
| Daily study plan | `daily-plan-email` | `--mail`: the copies in a team mailbox |
| Exam countdown | `exam-countdown-email` | `exam_countdown_emails` |
| Pro extended | `extend-pro` | `pro_extensions.emailed_at` |
| Reply to a report | `report-reply` | `content_reports.reply_emailed_at` |

`mail.json` holds Gmail message IDs: `{"signup": [...], "password": [...], "daily": [...]}`.
Search by subject ("Confirm your email address", "Reset your password", and "Study Plan is ready"; before the template of 2026-12-22, "Confirm your account" and "Your study
plan for") and
page through every result. Gmail's own estimate of how many there are is wrong by
several times, so count the IDs. An ID holds the time the message was made
(`gmail_day` in `comms.py`), so no dates need copying.

- **The daily plan has no send log.** `user_email_prefs.last_sent_date` is the last day only.
  The count is one mailbox's copies, and the page says when other accounts get it too. Once
  readers receive it, this count is too low to use: add a send log first.
- **Resend's own log isn't read** (no key), so opens, bounces and failures are unknown.
- **The countdown's waiting readers** come from the job's last trial run, which the database
  keeps for about six hours. Run the report after 15:17 UTC the same day, or the page leaves
  the number out.

## Counting what readers send

`app_feedback` (Send feedback) and `content_reports` (Report an issue). A message is the
**team's** when its account is in `team_emails`, matched on a hash so no address is in a query.
A signed-out message is the team's when Google Analytics shows only the team's tagged devices
on that page in that minute. Every message is listed, the team's included, so a wrong label
can be seen.
