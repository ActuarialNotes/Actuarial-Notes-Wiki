// Short words the notes write that a voice should say in full: "UW Expenses"
// is read "underwriting expenses", never "U W expenses". Every voice reads
// through here — the browser voice, the Listen recordings and the daily
// podcast — because the Listen pipeline (listenTokens.ts, mathSpeech.ts) calls
// it for prose and for the words inside `\text{…}`. Only the spoken text
// changes: the page still shows the short form.
//
// Add an entry only when the short form is never meant letter by letter in the
// vault (LAE and IBNR are said as letters, so they stay out). Matching is by
// whole word and case: `UW` expands, `uw` and `UWX` don't. Adding an entry
// changes the scripts of the pages that use it, so their recordings are made
// again (docs/listen-recordings.md, docs/daily-podcast.md).

export const SPOKEN_ABBREVIATIONS: Readonly<Record<string, string>> = {
  UW: 'underwriting',
  Ult: 'ultimate',
  Dev: 'development',
}

const WORD_RE = /(?<![A-Za-z0-9])[A-Za-z]+(?![A-Za-z0-9])/g

/** `text` with every listed short word said in full. */
export function expandAbbreviations(text: string): string {
  return text.replace(WORD_RE, w => SPOKEN_ABBREVIATIONS[w] ?? w)
}

/** The full form of `word` when it is one of the listed short words, else undefined. */
export function spokenAbbreviation(word: string): string | undefined {
  return Object.prototype.hasOwnProperty.call(SPOKEN_ABBREVIATIONS, word) ? SPOKEN_ABBREVIATIONS[word] : undefined
}
