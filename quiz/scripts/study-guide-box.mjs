#!/usr/bin/env node
// The box a set of printed workbooks is sold in (docs/study-guide-book.md):
// one flat sheet of artwork, back | edge | front, drawn from the books
// themselves, so what the box says is inside is what was built.
//
//   npm run book:box -- --name "Preliminary Actuarial Exam Starter Pack" --out <folder> <book folder> <book folder> …
//
// Each folder is an `npm run book` output. Writes box.pdf with 0.125in of
// bleed. The panel sizes are the books' plus room for the coil; a box maker's
// own template replaces them (--panel 9.25x11.25x1.6).

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'esbuild'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const option = (name, fallback) => { const i = args.indexOf(`--${name}`); return i < 0 ? fallback : args.splice(i, 2)[1] }
const NAME = option('name', 'Preliminary Actuarial Exam Starter Pack')
const OUT = path.resolve(option('out', path.join(ROOT, 'book-out/box')))
const [W, H, D] = option('panel', '9.25x11.25x1.6').split('x').map(Number)
const books = args.map(dir => ({
  ...JSON.parse(readFileSync(path.join(dir, 'book.json'), 'utf8')),
  art: readFileSync(path.join(dir, 'cover-art.svg'), 'utf8'),
}))
if (books.length < 2) throw new Error('A box needs the folders of at least two books')

const bundled = await build({
  stdin: { contents: `export { examMonogram } from './src/lib/examLogo'`, resolveDir: ROOT, loader: 'ts' },
  bundle: true, format: 'esm', platform: 'node', write: false, alias: { '@': path.join(ROOT, 'src') },
})
const { examMonogram } = await import(`data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].text).toString('base64')}`)

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const logo = await readFile(path.join(ROOT, 'public/actuarialnotes-logo.svg'), 'utf8')
const face = w => `@font-face{font-family:Book;font-weight:${w};src:url(${pathToFileURL(path.join(ROOT, `node_modules/@fontsource/source-sans-3/files/source-sans-3-latin-${w}-normal.woff2`)).href})}`
const tile = (b, size) => {
  const mark = examMonogram(b.code)
  return `<div class="tile" style="width:${size}in;height:${size}in;border-radius:${size * .24}in;background:${b.accent};font-size:${(size * mark.fontScale * 1.1).toFixed(3)}in">${mark.lines.map(l => `<span>${esc(l)}</span>`).join('')}</div>`
}
const brand = `<div class="brand">${logo}Actuarial Notes</div>`
const [first, last] = [NAME.replace(/ (\w+ \w+)$/, ''), NAME.match(/ (\w+ \w+)$/)?.[1] ?? '']
const B = 0.125

/** The app's checkmark, as on the covers. */
const CHECK = fill => `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="${fill}"/><path d="M6.6 12.4L10.3 16.1L17.4 8.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`

