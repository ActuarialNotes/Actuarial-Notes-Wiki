/**
 * What a wiki page's article parses: the page's markdown with its frontmatter
 * and breadcrumb gone, its math delimiters normalised (lib/vaultMath.ts), an
 * exam page's source-material callout lifted out for its shelf, and the
 * wikilinks rewritten. `WikiArticle` renders it; Fact Check's marks are offsets
 * into it (lib/factCheckMarks.ts), which is why it is one function both call.
 */

import { normalizeVaultMath } from './vaultMath'
import { extractSourceMaterial } from './sourceMaterial'
import { BREADCRUMB_RE, rewriteWikilinks, stripFrontmatter } from './wikiMarkdown'

// Insert a blank blockquote line before a numbered-list item that immediately
// follows a paragraph line in the same blockquote, so remark-gfm creates <ol>
// instead of treating the number as continuation text.
function fixBlockquoteOrderedLists(md: string): string {
  return md.replace(
    /^(> *(?!\d+\. )[^\n]+)\n(> *\d+\. )/gm,
    '$1\n>\n$2',
  )
}

// Strip block-level HTML divs that publish.js embeds for metadata / layout.
// react-markdown renders them as literal text without rehype-raw, so they must
// be removed before parsing.
function stripHtmlBlocks(md: string): string {
  return md
    // Multi-line block divs at line start (exam-nav, concept-nav, SVG wrappers …)
    .replace(/^<div\b[\s\S]*?<\/div> *\n?/gm, '')
    // Single-line divs inside blockquote lines (highlight-upcoming)
    .replace(/^> *<div\b.*?<\/div> *\n?/gm, '')
}

/** What the article's parser reads, and the source-material shelf lifted out of it. */
export function prepareArticle(markdown: string) {
  // Math delimiters first: the vault is written for Obsidian, whose parser is
  // looser than remark-math's. See lib/vaultMath.ts.
  const stripped = normalizeVaultMath(stripFrontmatter(markdown).replace(BREADCRUMB_RE, ''))
  // An exam page's source-material callout becomes a gallery of resource
  // cards; lift its entries out before the wikilinks are rewritten.
  const { markdown: body, entries, objectiveFilter } = extractSourceMaterial(stripped)
  return {
    processed: stripHtmlBlocks(fixBlockquoteOrderedLists(rewriteWikilinks(body))),
    sourceMaterial: entries,
    body,
    objectiveFilter,
  }
}

/**
 * The text the article's parser reads for a page's markdown — what Fact
 * Check's marks are offsets into (`lib/factCheckMarks.ts`).
 */
export function articleSource(markdown: string): string {
  return prepareArticle(markdown).processed
}

