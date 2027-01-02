#!/usr/bin/env node
// Typeset an exam's printed workbook: a coil-bound US Letter book, one
// concept to a spread (more for the longest), ruled notes along the foot of every page
// (docs/study-guide-book.md).
//
//   npm run book -- [--exam "Exam P-1 (SOA)"] [--out <folder>] [--draft] [--mono] [--covers]
//
// Writes interior.pdf (single pages at trim size), cover-front.pdf,
// cover-back.pdf (with bleed) and book.json (the page count and where each
// concept is). It stops if a concept isn't fact checked: a printed page can't
// be corrected. --draft builds anyway. The pages carry the exam's own accent
// colour (lib/examColors.ts); --mono prints them in black, which is cheaper.
// --covers makes the two covers alone.

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'esbuild'
import { toHtml } from 'hast-util-to-html'
import katex from 'katex'
import QRCode from 'qrcode'
import rehypeKatex from 'rehype-katex'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import { unified } from 'unified'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const VAULT = path.resolve(ROOT, '..')
const require = createRequire(import.meta.url)

const args = process.argv.slice(2)
const flag = name => args.includes(`--${name}`)
const option = (name, fallback) => { const i = args.indexOf(`--${name}`); return i < 0 ? fallback : args[i + 1] }
const EXAM = option('exam', 'Exam P-1 (SOA)')
const OUT = path.resolve(option('out', path.join(ROOT, 'book-out')))
const EDITION = option('edition', String(new Date().getFullYear() + (new Date().getMonth() >= 10 ? 1 : 0)))

