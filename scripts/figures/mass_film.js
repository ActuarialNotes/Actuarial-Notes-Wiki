// Filmstrip of animated figures, for looking at how each one plays in.
//   node mass_film.js DIR OUT.png [dark|light] [file.svg ...]
// One row per figure, one frame per time in TIMES (seconds); the last is the
// finished picture. With no files, the first eight .svg in DIR.
// Each frame is the figure itself, frozen: every delay is moved back by the
// frame's time and the animations are paused, so what is drawn is exactly the
// figure at that moment however long the page took to load.
const { chromium } = require('playwright')
const fs = require('fs'); const path = require('path'); const os = require('os')
const TIMES = [0.4, 1.2, 2, 2.8, 3.6, 4.4, 5.2, 9]
;(async () => {
  const [dir, out, theme = 'dark', ...given] = process.argv.slice(2)
  const files = given.length ? given : fs.readdirSync(dir).filter(f => f.endsWith('.svg')).sort().slice(0, 8)
  const dark = theme === 'dark'
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'film-'))
  const frozen = (f, t, k) => {
    const svg = fs.readFileSync(path.resolve(dir, f), 'utf8')
      .replace(/--d:([\d.]+)s/g, (_, d) => `--d:${(Number(d) - t).toFixed(3)}s`)
      .replace('</style>', '* { animation-play-state: paused !important; }</style>')
    const p = path.join(tmpDir, `${k}.svg`); fs.writeFileSync(p, svg); return p
  }
  let k = 0
  const rows = files.map(f => `<div class="name">${f.replace(/\.svg$/, '').replace(/_/g, ' ')}</div>` +
    TIMES.map(t => `<i><iframe src="file://${frozen(f, t, k++)}#${theme}"></iframe></i>`).join('')).join('')
  const html = `<style>body{margin:0;padding:12px;background:${dark ? '#000' : '#fff'};color:${dark ? '#fff' : '#000'};font:12px system-ui;display:grid;grid-template-columns:repeat(${TIMES.length},200px);gap:8px}.name{grid-column:1/-1}i{display:block;width:200px;height:204px;overflow:hidden}iframe{width:360px;height:366px;border:0;transform:scale(.5555);transform-origin:0 0}</style>${rows}`
  const tmp = path.join(tmpDir, 'sheet.html'); fs.writeFileSync(tmp, html)
  const b = await chromium.launch()
  const p = await b.newPage({ viewport: { width: TIMES.length * 208 + 24, height: files.length * 236 + 24 } })
  await p.goto('file://' + tmp, { waitUntil: 'load' }); await p.waitForTimeout(200)
  await p.screenshot({ path: out, fullPage: true }); await b.close()
  fs.rmSync(tmpDir, { recursive: true, force: true })
})()
