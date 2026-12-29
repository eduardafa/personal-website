import { expect, test, type Page } from '@playwright/test';

const pages = ['', 'projects/', 'projects/snapfit/', 'about/'];

async function run(page: Page, command: string) {
  await page.locator('#command').fill(command);
  await page.locator('#command').press('Enter');
}
/** The terminal's place as rounded percentages: left, top, width, height. */
const terminal = (page: Page) =>
  page.locator('#terminal').evaluate((el) => [el.style.left, el.style.top, el.style.width, el.style.height].map((v) => Math.round(parseFloat(v))));

test('every page loads without errors or sideways scrolling, in both languages', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  // Safari logs that it ignores interactive-widget, which is there for Chrome and Firefox on Android.
  page.on('console', (m) => m.type() === 'error' && !m.text().includes('interactive-widget') && errors.push(m.text()));
  for (const prefix of ['/', '/pt/']) {
    for (const path of pages) {
      expect((await page.goto(prefix + path))?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, prefix + path).toBeLessThanOrEqual(0);
    }
  }
  expect(errors).toEqual([]);
});

test('the language switch keeps you on the same page', async ({ page }) => {
  await page.goto('/projects/snapfit/');
  await expect(page.locator('.site > a')).toHaveText('PT');
  await page.getByRole('link', { name: 'Português' }).click();
  await expect(page).toHaveURL('/pt/projects/snapfit/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL('/projects/snapfit/');
});

test('clicking a project types the command and opens the project, and Escape closes it', async ({ page }, info) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'TokenBar for Linux' }).click();
  await expect(page.locator('#log')).toContainText('$ open tokenbar');
  const demo = page.getByRole('region', { name: 'TokenBar for Linux' });
  await expect(demo).toBeVisible();
  await expect(demo.getByRole('link', { name: 'About this project' })).toHaveAttribute('href', '/projects/tokenbar/');
  await page.keyboard.press('Escape');
  await expect(demo).toBeHidden();
  // On a phone, focusing the prompt would open the keyboard.
  if (info.project.use.isMobile) await expect(page.locator('#command')).not.toBeFocused();
  else await expect(page.locator('#command')).toBeFocused();
});

test('commands answer, complete with Tab and never run as HTML', async ({ page }) => {
  await page.goto('/');
  await run(page, 'help');
  await expect(page.locator('#log')).toContainText('see a project');
  await run(page, '<b>hi</b>');
  await expect(page.locator('#log')).toContainText('<b>hi</b>: command not found');
  await run(page, 'clear');
  await expect(page.locator('#log')).toBeEmpty();
  await page.locator('#command').fill('open te');
  await page.locator('#command').press('Tab');
  await expect(page.locator('#command')).toHaveValue('open tennis');
});

test('the name and projects stay in place while the log scrolls, and cls clears it', async ({ page }) => {
  await page.goto('/pt/'); // The longer texts.
  const places = () => Promise.all(['h1', '#project-links', '#project-links li:last-child'].map(async (s) => (await page.locator(s).boundingBox())!.y));
  const before = await places();
  for (let i = 0; i < 12; i++) await run(page, i % 2 ? 'whoami' : 'ajuda');
  expect(await places()).toEqual(before);
  await expect(page.locator('#log > :last-child')).toBeInViewport();
  await expect(page.locator('#command')).toBeInViewport();
  await run(page, 'cls');
  await expect(page.locator('#log')).toBeEmpty();
});

test('Tab goes through the suggestions, and clicking one runs it', async ({ page }) => {
  await page.goto('/');
  const prompt = page.locator('#command');
  await prompt.fill('cl');
  const options = page.locator('#options button');
  await expect(options).toHaveText(['close', 'clear', 'cls']);
  for (const expected of ['close', 'clear', 'cls', 'close']) {
    await prompt.press('Tab');
    await expect(prompt).toHaveValue(expected);
  }
  await prompt.fill('open');
  await page.getByRole('button', { name: 'open tennis' }).click();
  await expect(page.getByRole('region', { name: 'Herdr Tennis' })).toBeVisible();
  await expect(options).toHaveCount(0);
  // With nothing to complete, Tab still leaves the prompt.
  await prompt.fill('');
  await prompt.press('Tab');
  await expect(prompt).not.toBeFocused();
});