const sheet = `<!doctype html><meta charset="utf-8"><style>${[400, 600, 700].map(face).join('')}
@page{size:${2 * W + D + 2 * B}in ${H + 2 * B}in;margin:0}*{box-sizing:border-box}
body{margin:0;width:${2 * W + D + 2 * B}in;height:${H + 2 * B}in;padding:${B}in;background:#000;color:#fff;font:15pt/1.35 Book,sans-serif;display:flex;overflow:hidden;-webkit-print-color-adjust:exact}
p,h1,h2{margin:0}.panel{height:${H}in;display:flex;flex-direction:column;position:relative;flex:none}
.tile{display:grid;place-content:center;text-align:center;font-weight:700;line-height:1;flex:none}
.brand{display:flex;align-items:center;gap:.14in;font-size:16pt;font-weight:600;white-space:nowrap}.brand svg{width:.5in}.brand path{fill:#fff}
.front{width:${W}in;padding:.8in}.front h1{font-size:33pt;line-height:1.1;font-weight:400;max-width:5.2in}.front h1 b{display:block;font-size:74pt;line-height:.98;letter-spacing:-.03em;margin-top:.08in;white-space:nowrap}
.tiles{display:flex;gap:.15in;margin-bottom:.45in}
.front{isolation:isolate}.arts{position:absolute;inset:-${B}in -${B}in -${B}in 0;overflow:hidden;z-index:-1}.arts>div{position:absolute;left:0;width:100%;height:100%}.arts svg{width:100%;height:100%;display:block}.shade{inset:0;background:linear-gradient(180deg,#000 0,rgb(0 0 0/.86) 26%,rgb(0 0 0/.1) 42%,rgb(0 0 0/.1) 58%,rgb(0 0 0/.9) 78%,#000 100%)}
.edge{width:${D}in;align-items:center;padding:.5in 0;border:0}.edge .tile+.tile{margin-top:.14in}
.edge p{writing-mode:vertical-rl;font-size:23pt;font-weight:700;margin:auto 0;white-space:nowrap}.edge svg{width:.6in}.edge path{fill:#fff}
.back{width:${W}in;padding:.8in}.back h2{font-size:34pt;line-height:1.1;max-width:6.4in}
.book{display:flex;gap:.3in;align-items:flex-start}.book h3{margin:0;font-size:20pt;line-height:1.15}
.ticks{display:grid;grid-template-columns:1fr 1fr;gap:.06in .25in;font-size:13.5pt;margin-top:.1in}.ticks div{display:flex;gap:.09in;align-items:center;white-space:nowrap}.ticks svg{width:.2in;flex:none}
.code{width:2in;height:1.2in;background:#fff;flex:none}</style>
<section class="panel back"><h2>Two exams, and room to write down what you learn.</h2>
  <div style="display:grid;gap:.38in;margin-top:.6in">${books.map(b => `<div class="book">${tile(b, .95)}<div><h3>${esc(b.name)}: ${esc(b.subject)}</h3><p>${b.pages} pages, coil bound.</p><div class="ticks">${b.included.map(t => `<div>${CHECK(b.accent)}${esc(t)}</div>`).join('')}</div></div></div>`).join('')}</div>
  <div style="margin-top:.6in;display:grid;gap:.14in;font-size:16pt"><p>Every concept on the syllabus, with its definition, formulas and worked examples.</p><p>Scan the code on any concept to practice it online.</p></div>
  <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;gap:.4in"><div>${brand}<p style="font-size:10pt;margin-top:.2in;max-width:4in">Independent of the examining bodies, and not endorsed by them. Text and figures CC BY-SA 4.0.</p></div><div class="code"></div></div></section>
<section class="panel edge">${books.map(b => tile(b, .85)).join('')}<p>${esc(NAME)}</p>${logo}</section>
<section class="panel front"><div class="arts">${[...books].reverse().map((b, i) => `<div style="top:${(i + 1 - books.length) * 1.1 + i * 1.5 + .4}in">${b.art}</div>`).join('')}<div class="shade"></div></div><div class="tiles">${books.map(b => tile(b, 1.05)).join('')}</div>
  <h1>${esc(first)}<b>${esc(last)}</b></h1><div style="flex:1"></div>
  <p style="font-size:19pt;font-weight:600;margin-bottom:.4in">${esc(books.map(b => b.name).join(' and '))} workbooks<br><span style="font-weight:400">${esc(books[0].edition)} edition</span></p>${brand}</section>`
  .replace('Two exams', `${['Two', 'Three', 'Four', 'Five', 'Six'][books.length - 2] ?? books.length} exams`)

await mkdir(OUT, { recursive: true })
const file = path.join(OUT, 'box.html')
await writeFile(file, sheet)
const { chromium } = await import('@playwright/test')
const browser = await chromium.launch(existsSync('/opt/pw-browsers/chromium') ? { executablePath: '/opt/pw-browsers/chromium' } : {})
try {
  const tab = await browser.newPage()
  await tab.goto(pathToFileURL(file).href)
  await tab.evaluate(() => document.fonts.ready)
  await tab.pdf({ path: path.join(OUT, 'box.pdf'), preferCSSPageSize: true, printBackground: true })
  console.log(`${NAME}: ${books.map(b => `${b.name} (${b.pages} pages)`).join(', ')} → ${path.relative(process.cwd(), OUT) || OUT}`)
} finally {
  await browser.close()
}
