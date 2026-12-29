// Contact sheet of SVG figures, for looking at a batch at once.
//   node mass_sheet.js DIR OUT.png [dark|light] [file.svg ...]
// With no files, every .svg in DIR. Each figure is drawn at 300 px, named under it.
// The figures animate; the sheet asks for reduced motion, which is the finished picture.
// mass_film.js shows them part-way.
const { chromium } = require('playwright')
const fs = require('fs'); const path = require('path')
;(async () => {
  const [dir, out, theme = 'dark', ...given] = process.argv.slice(2)
  const files = given.length ? given : fs.readdirSync(dir).filter(f => f.endsWith('.svg')).sort()
  const dark = theme === 'dark'
  const cells = files.map(f => `<figure><img src="file://${path.resolve(dir, f)}#${theme}"><figcaption>${f.replace(/\.svg$/, '').replace(/_/g, ' ')}</figcaption></figure>`).join('')
  const html = `<style>body{margin:0;padding:16px;background:${dark ? '#000' : '#fff'};color:${dark ? '#fff' : '#000'};font:13px system-ui;display:grid;grid-template-columns:repeat(4,300px);gap:16px}figure{margin:0}img{width:300px;display:block}figcaption{margin-top:4px}</style>${cells}`
  const tmp = out + '.html'; fs.writeFileSync(tmp, html)
  const b = await chromium.launch(); const p = await b.newPage({ reducedMotion: 'reduce', viewport: { width: 4 * 316 + 16, height: 600 } })
  await p.goto('file://' + path.resolve(tmp)); await p.waitForTimeout(500)
  await p.screenshot({ path: out, fullPage: true }); await b.close(); fs.unlinkSync(tmp)
})()