test('the Portuguese terminal understands Portuguese, English and accents', async ({ page }) => {
  await page.goto('/pt/');
  await run(page, 'abrir tênis');
  await expect(page.getByRole('region', { name: 'Herdr Tennis' })).toBeVisible();
  await run(page, 'open bateria');
  await expect(page.getByRole('region', { name: 'E-drum Practice Coach' })).toBeVisible();
  await run(page, 'jogar bateria');
  await expect(page.getByRole('button', { name: 'Começar a batida' })).toBeVisible();
  await run(page, 'fechar');
  await expect(page.locator('#demo')).toBeHidden();
  await run(page, 'sobre');
  await expect(page).toHaveURL('/pt/about/');
});

test('the main project comes first everywhere', async ({ page }) => {
  const order = ['E-drum Practice Coach', 'Snapfit', 'TokenBar for Linux', 'Herdr Tennis'];
  await page.goto('/');
  await expect(page.locator('#project-links b')).toHaveText(order);
  await run(page, 'ls');
  await expect(page.locator('#log pre')).toHaveText('drums  snapfit  tokenbar  tennis');
  await page.goto('/projects/');
  await expect(page.locator('.project-rows h2')).toHaveText(order);
});

test('opening a project shows its real pictures, and every stop can be reached', async ({ page }) => {
  for (const [home, slug] of [['/', 'snapfit'], ['/pt/', 'drums'], ['/', 'tokenbar'], ['/pt/', 'tennis']] as const) {
    await page.goto(`${home}#${slug}`);
    const steps = page.locator('.steps button');
    await expect(steps.first()).toBeVisible();
    for (let i = 0; i < (await steps.count()); i++) {
      await steps.nth(i).click();
      await expect(steps.nth(i)).toHaveAttribute('aria-current', 'step');
      expect(await steps.nth(i).getAttribute('aria-label')).toContain((await page.locator('.caption').textContent())!);
      const picture = page.locator('.view img:visible');
      await expect(picture).toHaveCount(1);
      await expect(picture).toHaveAttribute('alt', /.+/);
      await expect.poll(() => picture.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    }
  }
});

test('a tour plays once by itself, and stops as soon as the visitor chooses', async ({ page }) => {
  await page.clock.install();
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.getByRole('link', { name: 'TokenBar for Linux' }).click();
  await page.clock.runFor(2000); // The command types itself.
  const steps = page.locator('.steps button');
  const current = (i: number) => expect(steps.nth(i)).toHaveAttribute('aria-current', 'step');
  await current(0);
  await page.clock.runFor(5500);
  await current(1);
  await steps.nth(0).click();
  await page.clock.runFor(20_000);
  await current(0);
  await page.locator('#demo').press('ArrowLeft');
  await current(2);
});

test('with reduced motion, a tour waits for the visitor', async ({ page }) => {
  await page.clock.install();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#tokenbar');
  await expect(page.locator('.steps button').first()).toHaveAttribute('aria-current', 'step');
  await page.clock.runFor(20_000);
  await expect(page.locator('.steps button').first()).toHaveAttribute('aria-current', 'step');
});

test('games say they are not the real project', async ({ page }) => {
  await page.goto('/');
  await run(page, 'play tennis');
  await expect(page.getByRole('region', { name: 'Just for fun: tennis' })).toContainText('not the real project');
  await run(page, 'open tennis');
  await expect(page.getByRole('region', { name: 'Herdr Tennis' })).not.toContainText('not the real project');
  await run(page, 'play');
  await expect(page.locator('#log')).toContainText('Try: play tennis');
});

test('Snapfit snaps the page, and repeating a side changes the size', async ({ page }, info) => {
  await page.goto('/#play-snapfit');
  const phone = info.project.use.isMobile;
  await expect(page.locator('#demo')).toBeVisible();
  expect(await terminal(page)).toEqual(phone ? [0, 0, 100, 33] : [0, 0, 50, 100]);
  const press = (name: string) => page.getByRole('button', { name: `Snap: ${name}` }).click();
  await press('bottom');
  expect(await terminal(page)).toEqual([0, 50, 100, 50]);
  await press('bottom');
  expect(await terminal(page)).toEqual([0, 33, 100, 67]);
  if (phone) return;
  await page.keyboard.press('ArrowRight');
  expect(await terminal(page)).toEqual([50, 0, 50, 100]);
});

test('drum hits on the beat count as on time, and off the beat as early or late', async ({ page }) => {
  await page.goto('/#play-drums');
  await page.getByRole('button', { name: 'Start the beat' }).click();
  // Hits right after a beat light changes, then a third of a beat (222 ms) after one.
  const results = await page.evaluate(async () => {
    const lights = [...document.querySelectorAll('.beats i')];
    const current = () => lights.findIndex((l) => l.classList.contains('on'));
    const nextBeat = async () => {
      const before = current();
      while (current() === before) await new Promise(requestAnimationFrame);
    };
    const hit = () => {
      document.querySelector('#demo')!.dispatchEvent(new KeyboardEvent('keydown', { key: 's' }));
      return document.querySelector('.big')!.textContent;
    };
    await nextBeat();
    await nextBeat();
    const on = hit();
    await nextBeat();
    await new Promise((done) => setTimeout(done, 222));
    return [on, hit()];
  });
  expect(results[0]).toContain('on time');
  expect(results[1]).toMatch(/early|late/);
});

test('TokenBar meters the commands typed during the visit', async ({ page }) => {
  await page.goto('/#play-tokenbar');
  const used = page.locator('.used');
  await expect(used).toContainText('tokens');
  const before = await used.textContent();
  await run(page, 'help');
  await expect(used).not.toHaveText(before!);
});

test('tennis serves by itself, ends on a miss and can restart', async ({ page }) => {
  await page.goto('/#play-tennis');
  await page.locator('#stage').waitFor();
  const again = page.getByRole('button', { name: 'Serve again' });
  await page.keyboard.down('ArrowUp');
  await expect(again).toBeVisible({ timeout: 25_000 });
  await page.keyboard.up('ArrowUp');
  await again.click();
  await expect(again).toBeHidden();
});

test('tennis plays even when a key is pressed the moment it opens', async ({ page }) => {
  // Presses the key as soon as the game is on the page, before the browser has laid it out.
  await page.addInitScript(() => {
    new MutationObserver((_, observer) => {
      const button = document.querySelector('.go');
      if (!button) return;
      observer.disconnect();
      button.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }));
    }).observe(document, { childList: true, subtree: true });
  });
  await page.goto('/#play-tennis');
  await expect(page.locator('.rally')).not.toHaveText('0', { timeout: 10_000 });
});