/** The app's own modules, bundled for Node. */
async function appModules() {
  const out = await build({
    stdin: {
      contents: `export * from './src/lib/printBook'
        export { bookDistributions } from './src/lib/printDistributions'
        export { workbookProblems } from './src/data/workbookProblems'
        export { workbookOutcomes } from './src/data/workbookOutcomes'
        export { parseQuestion } from './src/lib/questionParser'
        export { normalizeVaultMath } from './src/lib/vaultMath'
        export { remarkDisplayFormulaBoxes } from './src/lib/displayMath'
        export { examAccentVivid } from './src/lib/examColors'
        export { coverArt } from './src/lib/coverArt'
        export { examCoverHue, examCoverMotif } from './src/lib/examCover'
        export { examMonogram } from './src/lib/examLogo'
        export { wikiExamIdToProgressKey } from './src/lib/wikiParser'
        export { toSlug } from './src/lib/wikiRoutes'
        export { SITE_ORIGIN } from './src/lib/seoHead'`,
      resolveDir: ROOT, loader: 'ts',
    },
    bundle: true, format: 'esm', platform: 'node', write: false, logLevel: 'silent',
    alias: { '@': path.join(ROOT, 'src') },
  })
  return import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString('base64')}`)
}
const { buildBook, workbookProblems, workbookOutcomes, parseQuestion, normalizeVaultMath, bookFormulas, bookDistributions, standardNormalCdf, calculatorExamples, keyCaps, CALCULATOR_SETUP, remarkDisplayFormulaBoxes, toSlug, SITE_ORIGIN, CONCEPT_HREF, examAccentVivid, coverArt, examCoverHue, examCoverMotif, examMonogram, wikiExamIdToProgressKey } = await appModules()

const EXAM_KEY = wikiExamIdToProgressKey(EXAM.match(/^(?:Exam )?(.+?) \(/)?.[1] ?? '')
const ACCENT = examAccentVivid(EXAM_KEY) ?? '#000'
const INK = flag('mono') ? '#000' : ACCENT
const TINT = flag('mono') ? '#f1f1f1' : `color-mix(in srgb, ${ACCENT} 8%, #fff)`
const RULE = flag('mono') ? '#aaa' : `color-mix(in srgb, ${ACCENT} 38%, #fff)`

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const el = (tagName, className, children, properties = {}) =>
  ({ type: 'element', tagName, properties: { className: [className], ...properties }, children })

// ── Fonts: open licences only, since they are embedded in a book that is sold ──
const fontUrl = f => pathToFileURL(path.join(ROOT, 'node_modules/@fontsource/source-sans-3/files', `source-sans-3-latin-${f}.woff2`)).href
const FACES = [['400-normal', 400, 'normal'], ['400-italic', 400, 'italic'], ['600-normal', 600, 'normal'], ['700-normal', 700, 'normal']]
const fontCss = FACES.map(([f, w, s]) => `@font-face{font-family:Book;font-weight:${w};font-style:${s};src:url(${fontUrl(f)})}`).join('')
  // The plots' Greek letters.
  + `@font-face{font-family:Book;font-weight:600;src:url(${fontUrl('600-normal').replace('-latin-', '-greek-')});unicode-range:U+0370-03FF}`

/** A figure as inline art in the book's font: an <img> can't see the page's fonts. */
function figure(file) {
  const svg = readFileSync(path.join(VAULT, file), 'utf8')
  const face = FACES.filter(f => f[2] === 'normal').map(([f, w]) => {
    const data = readFileSync(fileURLToPath(fontUrl(f))).toString('base64')
    return `@font-face{font-family:Book;font-weight:${w};src:url(data:font/woff2;base64,${data})}`
  }).join('')
  const own = svg
    .replace(/@media \(prefers-color-scheme: dark\) \{\s*:root \{[^}]*\}\s*\}/, '')
    .replace(/font-family:[^;]*;/g, 'font-family: Book, sans-serif;')
    .replace('<style>', `<style>${face}`)
    .replace(/--s1: #000000/g, `--s1: ${INK}`)
  return `data:image/svg+xml;base64,${Buffer.from(own).toString('base64')}`
}

// ── Markdown → HTML ──────────────────────────────────────────────────────────
const CALLOUT = /^\[!(\w+)\][-+]?[ \t]*/

/** Callouts as cards, links as marked words, pictures as figures. */
function bookPieces() {
  const visit = node => {
    if (!node.children) return
    node.children.forEach(visit)
    if (node.tagName === 'a') {
      const href = decodeURI(node.properties.href ?? '')
      node.tagName = 'span'
      node.properties = href.startsWith(CONCEPT_HREF) ? { dataC: href.slice(CONCEPT_HREF.length) } : {}
    }
    if (node.tagName === 'img') node.properties = { src: figure(decodeURI(node.properties.src)), className: ['figure'] }
    if (node.tagName !== 'blockquote') return
    const kids = node.children.filter(k => k.type === 'element')
    const first = kids[0]
    const lead = first?.tagName === 'p' ? first.children[0] : null
    const kind = lead?.type === 'text' ? lead.value.match(CALLOUT) : null
    node.tagName = 'div'
    node.children = kids
    if (!kind) { node.properties = { className: ['formula'] }; return }
    lead.value = lead.value.slice(kind[0].length)
    // The title is the callout's first line; what follows it is its body.
    const at = first.children.findIndex(k => (k.type === 'text' && k.value.includes('\n')) || k.tagName === 'br')
    let title = first.children
    const rest = []
    if (at >= 0) {
      const cut = first.children[at]
      const [head, ...tail] = cut.type === 'text' ? cut.value.split('\n') : ['']
      title = [...first.children.slice(0, at), { type: 'text', value: head }]
      const body = [{ type: 'text', value: tail.join('\n') }, ...first.children.slice(at + 1)]
      if (body.some(k => k.type !== 'text' || k.value.trim())) rest.push({ ...first, children: body })
    }
    title = title.map(k => (k.type === 'text' ? { ...k, value: k.value.replace(/\s*\{Example\}\s*/, '') } : k))
    const body = [...rest, ...kids.slice(1)]
    node.properties = { className: ['card', kind[1].toLowerCase()] }
    if (kind[1] === 'answer') { node.children = body; return }
    node.children = [el('p', 'card-title', title), ...body]
  }
  return visit
}
const processor = unified().use(remarkParse).use(remarkGfm).use(remarkMath).use(remarkDisplayFormulaBoxes)
  .use(remarkRehype).use(rehypeKatex, { strict: false }).use(bookPieces)
const html = md => toHtml(processor.runSync(processor.parse(md), { value: md }))

// ── The book ─────────────────────────────────────────────────────────────────
const readConcept = name => {
  const file = path.join(VAULT, 'Concepts', `${name}.md`)
  return existsSync(file) ? readFileSync(file, 'utf8') : undefined
}
const examMarkdown = await readFile(path.join(VAULT, `${EXAM}.md`), 'utf8')
const [, code, body] = EXAM.match(/^(?:Exam )?(.+) \((\w+)\)$/)
const shortCode = code.replace(/^(P|FM)-\d$/, '$1')
const book = buildBook(examMarkdown, readConcept, shortCode, workbookOutcomes(shortCode))
if (book.leftOut.length) console.log(`Left out, as pages written for another exam: ${book.leftOut.join(', ')}`)
const held = [...book.missing.map(n => `${n}: no page`), ...book.unchecked.map(n => `${n}: not fact checked, or a finding open`),
  ...book.syllabusText.map(n => `${n}: its learning outcomes are the syllabus's own words (src/data/workbookOutcomes.ts)`)]
if (held.length && !flag('draft')) {
  console.error(`Not printed. Fix these, or pass --draft:\n  ${held.join('\n  ')}`)
  process.exit(1)
}
if (held.length) console.log(`Draft: ${book.missing.length + book.unchecked.length} of its concepts aren't ready to print`)
// A course (DISC-DA) isn't called an exam.
const bookName = EXAM.startsWith('Exam ') ? `Exam ${shortCode}` : shortCode
const subject = examMarkdown.match(/data-current="[^|"]*\|([^"]+)"/)?.[1] ?? ''
const conceptUrl = name => `${SITE_ORIGIN}/wiki/concept/${toSlug(name)}?utm_source=book-${shortCode.toLowerCase()}`
const logo = await readFile(path.join(ROOT, 'public/actuarialnotes-logo.svg'), 'utf8')
const count = book.parts.reduce((n, p) => n + p.concepts.length, 0)

const concepts = []
for (const [i, part] of book.parts.entries())
  for (const c of part.concepts)
    concepts.push({ name: c.name, part: i, html: html(c.markdown), qr: await QRCode.toString(conceptUrl(c.name), { type: 'svg', margin: 0, errorCorrectionLevel: 'L' }) })

// ── The questions beside the notes: each concept's comprehension questions, then its problems ──
const checksIn = path.join(VAULT, 'comprehension-questions', `exam-${shortCode.toLowerCase()}`)
const checks = (existsSync(checksIn) ? readdirSync(checksIn).filter(f => f.endsWith('.md')).sort() : []).map(f => {
  const q = parseQuestion(readFileSync(path.join(checksIn, f), 'utf8'))
  if (!q || q.type !== 'multiple-choice' || !q.options.some(o => o.key === q.answer)) throw new Error(`${f} isn't a question with a key`)
  return q
})
const small = md => html(normalizeVaultMath(md))
for (const c of concepts) {
  const asked = checks.filter(q => q.wiki_link[0].replace(/\+/g, ' ') === `Concepts/${c.name}`).map(q => ({
    group: 'Check your understanding', answer: q.answer,
    html: `${small(q.stem)}<div class="opts${q.options.every(o => o.text.length < 20) ? ' two' : ''}">${q.options.map(o => `<div><b>${o.key}</b>${small(o.text)}</div>`).join('')}</div>`,
  }))
  const worked = workbookProblems(shortCode, c.name).map(p => ({ group: 'Work it out', answer: p.answer, html: small(p.question) }))
  c.exercises = [...asked, ...worked].map((e, i) => ({ ...e, html: `<div class="q"><b>${i + 1}</b><div>${e.html}</div></div>` }))
}
const exerciseCount = concepts.reduce((n, c) => n + c.exercises.length, 0)
if (exerciseCount && concepts.some(c => !c.exercises.length)) throw new Error(`No questions for ${concepts.filter(c => !c.exercises.length).map(c => c.name).join(', ')}`)

const z = Array.from({ length: 35 }, (_, r) => `<tr><th>${(r / 10).toFixed(1)}</th>${
  Array.from({ length: 10 }, (_, c) => `<td>${standardNormalCdf(r / 10 + c / 100).toFixed(4)}</td>`).join('')}</tr>`).join('')

/** The page before the index: calculator keys where the exam's book has them, else the normal table. */
const readKeys = name => readFileSync(path.join(VAULT, 'Keystrokes', `${name}.md`), 'utf8')
const keyRow = (caps, shows) => `<span class="keys">${caps.map(c => (c.isNumber ? `<b>${esc(c.label)}</b>` : `<kbd>${esc(c.label)}</kbd>`)).join('')}${shows ? `<em>${esc(shows)}</em>` : ''}</span>`
const calculator = calculatorExamples(shortCode, readKeys)
const reference = calculator.length
  ? page => page('left plain calc', `<h1 data-ref="reference">Calculator keys</h1><p>For the BA II Plus. Set it up first, and again after any reset: one payment a year, and every decimal shown.</p>
     <p class="setup">${keyRow(keyCaps('ba', CALCULATOR_SETUP))}</p>
     <div class="examples">${calculator.map(e => `<div class="ex"><h2><span>${esc(e.concept)}</span><i data-page="${concepts.findIndex(c => c.name === e.concept)}"></i></h2>${html(e.question)}
       ${e.steps.map(s => `<div class="step"><small>${esc(s.label)}</small>${keyRow(s.caps, s.shows)}</div>`).join('')}</div>`).join('')}</div>`)
  : page => page('left plain', `<h1 data-ref="reference">Standard normal table</h1><p style="padding-bottom:8pt">Each entry is the probability that a standard normal random variable is at most <i>z</i>. For a negative <i>z</i>, take 1 minus the entry for its positive.</p>
     <table class="ztable"><tr><th>z</th>${Array.from({ length: 10 }, (_, c) => `<th>.0${c}</th>`).join('')}</tr>${z}</table>`)

const page = (cls, inner, extra = '') => `<section class="page ${cls}">${inner}${extra}<div class="foot"></div></section>`

// ── The reference pages: distributions, then the formula sheet ──
const tex = t => katex.renderToString(t, { throwOnError: false, strict: false })
const conceptAt = name => concepts.findIndex(c => c.name === name)
const distributions = bookDistributions(book, INK)
const distributionPages = ['discrete', 'continuous'].map((kind, i) => {
  const rows = distributions.filter(d => d.kind === kind)
  return rows.length ? page(`${i ? 'right' : 'left'} plain dists`, `<h1${i ? '' : ' data-ref="dist"'}>${kind === 'discrete' ? 'Discrete' : 'Continuous'} distributions</h1>${rows.map(d => `<div class="drow">${d.svg}<div>
    <h2><span>${esc(d.concept)}</span><i data-page="${conceptAt(d.concept)}"></i></h2>${html(d.opening)}<div class="fs">${[d.formulas[0], d.support, ...d.formulas.slice(1)].map(f => `<span>${tex(f.replace(/\\dbinom/g, '\\binom'))}</span>`).join('')}</div></div></div>`).join('')}`) : ''
})
if (distributions.length && distributionPages.includes('')) throw new Error('The distributions fill one page of their spread')
const sheet = bookFormulas(book)
const formulaCount = sheet.reduce((n, o) => n + o.concepts.reduce((m, c) => m + c.formulas.length, 0), 0)
const inline = md => html(md).replace(/^<p>|<\/p>$/g, '')
/** One run of blocks, flowed into as many pages of three columns as it takes (`layout`). */
const formulaBlocks = sheet.map(o => `<h2>${esc(o.name)}</h2>${o.concepts.map(c => `<h3><span>${esc(c.name)}</span><i data-page="${conceptAt(c.name)}"></i></h3>${c.formulas.map((f, i) =>
  `<div class="f${f.main ? ' main' : ''}${i === c.formulas.length - 1 ? ' last' : ''}">${f.section && f.section !== c.formulas[i - 1]?.section ? `<small>${inline(f.section)}</small>` : ''}${tex(`\\displaystyle ${f.tex}`)}</div>`).join('')}`).join('')}`).join('')
const formulaPage = page('left sheet', '<header><h1 data-ref="formulas">Formula sheet</h1><div class="where">Main formulas are in white.<br>The number is the concept\'s page.</div></header><div class="three"><div></div><div></div><div></div></div>')

/** The answers, a concept at a time, over two facing pages. */
const half = Math.ceil(concepts.length / 2)
const answerPages = exerciseCount ? [concepts.slice(0, half), concepts.slice(half)].map((run, side) => page(`${side ? 'right' : 'left'} plain key-page`,
  `<h1${side ? '' : ' data-ref="answers"'}>Answers</h1><div class="answers">${run.map((c, i) => `<div><h3><span>${esc(c.name)}</span><i data-page="${i + side * half}"></i></h3><p>${
    c.exercises.map((e, k) => `<span><b>${k + 1}</b> ${esc(e.answer)}</span>`).join(' ')}</p></div>`).join('')}</div>`)) : []

const css = `${fontCss}
@page{size:8.5in 11in;margin:0}
*{box-sizing:border-box}
html,body{margin:0;background:#fff;color:#000;font:9.6pt/1.36 Book,sans-serif;-webkit-print-color-adjust:exact}
.page{position:relative;width:8.5in;height:11in;overflow:hidden;break-after:page;padding:.5in .55in .5in .85in;display:flex;flex-direction:column}
.page.left{padding-left:.55in;padding-right:.85in}
header{display:flex;align-items:flex-end;gap:.2in;height:.55in;border-bottom:1.5pt solid ${INK};padding-bottom:.07in;flex:none}
header h1{color:${INK};font-size:20pt;line-height:1;font-weight:700;margin:0;letter-spacing:-.01em;flex:1;white-space:nowrap}
header .where{font-size:8.5pt;text-align:right;line-height:1.2;white-space:nowrap}
.right header h1,.more header h1{font-size:11pt;font-weight:600}
.cols{display:flex;gap:.3in;margin-top:.13in;flex:none}
.col{width:3.4in;flex:none}
.col>*{margin:0;padding-bottom:6pt}
.notes{flex:1;min-height:0;display:flex;flex-direction:column;margin-top:.1in}
.notes .bar{display:flex;align-items:baseline;gap:.12in;border-top:1.5pt solid ${INK};padding-top:4pt;flex:none}
.page>header+.notes .bar{border-top:0}.notes b{color:${INK};font-size:10.5pt;font-weight:700}
.notes .key{margin-left:auto;font-size:8.3pt;text-align:right}
.lines{flex:1;min-height:0}.lines div{height:.28in;border-bottom:.6pt solid ${RULE}}
.work{flex:1;min-height:0;display:grid;grid-template-columns:3.4in 3.4in;gap:.3in;margin-top:.1in;border-top:1.5pt solid ${INK};padding-top:4pt}
.work>div{display:flex;flex-direction:column;min-height:0}.work h2{font-size:10.5pt;line-height:15pt;flex:none}.work .lines{margin-top:-2pt}
.q{display:grid;grid-template-columns:12pt 1fr;font-size:8.8pt;line-height:1.27;padding:3pt 0 6pt;flex:1 0 auto}.q>b{color:${INK}}.q .katex{font-size:1.03em}
.opts{padding-top:2pt;display:grid;gap:1.2pt 6pt}.opts.two{grid-template-columns:1fr 1fr}.opts>div{display:grid;grid-template-columns:11pt 1fr}.opts b{font-weight:600}
.keyline{position:absolute;bottom:.27in;font-size:8.3pt;max-width:6.6in;white-space:nowrap}.left .keyline{right:.85in}.right .keyline{left:.85in}
.key-page.plain{padding-top:.5in}.key-page h1{font-size:24pt;margin-bottom:.1in}.answers{columns:2;column-gap:.4in;max-height:9.2in;font-size:8.8pt;line-height:1.28}
.answers>div{break-inside:avoid;padding-bottom:5.5pt}.answers h3{display:flex;margin:0;font-size:9pt;color:${INK}}.answers h3 i{font-style:normal;color:#000}.answers p span{white-space:nowrap;margin-right:4pt}.answers p b{font-weight:600;color:${INK}}
.foot{position:absolute;bottom:.27in;font-size:8.5pt;font-weight:600}
.left .foot{left:.55in}.right .foot{right:.55in}
.qr{position:absolute;bottom:.6in;right:.55in;background:#fff;padding:.09in 0 .07in .1in;display:flex;gap:.08in;align-items:flex-end;font-size:7.6pt;line-height:1.2;text-align:right}
.qr svg{width:.74in;height:.74in;display:block}
p,ul,ol,table{margin:0}
h2{color:${INK};font-size:11.2pt;line-height:1.18;font-weight:700;margin:0}
.col>h2{padding-top:5pt;padding-bottom:4pt}
.col>:first-child{padding-top:0}
ul,ol{padding-left:12pt}li+li{padding-top:2pt}li>p{margin:0}
.formula>*{border:1pt solid ${INK};border-radius:5pt;background:#fff;padding:5pt 7pt;text-align:center;margin:0;overflow:hidden}
.katex-display{margin:0!important}.formula .katex{white-space:nowrap}.piece{display:flow-root}.katex .after{font-family:Book;font-size:.926em}
.katex{font-size:1.08em}
img.figure{display:block;width:2in;height:1.85in;object-fit:contain;margin:0 auto}
.piece{padding:0 8pt 5pt;background:${TINT}}
.piece.top{padding-top:6pt;border-radius:5pt 5pt 0 0}
.piece.end{padding-bottom:7pt;border-radius:0 0 5pt 5pt}
.piece.top.end{border-radius:5pt}
.piece.trap,.piece.idea{background:#fff;border:solid ${INK};border-width:0 1pt}
.piece.trap.top,.piece.idea.top{border-top-width:1pt}.piece.trap.end,.piece.idea.end{border-bottom-width:1pt}
#measure.tight,.tight .cols{font-size:8.9pt;line-height:1.3}.tight .col>*{padding-bottom:4.5pt}.tight .figure{height:1.45in}
.gap{height:7pt;padding:0!important}
.card-title{font-weight:600}
.tag{color:${INK};display:block;font-size:8pt;font-weight:700}
table{border-collapse:collapse;width:100%;font-size:8.8pt}th,td{border-bottom:.6pt solid #888;padding:2pt 4pt;text-align:left;font-weight:400}th{font-weight:600;border-bottom-color:#000}
.plain{padding-top:.75in}.plain h1{color:${INK};font-size:30pt;line-height:1.05;margin:0 0 .25in}
.toc{columns:2;column-gap:.4in;font-size:9.4pt}.toc h2{color:${INK};break-after:avoid;margin:.1in 0 .04in}.toc h2:first-child{margin-top:0}
.toc div{display:flex;gap:5pt;align-items:center;line-height:1.52;break-inside:avoid}.toc span{flex:1}
.toc i{width:7pt;height:7pt;border:.8pt solid ${INK};border-radius:2pt;flex:none}
.opener h1{font-size:44pt;line-height:1;margin:0;max-width:6in}.opener .big{font-size:15pt;margin:.18in 0 .45in}
.toc{flex:none}
.opener .big{margin-bottom:.12in!important}.guide{font-size:calc(var(--g,1)*10pt);line-height:1.32}.guide h2{font-size:1.2em;padding:.75em 0 .3em}
.guide .path{columns:2;column-gap:.4in;counter-reset:s;padding-bottom:.35em}.guide .path span{counter-increment:s;display:flex;gap:.6em;line-height:1.5}.guide .path span::before{content:counter(s);font-weight:700;color:${INK};width:1em}.guide .path b{margin-left:auto}
.gl{display:flex;gap:.5em;padding:.28em 0}.gl>div{flex:1;min-width:0}.gl>i{width:.78em;height:.78em;border:.8pt solid ${INK};border-radius:2pt;flex:none;margin-top:.26em}.gl>em{font-style:normal;font-weight:700;color:${INK};width:1em}
.gl.item{padding:.08em 0}.gl .refs{font-size:.9em;color:${INK};line-height:1.35}.gl .refs span{white-space:nowrap;margin-right:1em}.gl .refs b{color:#000}
.calc h1{margin-bottom:.12in}.setup{padding:6pt 0 9pt;border-bottom:1.5pt solid ${INK}}
.examples{columns:2;column-gap:.35in;margin-top:.12in;font-size:9.2pt;line-height:1.3}
.ex{break-inside:avoid;padding-bottom:.17in}.ex h2{display:flex;padding-bottom:2pt}.ex h2 span{flex:1}.ex h2 i{font-style:normal;color:#000;font-size:9pt}
.step{display:grid;grid-template-columns:1.12in 1fr;gap:.08in;align-items:center;padding-top:3.5pt}.step small{font-size:7.8pt;line-height:1.15}
.keys{display:inline-flex;flex-wrap:wrap;gap:2.5pt;align-items:center}
kbd{font:600 7.4pt/1 Book;border:.8pt solid ${INK};border-radius:2.5pt;padding:2.4pt 3.4pt;background:${TINT};white-space:nowrap}.keys b{font-size:9.4pt;font-weight:600}
.step em{font-style:normal;font-weight:700;margin-left:3pt}.step em::before{content:"= ";font-weight:400}
.dists h1{margin-bottom:.1in}.drow{flex:1;min-height:0;display:grid;grid-template-columns:2.15in 1fr;gap:.25in;align-items:center;border-top:.6pt solid ${RULE};font-size:9.4pt;line-height:1.3}
.dists.plain{padding-top:.5in;padding-bottom:.55in}.dists h1{font-size:24pt}
.dist{width:100%;display:block}.dist text{font:600 7.6px Book}
.drow h2{display:flex;padding-bottom:2pt}.drow h2 span{flex:1}.drow h2 i,.sheet h3 i{font-style:normal;color:#000;font-size:9pt}
.fs{display:flex;flex-wrap:wrap;gap:5pt 15pt;align-items:center;padding-top:5pt}.fs .katex{font-size:1.22em}
.three{display:grid;grid-template-columns:repeat(3,1fr);gap:0 .2in;margin-top:.1in;flex:1;min-height:0}
.sheet .three,#flow{font-size:calc(var(--k,1)*8.4pt);line-height:1.2}#flow{position:absolute;top:0;left:0;visibility:hidden}
.sheet h2,#flow h2{font-size:calc(var(--k,1)*11pt);padding:5pt 0 1pt;border-bottom:1.2pt solid ${INK}}.sheet h3,#flow h3{display:flex;margin:0;padding:3.5pt 5pt 1.5pt;border-top:4pt solid transparent;background:${TINT} padding-box;border-radius:5pt 5pt 0 0/9pt 9pt 0 0;font-size:calc(var(--k,1)*8.8pt);font-weight:700}h3 span{flex:1;padding-right:6pt}
.f{padding:2pt 5pt;overflow:hidden;background:${TINT}}.f.last{padding-bottom:4.5pt}.f.last,.f.cut{border-radius:0 0 5pt 5pt}.f.main>.katex{display:inline-block;background:#fff;border-radius:3pt;padding:2pt 4pt}.f small{display:block;font-size:calc(var(--k,1)*7.4pt);line-height:1.15;padding:1pt 0 2pt}.f .katex{font-size:1.02em;white-space:nowrap}.f small .katex{font-size:1em}
.ztable td,.ztable th{text-align:right;padding:1.7pt 5pt;font-size:8.6pt}
`

const notes = '<div class="notes"><div class="bar"><b>Notes</b><span class="key"></span></div><div class="lines"></div></div>'
const where = i => `${esc(bookName)}<br>${esc(book.parts[i].name)}`
const spread = (c, n) => ['left', 'right'].map(side => page(`${side} concept`,
  `<header><h1>${esc(c.name)}</h1><div class="where">${where(c.part)}</div></header>
   <div class="cols"><div class="col"></div><div class="col"></div></div>${c.exercises.length ? '<div class="work"><div class="ask"></div><div><h2>Notes</h2><div class="lines"></div></div></div><div class="key keyline"></div>' : notes}`,
  side === 'right' ? `<div class="qr"><div>Practice<br>online</div>${c.qr}</div>` : '').replace('<section', `<section data-n="${n}"`)).join('')
const tocLines = i => concepts.map((c, n) => (c.part === i ? `<div><i></i><span>${esc(c.name)}</span><b data-page="${n}"></b></div>` : '')).join('')
const referenceName = calculator.length ? 'Calculator keys' : 'Standard normal table'
const toc = book.parts.map((p, i) => `<h2>${esc(p.name)}</h2>${tocLines(i)}`).join('')
  + `<h2>Reference</h2>${[distributions.length && ['Probability distributions', 'dist'], ['Formula sheet', 'formulas'], exerciseCount && ['Answers', 'answers'], [referenceName, 'reference'], ['Index', 'index']]
    .filter(Boolean).map(([name, ref]) => `<div><span>${name}</span><b data-at="${ref}"></b></div>`).join('')}`

const title = `<div style="flex:1"><h1 style="font-size:56pt;margin:0">${esc(bookName)}</h1><p style="font-size:22pt;line-height:1.2;margin-top:.12in">${esc(subject)}<br>Workbook</p></div>
  <p style="display:flex;align-items:center;gap:.12in;font-size:13pt;font-weight:600"><span class="logo" style="width:.42in">${logo}</span>Actuarial Notes</p>`
const colophon = `<div style="margin-top:auto;max-width:5.4in;display:grid;gap:9pt">
  <p><b>${esc(bookName)}: ${esc(subject)}. Workbook.</b><br>${esc(EDITION)} edition. Copyright © Actuarial Notes and contributors.</p>
  <p>The text and figures of this book are licensed under Creative Commons Attribution-ShareAlike 4.0 (creativecommons.org/licenses/by-sa/4.0). The Actuarial Notes name and logo are not.</p>
  <p>Actuarial Notes is independent. This book is not published, endorsed or approved by the ${body === 'SOA' ? 'Society of Actuaries' : body === 'CAS' ? 'Casualty Actuarial Society' : 'Canadian Institute of Actuaries'}. Exam names are used only to say which exam the book is for.</p>
  <p>The learning outcomes are our own summary, not the official syllabus. Syllabi change. Check the current one with the examining body before you sit.</p>
  <p>Corrections and practice questions: ${esc(SITE_ORIGIN.replace('https://', ''))}</p></div>`
const pageOf = new Map(concepts.map((c, n) => [c.name, n]))
/** The topic's study guide, as the app has it: where to start, then each outcome to tick off, with the pages that teach it. */
const guide = p => p.lines.map((l, at) => {
  const refs = l.concepts.map(c => `<span>${esc(c)} <b data-page="${pageOf.get(c)}"></b></span>`).join(' ')
  if (l.kind === 'start') return `<h2>Start with</h2><div class="path">${refs}</div>`
  if (l.kind === 'heading') return `<h2>${html(l.text).replace(/<\/?p>/g, '')}</h2>`
  // A bullet that is only a concept's name needs its page and nothing else.
  const own = l.kind === 'item' && l.concepts.length === 1 && l.text.length < 40
  // A bullet after an outcome is part of it.
  const under = l.kind === 'item' && p.lines.slice(0, at).findLast(o => o.kind !== 'item')?.kind === 'outcome'
  const first = l.kind === 'outcome' && at === p.lines.findIndex(o => o.kind === 'outcome') && p.lines[at - 1]?.kind !== 'heading'
  return `${first ? '<h2>Learning Outcomes</h2>' : ''}<div class="gl ${l.kind}" style="margin-left:${(under ? .36 : 0) + l.depth * .22}in">${l.kind === 'outcome' ? `<i></i><em>${esc(l.marker.replace(/[.)]$/, ''))}</em>` : ''}<div>${own ? `<p>${refs}</p>` : `${html(l.text)}${refs ? `<p class="refs">${refs}</p>` : ''}`}</div></div>`
}).join('')
const opener = (p, i) => page('left plain opener', `<h1>${esc(p.name)}</h1><p class="big">${p.weight ? `${esc(p.weight)} of the exam. ` : ''}${p.concepts.length} concepts.</p><div class="guide">${guide(p)}</div>`)
  + page('right', `<header><h1 style="font-size:14pt">${esc(p.name)}</h1></header>${notes}`)

const index = [...concepts.keys()].sort((a, b) => concepts[a].name.replace(/^The /, '').localeCompare(concepts[b].name.replace(/^The /, '')))
const pages = page('right plain blank', title) + page('left blank', colophon)
  + page('right plain', `<h1>Contents</h1><div class="toc">${toc}</div>`)
  + book.parts.map((p, i) => opener(p, i) + concepts.map((c, n) => (c.part === i ? spread(c, n) : '')).join('')).join('')
  + distributionPages.join('') + formulaPage + answerPages.join('') + reference(page)
  + page('right plain', `<h1 data-ref="index">Index</h1><div class="toc">${index.map(n => `<div><span>${esc(concepts[n].name)}</span><b data-page="${n}"></b></div>`).join('')}</div>`)
  + page('left', `<header><h1 style="font-size:14pt">Notes</h1></header>${notes.replace('<b>Notes</b>', '')}`)

const doc = `<!doctype html><meta charset="utf-8"><title>${bookName} workbook</title>
<link rel="stylesheet" href="${pathToFileURL(path.join(path.dirname(require.resolve('katex')), 'katex.min.css')).href}"><style>${css}</style>
${pages}<div id="measure" class="col" style="position:absolute;top:0;left:0;visibility:hidden"></div><div id="flow">${formulaBlocks}</div>`

/** In the page: flow each concept into its spread's four columns at the least height that holds it. */
function layout({ sources, maxHeight }) {
  const byName = new Map(sources.map((s, n) => [s.name.toLowerCase(), n]))
  const measure = document.getElementById('measure')
  const report = []
  /** The questions down the left of each foot, the check on one page and the problems on the next where they fit. */
  const ask = (source, pages) => {
    const blocks = source.exercises.map(e => {
      const t = document.createElement('template'); t.innerHTML = e.html
      return Object.assign(t.content.firstElementChild, { group: e.group })
    })
    const size = blocks.map(b => { const at = pages[0].querySelector('.ask'); at.append(b); b.style.flex = 'none'; const h = b.getBoundingClientRect().height; b.style.flex = ''; b.remove(); return h })
    const room = p => p.querySelector('.work').getBoundingClientRect().height - 8
    const cost = list => list.reduce((h, i, k) => h + size[i] + (k === 0 || blocks[i].group !== blocks[list[k - 1]].group ? 20 : 0), 0)
    const all = blocks.map((_, i) => i)
    const first = all.filter(i => blocks[i].group === blocks[0].group), then = all.filter(i => !first.includes(i))
    const greedy = on => {
      const lists = on.map(() => [])
      let p = 0
      for (const i of all) {
        while (p < on.length && cost([...lists[p], i]) > room(on[p])) p++
        if (p === on.length) return null
        lists[p].push(i)
      }
      return lists
    }
    let on = pages.slice(-2)
    let lists = cost(first) <= room(on[0]) && cost(then) <= room(on[1]) ? [first, then] : greedy(on)
    if (!lists) { // a spread of its own, all questions and notes
      const extra = on.map(p => p.cloneNode(true))
      extra[0].classList.add('more')
      on[1].querySelector('.qr').remove()
      for (const p of extra) { p.querySelector('.cols').remove(); p.querySelector('.work').style.borderTop = '0' }
      on[1].after(...extra)
      pages.push(...extra)
      // The check goes under the concept if it fits there, the problems get the room.
      on = [...on, ...extra]
      lists = cost(first) <= room(on[0]) ? [first, [], ...then.map(i => [i])] : cost(first) <= room(on[1]) ? [[], first, ...then.map(i => [i])] : null
      if (!lists || lists.length !== 4) lists = [[], [], first, then]
    }
    // No questions on a page: its notes take the width.
    for (const p of pages) if (!lists[on.indexOf(p)]?.length) { p.querySelector('.ask').remove(); p.querySelector('.work').style.gridTemplateColumns = '1fr' }
    lists.forEach((list, k) => {
      const at = on[k].querySelector('.ask')
      list.forEach((i, j) => {
        if (j === 0 || blocks[i].group !== blocks[list[j - 1]].group) { const h = document.createElement('h2'); h.textContent = blocks[i].group; at.append(h) }
        at.append(blocks[i])
      })
    })
  }
  const place = (source, n, tight) => {
    measure.classList.toggle('tight', tight === true)
    measure.innerHTML = source.html
    // Cards become runs of pieces, so a long example can go on in the next column.
    for (const card of [...measure.querySelectorAll(':scope > .card')]) {
      const kind = [...card.classList].find(c => c !== 'card')
      const kids = [...card.children].flatMap(k => (k.matches('.card.answer') ? [...k.children] : [k]))
        .flatMap(k => (k.tagName === 'UL' ? [...k.children].map(li => { const u = document.createElement('ul'); u.append(li); return u }) : [k]))
      const label = { example: 'Example', trap: 'Watch out', idea: 'The idea' }[kind]
      const pieces = kids.map((k, i) => {
        const d = document.createElement('div')
        d.className = `piece ${kind}${i === 0 ? ' top' : ''}${i === kids.length - 1 ? ' end' : ''}`
        if (i === 0 && label && k.textContent.trim() !== label) d.insertAdjacentHTML('beforeend', `<span class="tag">${label}</span>`)
        d.append(k)
        return d
      })
      const gap = document.createElement('div'); gap.className = 'gap'
      card.replaceWith(...pieces, gap)
    }
    for (const p of [...measure.querySelectorAll(':scope > p')]) if (!p.textContent.trim() && !p.querySelector('img')) p.remove()
    for (const t of measure.querySelectorAll(':scope > table')) { const d = document.createElement('div'); t.replaceWith(d); d.append(t) }
    // Punctuation after a formula stays on the formula's line.
    for (const k of measure.querySelectorAll('.katex')) {
      const next = k.nextSibling, mark = next?.nodeType === 3 && next.data.match(/^[,.;:)?]+/)
      if (!mark || k.closest('.katex-display')) continue
      next.data = next.data.slice(mark[0].length)
      const s = document.createElement('span'); s.className = 'after'; s.textContent = mark[0]
      ;[...k.querySelectorAll('.katex-html > .base')].pop().append(s)
    }
    const blocks = [...measure.children]
    // A formula wider than its box is drawn smaller, never cut.
    for (const f of measure.querySelectorAll('.formula>*, .piece')) for (const k of f.querySelectorAll('.katex')) {
      const box = f.getBoundingClientRect(), w = k.getBoundingClientRect().width, room = box.width - 20
      if (w > room) k.style.fontSize = `${Math.max(.6, 1.08 * room / w)}em`
    }
    const size = blocks.map(b => b.getBoundingClientRect().height)
    const holds = i => { // must be followed in the same column by the next block
      const b = blocks[i], next = blocks[i + 1]
      if (!next) return false
      if (b.tagName === 'H2' || b.classList.contains('top')) return true
      if (next.classList.contains('gap')) return false
      if (/[:,]$/.test(b.textContent.trim()) && b.textContent.length < 220) return true // a lead-in stays with what it leads to
      return next.classList.contains('formula') && b.tagName === 'P'
        || next.classList.contains('end') && b.classList.contains('piece')
    }
    const flow = (H, columns = 4) => {
      const cols = Array.from({ length: columns }, () => [])
      let c = 0, used = 0
      for (let i = 0; i < blocks.length;) {
        let j = i
        while (holds(j)) j++
        const h = size.slice(i, j + 1).reduce((a, b) => a + b, 0)
        if (used && used + h > H) { c++; used = 0 }
        if (c >= columns || h > H) return null
        for (; i <= j; i++) if (used || !blocks[i].classList.contains('gap')) { cols[c].push(i); used += size[i] }
      }
      return cols
    }
    const least = columns => {
      let H = 240, cols = flow(H, columns)
      while (!cols && H < 1000) cols = flow(H += 4, columns)
      return { H, cols }
    }
    // Four columns at full size; else in slightly smaller type; else as many more spreads as it takes.
    let { H, cols } = least(4)
    if (H > maxHeight && !tight) return place(source, n, true)
    if (H > maxHeight && tight !== 'long') return place(source, n, 'long')
    const pages = [...document.querySelectorAll(`.page[data-n="${n}"]`)]
    if (tight === 'long') {
      let spreads = 2
      while ((({ H, cols } = least(4 * spreads)), !cols || H > maxHeight) && spreads < 6) spreads++
      if (!cols) throw new Error(`${source.name} doesn't fit six spreads`)
      const more = Array.from({ length: spreads - 1 }, () => pages.map(p => p.cloneNode(true)))
      for (const m of more) {
        m[0].classList.add('more')
        pages.at(-1).querySelector('.qr').remove()
        pages.at(-1).after(...m)
        pages.push(...m)
      }
    }
    const slots = pages.flatMap(p => [...p.querySelectorAll('.col')])
    cols.forEach((list, c) => list.forEach(i => slots[c].append(blocks[i])))
    if (tight === true) for (const p of pages) p.classList.add('tight')
    for (const p of pages) p.querySelector('.cols').style.height = `${H}px`
    if (source.exercises.length) ask(source, pages)
    const wide = pages.flatMap(p => [...p.querySelectorAll('.col>*, .q>div, .opts>div')]).filter(b => b.scrollWidth > b.clientWidth + 1).length
    report[n] = { name: source.name, height: H, over: H > maxHeight, wide, tight: tight === true, pages: pages.length }
  }
  sources.forEach((source, n) => place(source, n, false))
  // The formula sheet: three columns a page, an even number of pages so what follows keeps its side.
  const flow = document.getElementById('flow')
  let sheetPage = document.querySelector('.page.sheet')
  const colWidth = sheetPage.querySelector('.three>div').clientWidth
  flow.style.width = `${colWidth}px`
  const items = [...flow.children]
  const room = sheetPage.querySelector('.three').clientHeight
  let tall = [], small = 0
  /** Set the type at k times its size, a formula too wide for its column smaller. */
  const set = k => {
    document.documentElement.style.setProperty('--k', k)
    const maths = [...flow.querySelectorAll('.f>.katex')]
    for (const m of maths) m.style.fontSize = ''
    const widths = maths.map(m => m.getBoundingClientRect().width)
    maths.forEach((m, i) => { const fit = colWidth - 14, pad = m.parentElement.classList.contains('main') ? 11 : 0; if (widths[i] > fit) m.style.fontSize = `${1.02 * (fit - pad) / (widths[i] - pad)}em` })
    small = maths.filter(m => parseFloat(getComputedStyle(m).fontSize) < 7.3).length
    tall = items.map(b => b.getBoundingClientRect().height)
  }
  /** Fill columns no taller than H; the column each item is in. */
  const fill = H => {
    let c = 0, used = 0, name = 0
    const at = []
    for (let i = 0; i < items.length;) {
      let j = i
      while (/^H[23]$/.test(items[j].tagName)) j++ // a heading stays with its first formula
      const h = tall.slice(i, j + 1).reduce((a, b) => a + b, 0)
      if (items[j - 1]?.tagName === 'H3') name = tall[j - 1]
      // A card that runs on into the next column has its name over it again.
      if (used && used + h > H) { c++; used = items[i].tagName === 'DIV' ? name : 0 }
      for (; i <= j; i++) at.push(c)
      used += h
    }
    return at
  }
  set(1)
  let sheetPages = Math.ceil((fill(room).at(-1) + 1) / 3)
  sheetPages += sheetPages % 2
  // The largest type those pages hold.
  for (let k = 1.24; k > 1; k -= .04) { set(k); if (fill(room).at(-1) < sheetPages * 3) break; set(1) }
  let H = room
  while (fill(H - 6).at(-1) < sheetPages * 3 && H > 200) H -= 6 // level columns on the pages it takes
  const columns = [...sheetPage.querySelectorAll('.three>div')]
  for (let n = 1; n < sheetPages; n++) {
    const next = sheetPage.cloneNode(true)
    next.classList.replace(...(n % 2 ? ['left', 'right'] : ['right', 'left']))
    next.querySelector('[data-ref]')?.removeAttribute('data-ref')
    next.querySelectorAll('.three>div').forEach(d => d.replaceChildren())
    sheetPage.after(next)
    sheetPage = next
    columns.push(...next.querySelectorAll('.three>div'))
  }
  let named = null
  fill(H).forEach((c, i) => {
    if (items[i].tagName === 'H3') named = items[i]
    else if (items[i].tagName === 'DIV' && !columns[c].children.length) {
      items[i - 1].classList.add('cut')
      columns[c].append(named.cloneNode(true))
    }
    columns[c].append(items[i])
  })
  flow.remove()
  const all = [...document.querySelectorAll('.page')]
  const pageOf = []
  all.forEach((p, i) => {
    if (p.dataset.n) pageOf[p.dataset.n] ??= i + 1
    if (!p.classList.contains('blank')) p.querySelector('.foot').textContent = i + 1
  })
  sources.forEach((source, n) => {
    report[n].page = pageOf[n]
    for (const p of document.querySelectorAll(`.page[data-n="${n}"]`)) {
      const refs = [...new Set([...p.querySelectorAll('[data-c]')].map(s => byName.get(s.dataset.c.toLowerCase())))]
        .filter(m => m !== undefined && m !== n)
      const key = p.querySelector('.key')
      const words = refs.map(m => `${sources[m].name} ${pageOf[m]}`)
      while (words.length) { // as many as one line holds
        key.textContent = `Key concepts: ${words.join(' · ')}`
        if (key.getBoundingClientRect().height < 20 && key.scrollWidth <= key.clientWidth) break
        words.pop()
      }
      if (!words.length) key.textContent = ''
      const h1 = p.querySelector('h1')
      for (let pt = parseFloat(getComputedStyle(h1).fontSize); h1.scrollWidth > h1.clientWidth && pt > 12; pt--) h1.style.fontSize = `${pt}px`
    }
  })
  for (const l of document.querySelectorAll('.lines')) {
    const rows = Math.floor((l.getBoundingClientRect().height + 1) / 26.88)
    l.innerHTML = '<div></div>'.repeat(rows)
  }
  measure.remove()
  // A long list of concepts is set smaller until its page holds it.
  const short = []
  // A comma or full stop after maths stays on its line.
  for (const m of document.querySelectorAll('.ask .katex, .guide .katex')) {
    const end = m.nextSibling?.nodeType === 3 && m.nextSibling.data.match(/^[,.;:?)]+/)?.[0]
    if (!end) continue
    const hold = document.createElement('span')
    hold.style.whiteSpace = 'nowrap'
    m.nextSibling.data = m.nextSibling.data.slice(end.length)
    m.before(hold)
    hold.append(m, end)
  }
  // A short topic's guide in larger type, a long one's smaller, down to 8pt.
  for (const g of document.querySelectorAll('.guide')) {
    const foot = g.closest('section').getBoundingClientRect().bottom - 58
    let k = 1.14
    g.style.setProperty('--g', k)
    while (g.getBoundingClientRect().bottom > foot && k > .8) g.style.setProperty('--g', k = Math.round((k - .02) * 100) / 100)
    if (g.getBoundingClientRect().bottom > foot) short.push(g.closest('section').querySelector('h1').textContent)
  }
  for (const list of document.querySelectorAll('.toc, .examples')) {
    const foot = list.closest('.page').getBoundingClientRect().bottom - 48 // the foot margin
    const fits = () => list.getBoundingClientRect().bottom <= foot && list.scrollWidth <= list.clientWidth + 1
    for (let pt = parseFloat(getComputedStyle(list).fontSize); !fits() && pt > 9; pt -= .25) list.style.fontSize = `${pt}px`
    if (!fits()) short.push(list.closest('.page').querySelector('h1').textContent)
  }
  for (const b of document.querySelectorAll('[data-page]')) b.textContent = pageOf[b.dataset.page]
  for (const a of document.querySelectorAll('.answers')) if (a.scrollWidth > a.clientWidth + 1) short.push('Answers')
  for (const a of document.querySelectorAll('.ask')) if (a.scrollHeight > a.clientHeight + 2) short.push(`${a.closest('.page').querySelector('h1').textContent}'s questions`)
  const refs = {}
  for (const h of document.querySelectorAll('[data-ref]')) refs[h.dataset.ref] = all.indexOf(h.closest('.page')) + 1
  for (const b of document.querySelectorAll('[data-at]')) b.textContent = refs[b.dataset.at]
  for (const p of document.querySelectorAll('.dists')) {
    if (p.scrollHeight > p.clientHeight + 1 || [...p.querySelectorAll('.drow')].some(d => d.scrollHeight > d.clientHeight + 1 || d.scrollWidth > d.clientWidth + 1)) short.push(p.querySelector('h1').textContent)
  }
  return { short, refs, small, report, pages: all.length, errors: document.querySelectorAll('.katex-error').length }
}

