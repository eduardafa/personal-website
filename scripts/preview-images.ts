/**
 * Draws the pictures shown when a link to the site is shared: one for the home page and one per project, in both
 * languages. Run `pnpm preview-images` after changing a title, a tagline or the intro, and commit the result.
 */
import { mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { ui, type Lang } from '../src/i18n/ui.ts';

const font = readFileSync('node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2', 'base64');
const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');

const html = (title: string, text: string, command: string, footer: string) => `<!doctype html>
<style>
  @font-face { font-family: Mono; font-weight: 100 800; src: url(data:font/woff2;base64,${font}); }
  * { margin: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px; padding: 76px 88px; background: #161819; color: #eceeea; font-family: Mono;
    display: flex; flex-direction: column; justify-content: space-between;
  }
  h1 { font-size: 80px; font-weight: 700; line-height: 1.1; letter-spacing: -0.02em; }
  .text { margin-top: 26px; font-size: 36px; line-height: 1.45; color: #a3aaa6; text-wrap: balance; }
  .prompt { display: flex; align-items: flex-end; gap: 24px; font-size: 48px; line-height: 1; }
  .prompt b { font-weight: 500; }
  .prompt i { width: 64px; height: 118px; background: #dfe96b; }
  .prompt span { color: #a3aaa6; }
  .footer { margin-left: auto; font-size: 28px; }
</style>
<div><h1>${escape(title)}</h1><p class="text">${escape(text)}</p></div>
<div class="prompt"><span>$</span>${command && `<b>${escape(command)}</b>`}<i></i><span class="footer">${escape(footer)}</span></div>`;

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

async function draw(file: string, ...content: Parameters<typeof html>) {
  await page.setContent(html(...content));
  await page.evaluate(() => document.fonts.ready);
  const overflows = await page.evaluate(() => document.body.scrollHeight > 630 || document.body.scrollWidth > 1200);
  if (overflows) throw new Error(`The text doesn't fit in ${file}`);
  await page.screenshot({ path: file });
  console.log(file);
}

for (const lang of ['en', 'pt'] satisfies Lang[]) {
  const t = ui[lang];
  const folder = `src/content/projects/${lang}`;
  mkdirSync(`public/preview/${lang}`, { recursive: true });
  await draw(`public/preview/${lang}/home.png`, 'Eduarda França', t.intro, '', 'portfolio');
  for (const name of readdirSync(folder)) {
    const slug = name.replace('.md', '');
    const source = readFileSync(`${folder}/${name}`, 'utf8');
    const field = (key: string) => {
      const value = source.match(new RegExp(`^${key}: "(.*)"$`, 'm'))?.[1];
      if (!value) throw new Error(`No ${key} in ${name}`);
      return value;
    };
    const command = `${t.terminal.commands.open} ${t.terminal.names[slug as keyof typeof t.terminal.names]}`;
    await draw(`public/preview/${lang}/${slug}.png`, field('title'), field('tagline'), command, 'Eduarda França');
  }
}
await browser.close();