test('with reduced motion, tennis waits for the visitor to serve', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#play-tennis');
  await page.waitForTimeout(1500);
  await expect(page.getByRole('button', { name: 'Serve', exact: true })).toBeVisible();
});

test('without JavaScript, projects are ordinary links', async ({ browser }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  await page.goto('http://localhost:4329/');
  await expect(page.locator('#command')).toBeHidden();
  await page.getByRole('link', { name: 'Snapfit' }).click();
  await expect(page).toHaveURL('http://localhost:4329/projects/snapfit/');
});

test('the E-drum Practice Coach links to the live app everywhere it appears', async ({ page }) => {
  const app = 'https://e-drum-practice-coach.eduardafa.workers.dev/';
  for (const url of ['/#drums', '/projects/', '/projects/e-drum-practice-coach/']) {
    await page.goto(url);
    await expect(page.getByRole('link', { name: 'Open the app' })).toHaveAttribute('href', app);
  }
  await page.goto('/#tennis');
  await expect(page.locator('#demo')).toBeVisible();
  await expect(page.locator('#demo-live')).toBeHidden();
});

test('the E-drum Practice Coach can be tried inside the site, and loads only when asked', async ({ page, isMobile }) => {
  const app = 'https://e-drum-practice-coach.eduardafa.workers.dev/';
  let loads = 0;
  await page.route(`${app}**`, (route) => {
    loads++;
    return route.fulfill({ contentType: 'text/html', body: '<h1>The app</h1>' });
  });
  await page.goto('/#drums');
  const tryHere = page.getByRole('button', { name: 'Try it here' });
  await expect(page.locator('.view')).toBeVisible();
  if (isMobile) return expect(tryHere).toBeHidden(); // Too small for the app.
  expect(loads).toBe(0);
  await tryHere.click();
  await expect(page.frameLocator('#stage iframe').getByRole('heading', { name: 'The app' })).toBeVisible();
  await expect(page.locator('#stage iframe')).toHaveAttribute('allow', /midi/);
  await expect(page.locator('#demo-hint')).toContainText('Space (kick)');
  await expect(tryHere).toBeHidden();
  await expect(page.getByRole('link', { name: 'Open the app' })).toBeVisible();
  // Closing it stops the app, and opening the project again starts with the tour.
  await page.getByRole('button', { name: 'Close' }).click();
  await expect(page.locator('iframe')).toHaveCount(0);
  await run(page, 'open drums');
  await expect(page.locator('.view')).toBeVisible();
  await expect(tryHere).toBeVisible();
  await run(page, 'open tennis');
  await expect(tryHere).toBeHidden();
});

