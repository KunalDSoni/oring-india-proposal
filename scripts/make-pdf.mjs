// Builds pdf/O-Ring-India-Proposal-EN.pdf and -TH.pdf: the website exactly as it looks
// on a 1440px desktop screen (screen styles, final chart states), as one continuous page.
// Needs Google Chrome and puppeteer-core:  npm i puppeteer-core && node scripts/make-pdf.mjs
import puppeteer from 'puppeteer-core';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'pdf');
const WIDTH = 1440;
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sleep = ms => new Promise(r => setTimeout(r, ms));

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
try {
  for (const lang of ['en', 'th']) {
    const page = await browser.newPage();
    await page.setViewport({ width: WIDTH, height: 900, deviceScaleFactor: 1 });
    await page.emulateMediaType('screen');           // website styles, not the print stylesheet
    await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href + '?lang=' + lang, { waitUntil: 'networkidle0', timeout: 60000 });
    await page.evaluate(() => document.fonts.ready);

    // Scroll through once so every reveal, chart and map step plays to its final state.
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < total; y += 400) { await page.evaluate(v => scrollTo(0, v), y); await sleep(120); }
    await sleep(2500);
    await page.evaluate(() => { scrollTo(0, 0); document.querySelectorAll('.rv').forEach(e => e.classList.add('in')); });

    // Chrome's print layout evaluates width media queries against a narrower width than the
    // page (it reads the page size in points), which flips chapters to the tablet layout.
    // Freeze every @media rule to its value on this 1440px screen so print can't change it.
    await page.evaluate(() => {
      const freeze = rules => { for (const r of rules) {
        if (r instanceof CSSMediaRule) { r.media.mediaText = matchMedia(r.media.mediaText).matches ? 'all' : 'not all'; freeze(r.cssRules); }
        else if (r.cssRules) freeze(r.cssRules);
      } };
      for (const s of document.styleSheets) { try { freeze(s.cssRules); } catch (e) { /* cross-origin font CSS */ } }
    });

    await page.addStyleTag({ content: `
      header.top{position:relative!important}
      [data-pdf]{visibility:hidden}
      .group-logos img{filter:none!important;opacity:1!important}
      .letter .card{box-shadow:none!important}` });   // Chrome's PDF output draws this soft shadow as a grey slab
    await sleep(300);

    // One page, ending exactly at the bottom of the footer.
    const H = await page.evaluate(() => Math.ceil(document.querySelector('body > footer').getBoundingClientRect().bottom + scrollY));
    await page.addStyleTag({ content: `@page{size:${WIDTH}px ${H}px;margin:0}` });
    await sleep(200);

    const out = path.join(OUT, `O-Ring-India-Proposal-${lang.toUpperCase()}.pdf`);
    await page.pdf({ path: out, printBackground: true, preferCSSPageSize: true, pageRanges: '1' });
    console.log(lang, `${WIDTH}x${H}px ->`, path.relative(ROOT, out));
    await page.close();
  }
} finally {
  await browser.close();
}
