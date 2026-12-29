// Filmstrip of animated figures, for looking at how each one plays in.
//   node mass_film.js DIR OUT.png [dark|light] [file.svg ...]
// One row per figure, one frame per time in TIMES (seconds); the last is the
// finished picture. With no files, the first twelve .svg in DIR.
const { chromium } = require('playwright')
const fs = require('fs'); const path = require('path')
const TIMES = [0.4, 1.2, 2, 2.8, 3.6, 4.4, 5.2, 8]
;(async () => {
  const [dir, out, theme = 'dark', ...given] = process.argv.slice(2)
  const files = given.length ? given : fs.readdirSync(dir).filter(f => f.endsWith('.svg')).sort().slice(0, 12)
  const dark = theme === 'dark'
  const rows = files.map(f => `<div class="name">${f.replace(/\.svg$/, '').replace(/_/g, ' ')}</div>` +
    TIMES.map(t => `<i><iframe data-t="${t}" src="file://${path.resolve(dir, f)}#${theme}"></iframe></i>`).join('')).join('')
  const html = `<style>body{margin:0;padding:12px;background:${dark ? '#000' : '#fff'};color:${dark ? '#fff' : '#000'};font:12px system-ui;display:grid;grid-template-columns:repeat(${TIMES.length},200px);gap:8px}.name{grid-column:1/-1}i{display:block;width:200px;height:204px;overflow:hidden}iframe{width:360px;height:366px;border:0;transform:scale(.5555);transform-origin:0 0}</style>${rows}`
  const tmp = out + '.html'; fs.writeFileSync(tmp, html)
  const b = await chromium.launch()
  const p = await b.newPage({ viewport: { width: TIMES.length * 208 + 24, height: files.length * 236 + 24 } })
  // hold every figure at its start until its frame is set: a short one would have finished
  await p.addInitScript(() => document.addEventListener('DOMContentLoaded', () => document.getAnimations().forEach(a => a.pause())))
  await p.goto('file://' + path.resolve(tmp), { waitUntil: 'load' })
  for (const fr of p.frames().slice(1)) {
    const t = Number(await (await fr.frameElement()).getAttribute('data-t'))
    await fr.evaluate(ms => { for (const a of document.getAnimations()) { a.pause(); a.currentTime = ms } }, t * 1000)
  }
  await p.screenshot({ path: out, fullPage: true }); await b.close(); fs.unlinkSync(tmp)
})()