test('About shows experience, education and tools, and links to LinkedIn and GitHub, which are not in the menu', async ({ page }) => {
  for (const [home, about, sections] of [
    ['/', 'About', ['Experience', 'Education', 'What I work with']],
    ['/pt/', 'Sobre', ['Experiência', 'Formação', 'Com o que trabalho']],
  ] as const) {
    await page.goto(home);
    await expect(page.locator('.site').getByRole('link', { name: /LinkedIn|GitHub/ })).toHaveCount(0);
    await page.locator('.site').getByRole('link', { name: about }).click();
    await expect(page).toHaveURL(`${home}about/`);
    const main = page.locator('main');
    await expect(main.getByRole('heading', { level: 2 })).toHaveText(sections);
    await expect(main.locator('.history li')).toHaveCount(7);
    await expect(main).not.toContainText('[');
    await expect(main.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/eduardandrade');
    await expect(main.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/eduardafa');
  }
});

test('the Herdr Tennis tour names and shows every tab', async ({ page }) => {
  await page.goto('/#tennis');
  await expect(page.locator('.steps button')).toHaveText(['Court', 'Terminals', 'Post-its', 'PRs', 'Diffs', 'Worktrees', 'Linear', 'Releases']);
  await page.getByRole('button', { name: /^Linear:/ }).click();
  await expect(page.getByRole('img', { name: 'The Linear tab' })).toBeVisible();
});

test('every page has its own language preview image for shared links', async ({ page, request }) => {
  const slugs = ['snapfit', 'e-drum-practice-coach', 'tokenbar', 'herdr-tennis'];
  for (const lang of ['en', 'pt']) {
    for (const path of ['', 'projects/', ...slugs.map((slug) => `projects/${slug}/`)]) {
      await page.goto(`${lang === 'pt' ? '/pt/' : '/'}${path}`);
      const image = new URL((await page.locator('meta[property="og:image"]').getAttribute('content'))!);
      const name = slugs.find((slug) => path.includes(slug)) ?? 'home';
      expect(image.pathname).toBe(`/preview/${lang}/${name}.png`);
      const png = await (await request.get(image.pathname)).body();
      expect([png.toString('latin1', 1, 4), png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual(['PNG', 1200, 630]);
    }
  }
});

test('contact and github answer with a link', async ({ page }) => {
  const linkedin = 'https://www.linkedin.com/in/eduardandrade';
  for (const [home, command] of [['/', 'contact'], ['/pt/', 'contato'], ['/', 'linkedin']] as const) {
    await page.goto(home);
    await run(page, command);
    const answer = page.locator('#log a');
    await expect(answer).toHaveAttribute('href', linkedin);
    await expect(answer).toBeInViewport();
  }
  await run(page, 'github');
  await expect(page.locator('#log a').last()).toHaveAttribute('href', 'https://github.com/eduardafa');
});

test('sudo and resume answer like a terminal, and stay out of help and suggestions', async ({ page }) => {
  for (const [home, help, hire, resume, missing] of [
    ['/', 'help', 'sudo hire eduarda', 'resume', 'No such file'],
    ['/pt/', 'ajuda', 'sudo contratar eduarda', 'currículo', 'Arquivo ou diretório não encontrado'],
  ] as const) {
    await page.goto(home);
    const answer = page.locator('#log > :last-child pre');
    await run(page, help);
    await expect(answer).not.toContainText(/sudo|resume|curriculo/);
    await run(page, hire);
    await expect(answer.getByRole('link')).toHaveAttribute('href', 'https://www.linkedin.com/in/eduardandrade');
    await run(page, 'sudo rm -rf /');
    await expect(answer).toContainText('sudoers');
    await run(page, resume);
    await expect(answer).toContainText(`eduarda.pdf: ${missing}`);
    for (const start of ['su', 'res', 'cur']) {
      await page.locator('#command').fill(start);
      await expect(page.locator('#options button')).toHaveCount(0);
    }
  }
});

test('the sitemap lists pages that exist, and robots.txt points to it', async ({ request }) => {
  expect(await (await request.get('/robots.txt')).text()).toContain('/sitemap.xml');
  const xml = await (await request.get('/sitemap.xml')).text();
  const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url!).pathname);
  expect(paths).toContain('/pt/projects/snapfit/');
  for (const path of paths) expect((await request.get(path)).status(), path).toBe(200);
});
