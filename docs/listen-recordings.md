# Listen recordings — a studio voice for a concept page

The Listen view reads a concept aloud and highlights each word as it is spoken. A **recording**
is a pre-made voice-over of one concept page, played with the same highlight. Recordings are
made with **Kokoro-82M** (Apache-2.0, the podcast's open-source voice, `af_heart`) for every
concept page by a nightly workflow; ElevenLabs can still make one by hand.

**Who hears what** (`ListenView`): a **Pro** reader hears the recording by default, and Google's
voice on a page with no current recording. The voice label in the control bar is a switch for
them: *Browser voice* or back to the Pro voice, kept in the browser (`listenVoice` in
`hooks/useListenCarry.ts`). A reader without Pro hears the browser's voice, and no manifest is
fetched for them.

## How it fits together

```
Concepts/<Name>.md ──► listenTokens.ts ──► SpeechSegment[] ──► listenNarration.ts ──► the script
                         (words, math tokens)   (mathSpeech.ts reads the equations)      │
                                                                                         ▼
                              quiz/public/listen/<slug>.json ◄── scripts/listen-recording.mjs ◄── ElevenLabs
                              quiz/public/listen/<slug>-<hash>.mp3     (generate, or build from a transcript)
                                          │  (git-ignored)
                                          ▼  `upload`
                              Supabase Storage, public bucket `listen`  ──►  the app plays it
```

- **One script, three readers.** The browser voice, the Google voice and the recording all speak
  the same `SpeechSegment`s, so an equation is read the way `lib/mathSpeech.ts` says it, whichever
  voice is on. Fix how an equation sounds *there*, then re-record.
- **The manifest** (`<slug>.json`): `hash` of the script, the audio file's name, and `marks` — for
  every token, `[tokenIndex, startSeconds]`. A token's start is when the voice begins its first word.
- **Where it lives.** Recordings are **not in git**. They are in a public Supabase Storage bucket,
  `listen` (`supabase/migrations/20261011_listen_recordings_bucket.sql`; no write policy, so only the
  service role can write). The audio is named `<slug>-<hash>.mp3`, so it is cached for a year and a
  re-recording is a new URL; the manifest is the one file that changes under a name, cached for a
  minute. The app reads `VITE_SUPABASE_URL/storage/v1/object/public/listen/` unless
  `VITE_LISTEN_BASE_URL` says otherwise (`/listen` on a dev server serves the local folder).
- **The player** (`useListenRecording` → `useListenSpeech`'s `studio` engine) plays the mp3 and
  reads the highlight off `audio.currentTime` every animation frame (`timeupdate` is too slow for
  a short word). Skip / back seek to a paragraph's first mark; speed changes in place.
- **A stale recording is never played.** `readRecording` checks the manifest's `hash` against the
  script the page produces *now*; edit the page (or `mathSpeech.ts`) and Listen falls back to the
  live voices until the recording is made again. Concepts with no recording are untouched.

## Making one

```bash
cd quiz
node scripts/listen-recording.mjs script "Probability"        # the exact text the voice is given

# Kokoro (what the nightly workflow runs): one paragraph a line, each word timed by the model
# (scripts/podcast_tts_kokoro.py), lined up with the script's tokens like a transcript.
KOKORO_MODEL=… KOKORO_VOICES=… node scripts/listen-recording.mjs kokoro "Probability" [--upload]
# Every concept page whose served recording is missing or stale, uploading each as it is made
SUPABASE_URL=… SUPABASE_SERVICE_ROLE_KEY=… KOKORO_MODEL=… KOKORO_VOICES=… \
  node scripts/listen-recording.mjs sync [--concepts "A,B"] [--budget-minutes 240]

# A. API key: audio + per-character timestamps in one call (mp3_44100_64, ≤ 4,500 characters)
ELEVENLABS_API_KEY=… node scripts/listen-recording.mjs generate "Probability" --voice <voice_id>

# B. Audio made elsewhere (ElevenLabs app / MCP connector) + a Scribe word transcript of it
node scripts/listen-recording.mjs build "Probability" --audio take.mp3 --words words.json \
  --voice-id <id> --voice-name "<name>" --model eleven_v4

# Put what was made into object storage (all of it, or one concept's)
SUPABASE_URL=… SUPABASE_SERVICE_ROLE_KEY=… node scripts/listen-recording.mjs upload ["Probability"]
```

`upload` sends the audio first and the manifest last, so a manifest never names a file that isn't
there. Superseded audio (an older hash) is left in the bucket; sweep it occasionally. To hear local
recordings on a dev server before uploading: `VITE_LISTEN_BASE_URL=/listen npm run dev`.

`build` lines the script's words up with the transcript (longest common subsequence), prints how
many spoken tokens it matched and which it didn't hear, and refuses below 90%. Probability's
recording matched 153 / 153 and Bayes' Theorem's 158 / 158.

`.github/workflows/listen-recordings.yml` runs `sync` nightly (and by hand, optionally for named
concepts), with the same Kokoro model files and secrets as the podcast's workflow. Kokoro read
Probability in about 50 s of CPU time on a 4-core machine (196 s of audio, 422 tokens, every
spoken token matched), so the first backfill of the ~1,400 pages takes several nights.

## Status and open decisions

- **Voice / model:** Kokoro-82M `af_heart`, 48 kb/s mono MP3 (the podcast's encoding). The
  earlier ElevenLabs test used Bella (`hpp4J3VqNfWAUOO0d1Us`), `eleven_v4`.
- **`generate` is untested** — there was no API key in the build environment; `build` is what
  produced Probability's recording. The alignment maths both use is unit-tested.
- **Not yet uploaded.** As of 2026-11-30 the project has no `listen` bucket: the bucket migration
  has to be applied before the workflow can upload, and until then Listen finds no manifest and Pro
  hears Google's voice.
- **Access:** Pro only, and Pro's default voice (above).
- **Long pages:** Kokoro has no length limit (it reads line by line). `generate` refuses a script over 4,500 characters; splitting (with
  `previous_text` / `next_text` for continuity) is not built.
- **Digits stall the voice.** In Bayes' Theorem's worked example (`0.40 times 0.20 plus …`) `eleven_v4`
  pauses ~1.7 s before each number. If it grates, spell the numbers out in `mathSpeech.ts`, or try
  `eleven_v3` / `eleven_multilingual_v2`.
- **Known reading quirk:** `your $|S|$` is spoken "your the size of S" — a possessive before an
  inline set size. Rare; fixing it means rewording the page or special-casing the article.