/** What the covers tick, and the box: only what is in this book. */
const included = [`${count} concepts`, `${(book.parts.flatMap(p => p.concepts).map(c => c.markdown).join('\n').match(/^> \[!example\]/gm) ?? []).length} worked examples`,
  ...(exerciseCount ? [`${exerciseCount} questions to work`] : []), 'Formula sheet', distributions.length ? 'Distributions, normal table' : referenceName, 'Ruled notes on every spread']
/** The app's checkmark (components/CheckMark.tsx): a filled disc and its tick, white so it reads on black. */
const CHECK = fill => `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="${fill}"/><path d="M6.6 12.4L10.3 16.1L17.4 8.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`

await mkdir(OUT, { recursive: true })
const { chromium } = await import('@playwright/test')
const launch = existsSync('/opt/pw-browsers/chromium') ? { executablePath: '/opt/pw-browsers/chromium' } : {}
const browser = await chromium.launch(launch)
try {
  const tab = await browser.newPage({ viewport: { width: 816, height: 1056 } })
  const typeset = async () => {
    const file = path.join(OUT, 'interior.html')
    await writeFile(file, doc)
    await tab.goto(pathToFileURL(file).href)
    await tab.evaluate(() => Promise.all(['400 10px Book', '600 10px Book', '700 10px Book', 'italic 10px Book', ...[...document.fonts].map(f => `${f.style} ${f.weight} 10px "${f.family.replace(/"/g, '')}"`)].map(f => document.fonts.load(f, 'aθ'))))
    // 11in less the margins, the header and at least 1.6in of notes.
    const MAX = Math.round((11 - 1 - 0.55 - 0.23 - 1.6) * 96)
    const result = await tab.evaluate(layout, { sources: concepts.map(({ name, html, exercises }) => ({ name, html, exercises })), maxHeight: MAX })
    await tab.evaluate(() => Promise.all([...document.images].map(i => i.decode())))
    await tab.pdf({ path: path.join(OUT, 'interior.pdf'), preferCSSPageSize: true, printBackground: true })
    return result
  }
  const result = flag('covers') ? null : await typeset()

  // ── The two covers, with 0.125in of bleed ──
  // The app's own cover for the exam (style guide §14): the same bands, design and hue, fading to black where words sit.
  const { size, bands, lines } = coverArt(EXAM_KEY, examCoverMotif(EXAM_KEY), examCoverHue(EXAM_KEY))
  const art = `<svg class="art" viewBox="0 0 ${size} ${size}" preserveAspectRatio="xMidYMid slice">${bands.map(b => `<path fill="${b.fill}" d="${b.d}"/>`).join('')}<path d="${lines}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.4"/></svg>`
  const cover = inner => `<!doctype html><meta charset="utf-8"><style>${fontCss}@page{size:8.75in 11.25in;margin:0}*{box-sizing:border-box}
    body{margin:0;width:8.75in;height:11.25in;background:#000;color:#fff;font:15pt/1.4 Book,sans-serif;padding:.85in .85in .8in 1.1in;display:flex;flex-direction:column;-webkit-print-color-adjust:exact;overflow:hidden}
    h1{font-size:92pt;line-height:.95;margin:0;letter-spacing:-.03em}p{margin:0}.name{display:flex;align-items:center;gap:.14in;font-size:16pt;font-weight:600}.name svg{width:.5in}.name path{fill:#fff}
    .art,.shade{position:absolute;inset:0;width:100%;height:100%;z-index:-1}.shade{background:linear-gradient(180deg,#000 0,rgb(0 0 0/.86) 24%,rgb(0 0 0/.12) 42%,rgb(0 0 0/.12) 58%,rgb(0 0 0/.9) 76%,#000 100%)}
    .ticks{display:grid;grid-template-columns:1fr 1fr;gap:.13in .3in;font-size:15pt;line-height:1.2;font-weight:600;margin-bottom:.42in}.ticks div{display:flex;gap:.12in;align-items:center}.ticks svg{width:.27in;flex:none}</style>${inner}`
  const ticks = included.map(t => `<div>${CHECK(ACCENT)}<span>${esc(t)}</span></div>`).join('')
  const name = `<div class="name">${logo}Actuarial Notes</div>`
  // The exam's logo tile, as the app draws it (components/ExamLogo.tsx).
  const mark = examMonogram(shortCode)
  const tile = `<div style="position:absolute;top:.75in;right:.75in;width:1.05in;height:1.05in;border-radius:.25in;background:${ACCENT};display:grid;place-content:center;text-align:center;font-size:${(1.05 * mark.fontScale * 1.1).toFixed(3)}in;font-weight:700;line-height:1">${mark.lines.map(l => `<span>${esc(l)}</span>`).join('')}</div>`
  const front = cover(`${art}<div class="shade"></div>${tile}<h1 style="max-width:5in;white-space:nowrap">${esc(bookName)}</h1><p style="font-size:30pt;line-height:1.15;margin-top:.12in;max-width:6.3in">${esc(subject)}<br><b>Workbook</b></p>
    <div style="flex:1"></div>
    <div class="ticks">${ticks}</div>
    <div style="display:flex;align-items:center;justify-content:space-between">${name}<span>${esc(EDITION)} edition</span></div>`)
  /** In the page: a long name in smaller type. */
  const fitCover = () => {
    const h1 = document.querySelector('h1')
    if (h1) for (let pt = 92; h1.scrollWidth > h1.clientWidth && pt > 40; pt--) h1.style.fontSize = `${pt}pt`
  }
  const back = cover(`<p style="font-size:34pt;font-weight:700;line-height:1.1;max-width:6in">Every concept on the syllabus, with room to write.</p>
    <div style="margin-top:.5in;display:grid;gap:.2in;max-width:5.6in;font-size:16pt"><p>Concepts in syllabus order, each with its definition, formulas and worked examples.</p>
    <p>${distributions.length ? `${distributions.length} distributions on two facing pages, each with a plot, its mean and its variance.` : 'BA II Plus keys for loans, bonds, annuities and net present value.'}</p>
    ${exerciseCount ? '<p>Questions beside your notes on every concept, with an answer key at the back.</p>' : ''}<p>A formula sheet in syllabus order, with the page each formula is taught on.</p>
    <p>Scan the code on any concept to practice it online.</p><p>Lies flat on your desk.</p></div>
    <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end"><div>${name}<p style="font-size:10pt;margin-top:.2in;max-width:3.6in">Independent of the examining bodies, and not endorsed by them. Text and figures CC BY-SA 4.0.</p></div>
    <div style="width:2in;height:1.2in;background:#fff"></div></div>`)
  for (const [file, content] of [['cover-front', front], ['cover-back', back]]) {
    // Opened from disk like the pages: file: fonts don't load otherwise.
    const at = path.join(OUT, `${file}.html`)
    await writeFile(at, content)
    await tab.goto(pathToFileURL(at).href)
    await tab.evaluate(() => document.fonts.ready)
    await tab.evaluate(fitCover)
    // The cover's picture on its own, for a box that holds the book (study-guide-box.mjs).
    if (file === 'cover-front') await writeFile(path.join(OUT, 'cover-art.svg'), await tab.evaluate(() => [...document.querySelectorAll('svg')].find(s => !s.closest('.name, .ticks'))?.outerHTML ?? ''))
    await tab.pdf({ path: path.join(OUT, `${file}.pdf`), preferCSSPageSize: true, printBackground: true })
  }
  if (result) {
    await writeFile(path.join(OUT, 'book.json'), JSON.stringify({ exam: EXAM, name: bookName, subject, code: shortCode, accent: ACCENT, edition: EDITION, concepts: count, included, formulas: formulaCount, ...result }, null, 1))
    const over = result.report.filter(r => r.over)
    const wide = result.report.filter(r => r.wide)
    console.log(`${result.pages} pages, ${count} concepts → ${path.relative(process.cwd(), OUT) || OUT}`)
    if (result.short.length) { console.error(`Runs off its page: ${result.short.join(', ')}`); process.exitCode = 1 }
    if (result.small) console.log(`${result.small} formulas on the sheet are set under 5.5pt`)
    if (over.length) console.log(`Under 1.6in of notes: ${over.map(r => r.name).join(', ')}`)
    if (wide.length) console.log(`Wider than its column: ${wide.map(r => r.name).join(', ')}`)
    if (result.errors) { console.error(`${result.errors} formulas didn't typeset`); process.exitCode = 1 }
  }
} finally {
  await browser.close()
}
