import { expect, test, type Page } from '@playwright/test';
import { text } from '../src/text';
import worker from '../worker/index';

const pages = ['', 'projects', 'projects/snapfit', 'about'];

async function run(page: Page, command: string) {
  await page.locator('#command').fill(command);
  await page.locator('#command').press('Enter');
}
const terminal = (page: Page) =>
  page.locator('#terminal').evaluate((el) => [el.style.left, el.style.top, el.style.width, el.style.height].map((v) => Math.round(parseFloat(v))));

test('every page loads without errors or sideways scrolling', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  // Safari logs that it ignores interactive-widget, which is there for Chrome and Firefox on Android.
  page.on('console', (m) => m.type() === 'error' && !m.text().includes('interactive-widget') && errors.push(m.text()));
  for (const path of pages) {
    expect((await page.goto(`/${path}`))?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
  expect(errors).toEqual([]);
});

test('a direct link types the command and opens the project, and Escape closes it', async ({ page }, info) => {
  await page.goto('/#tokenbar');
  await expect(page.locator('#log')).toContainText('$ open tokenbar');
  const demo = page.getByRole('region', { name: 'TokenBar for Linux' });
  await expect(demo).toBeVisible();
  await expect(demo.getByRole('link', { name: 'About this project' })).toHaveAttribute('href', '/projects/tokenbar');
  await page.keyboard.press('Escape');
  await expect(demo).toBeHidden();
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

test('the name and intro stay in place while the log scrolls, and cls clears it', async ({ page }) => {
  await page.goto('/');
  const places = () => Promise.all(['h1', '.hello p:last-child'].map(async (s) => (await page.locator(s).boundingBox())!.y));
  const before = await places();
  for (let i = 0; i < 12; i++) await run(page, i % 2 ? 'whoami' : 'help');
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
  await expect(options).toHaveText(['close', 'clear', 'cls', 'claude']);
  for (const expected of ['close', 'clear', 'cls', 'claude', 'close']) {
    await prompt.press('Tab');
    await expect(prompt).toHaveValue(expected);
  }
  await prompt.fill('open');
  await page.getByRole('button', { name: 'open tennis' }).click();
  await expect(page.getByRole('region', { name: 'Herdr Tennis' })).toBeVisible();
  await expect(options).toHaveCount(0);
  await prompt.fill('');
  await prompt.press('Tab');
  await expect(prompt).not.toBeFocused();
});

test('Home says what Eduarda does', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hello')).toContainText('Software Developer, DevOps & Cloud');
});

test('the main project comes first everywhere', async ({ page }) => {
  const order = ['E-drum Practice Coach', 'Snapfit', 'TokenBar for Linux', 'Phone issue drafting', 'Herdr Tennis'];
  await page.goto('/');
  await run(page, 'ls');
  await expect(page.locator('#log pre')).toContainText('drums/  snapfit/  tokenbar/  drafts/  tennis/');
  await page.goto('/projects');
  await expect(page.locator('.project-rows h2')).toHaveText(order);
});

test('opening a project shows its real pictures, and every stop can be reached', async ({ page }) => {
  for (const slug of ['snapfit', 'drums', 'tokenbar', 'drafts', 'tennis']) {
    await page.goto(`/#${slug}`);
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
  await run(page, 'open tokenbar');
  await page.clock.runFor(2000);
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

test('the automatic serve does not interrupt typing a command', async ({ page }) => {
  await page.goto('/');
  await run(page, 'play tennis');
  await page.locator('#command').pressSequentially('open ');
  await expect(page.locator('#stage .button')).toHaveClass(/waiting/);
  await page.keyboard.type('drums');
  await expect(page.locator('#command')).toHaveValue('open drums');
});

test('the automatic serve waits for a window that opens slowly', async ({ page }) => {
  await page.goto('/');
  await page.addStyleTag({ content: '#demo:not(.seed) { transition-duration: 2s !important; }' });
  await run(page, 'play tennis');
  await expect(page.locator('#stage .button')).toHaveClass(/waiting/);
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
  await page.addInitScript(() => {
    const clock = { seconds: 0 };
    Object.assign(window, { clock });
    Object.defineProperty(BaseAudioContext.prototype, 'currentTime', { get: () => clock.seconds });
    Object.defineProperty(AudioContext.prototype, 'outputLatency', { get: () => 0 });
  });
  await page.goto('/#play-drums');
  await page.getByRole('button', { name: 'Start the beat' }).click();
  const firstBeat = 0.25;
  const beat = 60 / 90;
  const hitAt = async (seconds: number) => {
    await page.evaluate((now) => ((window as unknown as { clock: { seconds: number } }).clock.seconds = now), seconds);
    await page.locator('#demo').press('s');
    return page.locator('.big').textContent();
  };
  expect(await hitAt(firstBeat + 2 * beat + 0.01)).toBe('10 ms, on time');
  expect(await hitAt(firstBeat + 3 * beat + 0.2)).toBe('200 ms, late');
  expect(await hitAt(firstBeat + 5 * beat - 0.2)).toBe('200 ms, early');
});

test('TokenBar meters the commands typed during the visit', async ({ page }) => {
  await page.goto('/#play-tokenbar');
  const used = page.locator('.used');
  await expect(used).toContainText('tokens');
  const before = await used.textContent();
  await run(page, 'help');
  await expect(used).not.toHaveText(before!);
});

test('sorting notes counts right answers, says where wrong ones go, and can restart', async ({ page }) => {
  await page.goto('/#play-drafts');
  const { notes } = text.terminal.drafts;
  const score = page.locator('.score');
  const nameOf = (project: keyof typeof text.terminal.names) => text.terminal.names[project];
  const [first, ...others] = notes;
  await page.locator('.choices').getByRole('button', { name: nameOf(first.choices.find((project) => project !== first.answer)!) }).click();
  await expect(score).toHaveText('0 right');
  await expect(page.locator('.said')).toContainText(nameOf(first.answer));
  for (const { choices, answer } of others) await page.keyboard.press((choices as readonly string[]).indexOf(answer) ? 'ArrowRight' : 'ArrowLeft');
  await expect(score).toHaveText(`${others.length} right`);
  await page.getByRole('button', { name: 'Play again' }).click();
  await expect(score).toHaveText('0 right');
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

test('every project page has a way back to the list, in view when it opens', async ({ page }) => {
  await page.goto('/projects');
  const addresses = await page.locator('.project-rows h2 a').evaluateAll((links) => links.map((a) => a.getAttribute('href')!));
  expect(addresses).toHaveLength(5);
  for (const address of addresses) {
    await page.goto(address);
    const back = page.getByRole('link', { name: 'All projects', exact: true });
    await expect(back.first()).toBeInViewport({ ratio: 1 });
    await back.first().click();
    await expect(page).toHaveURL('/projects');
  }
});

test('every page starts at the same edge as the menu, and project pictures are as wide as their text', async ({ page, isMobile }) => {
  const box = (selector: string) =>
    page.locator(selector).first().evaluate((element) => {
      const { left, right } = element.getBoundingClientRect();
      return { left: Math.round(left + parseFloat(getComputedStyle(element).paddingLeft)), right: Math.round(right) };
    });
  const widths = isMobile ? [320, 390] : [800, 1280, 1920, 2560];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    const edges = [];
    for (const path of ['', 'projects', 'projects/snapfit', 'about']) {
      await page.goto(`/${path}`);
      edges.push((await box('.site nav a')).left, (await box('h1')).left);
    }
    expect(new Set(edges).size, `${width} px wide: ${edges}`).toBe(1);
    await page.goto('/projects/snapfit');
    expect(await box('.shot')).toEqual(await box('.prose p'));
  }
  if (isMobile) return;
  await page.goto('/#tennis');
  await expect(page.locator('#demo')).toBeVisible();
  await expect.poll(async () => (await box('.site nav a')).left - (await box('h1')).left).toBe(0);
});

test('the title stays at the same height from page to page', async ({ page, isMobile }) => {
  await page.setViewportSize(isMobile ? { width: 390, height: 844 } : { width: 1920, height: 920 });
  const heights = [];
  for (const path of ['', ...pages.slice(1)]) {
    await page.goto(`/${path}`);
    heights.push(Math.round((await page.locator('h1').boundingBox())!.y));
  }
  expect(new Set(heights).size, `${heights}`).toBe(1);
});

test('text uses only four sizes', async ({ page }) => {
  const sizes = new Set<string>();
  for (const path of ['/#tennis', '/projects', '/', '/projects/e-drum-practice-coach', '/about#experience']) {
    await page.goto(path);
    if (path === '/#tennis') await expect(page.locator('#demo')).toBeVisible();
    const found = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('body *')]
        .filter((e) => e.checkVisibility() && !e.matches('.art, .art *') && [...e.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent!.trim()))
        .map((e) => (e.matches('h1') ? 'title' : getComputedStyle(e).fontSize)),
    );
    found.forEach((size) => sizes.add(size));
  }
  expect([...sizes].sort()).toEqual(['14px', '16px', '20px', 'title']);
});

test('the cursor keeps its size and brightness while the font loads', async ({ page, isMobile }) => {
  let sendFont = () => {};
  const asked = new Promise<void>((resolve) => (sendFont = resolve));
  await page.route('**/*.woff2', async (route) => {
    await asked;
    await route.continue();
  });
  const cursorOn = (path: string) =>
    page.evaluate((home) => {
      const cursor = home ? getComputedStyle(document.querySelector('#cursor')!) : getComputedStyle(document.querySelector('.tabs a')!, '::before');
      return { width: parseFloat(cursor.width).toFixed(1), opacity: cursor.opacity };
    }, path === '/');
  for (const path of isMobile ? ['/'] : ['/', '/about']) {
    await page.goto(path, { waitUntil: 'commit' });
    await page.locator(path === '/' ? '#prompt' : '.tabs').waitFor();
    expect(await cursorOn(path), path).toEqual({ width: '9.6', opacity: '1' });
  }
  sendFont();
  await page.evaluate(() => document.fonts.ready);
  expect((await cursorOn(isMobile ? '/' : '/about')).width).toBe('9.6');
});

test('without JavaScript, projects are ordinary links', async ({ browser }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  await page.goto('http://localhost:4329/');
  await expect(page.locator('#command')).toBeHidden();
  await page.getByRole('link', { name: 'Projects' }).click();
  await page.getByRole('link', { name: 'Snapfit' }).first().click();
  await expect(page).toHaveURL('http://localhost:4329/projects/snapfit');
});

test('the E-drum Practice Coach links to the live app everywhere it appears', async ({ page }) => {
  const app = 'https://drums.eduardafranca.dev/';
  for (const url of ['/#drums', '/projects', '/projects/e-drum-practice-coach']) {
    await page.goto(url);
    await expect(page.getByRole('link', { name: 'Open the app' })).toHaveAttribute('href', app);
  }
  await page.goto('/#tennis');
  await expect(page.locator('#demo')).toBeVisible();
  await expect(page.locator('#demo-live')).toBeHidden();
});

test('the E-drum Practice Coach can be tried inside the site, and loads only when asked', async ({ page, isMobile }) => {
  const app = 'https://drums.eduardafranca.dev/';
  let loads = 0;
  await page.route(`${app}**`, (route) => {
    loads++;
    return route.fulfill({ contentType: 'text/html', body: '<h1>The app</h1>' });
  });
  await page.goto('/#drums');
  const tryHere = page.getByRole('button', { name: 'Try it here' });
  await expect(page.locator('.view')).toBeVisible();
  if (isMobile) return expect(tryHere).toBeHidden();
  expect(loads).toBe(0);
  await tryHere.click();
  await expect(page.frameLocator('#stage iframe').getByRole('heading', { name: 'The app' })).toBeVisible();
  await expect(page.locator('#stage iframe')).toHaveAttribute('allow', /midi/);
  await expect(page.locator('#demo-hint')).toContainText('Space (kick)');
  await expect(tryHere).toBeHidden();
  await expect(page.getByRole('link', { name: 'Open the app' })).toBeVisible();
  await page.getByRole('button', { name: 'Close' }).click();
  await expect(page.locator('iframe')).toHaveCount(0);
  await run(page, 'open drums');
  await expect(page.locator('.view')).toBeVisible();
  await expect(tryHere).toBeVisible();
  await run(page, 'open tennis');
  await expect(tryHere).toBeHidden();
});

test('About opens one tab at a time, and each has its own address', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.site').getByRole('link', { name: /LinkedIn|GitHub/ })).toHaveCount(0);
  await page.locator('.site').getByRole('link', { name: 'About' }).click();
  await expect(page).toHaveURL('/about');
  const tab = (name: string) => page.getByRole('navigation', { name: 'Sections' }).getByRole('link', { name });
  const shown = page.locator('.panes > section:visible');
  await expect(shown).toHaveCount(1);
  await expect(shown).toContainText('I’m a software developer');
  for (const [name, content] of [['experience', 'May 2022 to Dec 2022'], ['education', 'Funded by FACEPE'], ['skills', 'Terraform']] as const) {
    await tab(name).click();
    await expect(page).toHaveURL(`/about#${name}`);
    await expect(tab(name)).toHaveAttribute('aria-current', 'true');
    await expect(shown).toHaveCount(1);
    await expect(shown.locator('.output')).toBeVisible();
    await expect(shown).toContainText(content);
  }
  await page.goBack();
  await expect(shown).toContainText('Master’s in Civil Engineering');
  await page.goto('/projects');
  await page.goto('/about#experience');
  await expect(shown).toContainText('Enaimco');
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await expect(tab('experience')).toHaveAttribute('aria-current', 'true');
});

test('switching About tabs while one is typing leaves every command whole', async ({ page }) => {
  await page.goto('/about');
  for (const name of ['experience', 'education', 'skills', 'experience', 'about']) await page.locator('.tabs').getByRole('link', { name }).click();
  await expect(page.locator('.panes .output:visible')).toHaveCount(1);
  await expect(page.locator('.command')).toHaveText(['cat about.txt', 'cat experience.txt', 'cat education.txt', 'cat skills.txt']);
});

test('About links to LinkedIn and GitHub', async ({ page }) => {
  await page.goto('/about');
  const main = page.locator('main');
  await expect(main.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/eduardandrade');
  await expect(main.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/eduardafa');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('About shows everything on one page', async ({ page }) => {
    await page.goto('/about');
    await expect(page.locator('.panes .output:visible')).toHaveCount(4);
  });
});

test('the Herdr Tennis tour names and shows every tab', async ({ page }) => {
  await page.goto('/#tennis');
  await expect(page.locator('.steps button')).toHaveText(['Court', 'Terminals', 'Post-its', 'PRs', 'Diffs', 'Worktrees', 'Linear', 'Releases']);
  await page.getByRole('button', { name: /^Linear:/ }).click();
  await expect(page.getByRole('img', { name: 'The Linear tab' })).toBeVisible();
});

test('every page has a preview image for shared links', async ({ page, request }) => {
  const slugs = ['snapfit', 'e-drum-practice-coach', 'tokenbar', 'phone-issue-drafting', 'herdr-tennis'];
  for (const path of ['', 'projects', 'about', ...slugs.map((slug) => `projects/${slug}`)]) {
    await page.goto(`/${path}`);
    const image = new URL((await page.locator('meta[property="og:image"]').getAttribute('content'))!);
    expect(image.pathname).toBe(`/preview/${slugs.find((slug) => path.includes(slug)) ?? 'home'}.png`);
    const png = await (await request.get(image.pathname)).body();
    expect([png.toString('latin1', 1, 4), png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual(['PNG', 1200, 630]);
  }
});

test('contact and github answer with a link', async ({ page }) => {
  const linkedin = 'https://www.linkedin.com/in/eduardandrade';
  for (const command of ['contact', 'linkedin']) {
    await page.goto('/');
    await run(page, command);
    const answer = page.locator('#log a').last();
    await expect(answer).toHaveAttribute('href', linkedin);
    await expect(answer).toBeInViewport();
  }
  await run(page, 'github');
  await expect(page.locator('#log a').last()).toHaveAttribute('href', 'https://github.com/eduardafa');
});

test('cat reads the About sections in the terminal', async ({ page }) => {
  await page.goto('/');
  const answer = page.locator('#log > :last-child pre');
  const sections = [['about', 'I’m a software developer', '/about'], ['experience', 'May 2022 to Dec 2022', '/about#experience'], ['education', 'Master’s in Civil Engineering', '/about#education'], ['skills', 'Terraform', '/about#skills']] as const;
  for (const [name, content, address] of sections) {
    const command = `cat ${name}.txt`;
    await run(page, command);
    await expect(page.locator('#log > :last-child p')).toHaveText(`eduarda@portfolio:~$ ${command}`);
    await expect(page.locator('#log > :last-child p')).toBeInViewport();
    await expect(answer).toContainText(content);
    await expect(answer.getByRole('link')).toHaveAttribute('href', address);
    await expect(answer.getByRole('link')).toBeInViewport();
  }
  await run(page, 'cat');
  await expect(answer).toHaveText('Read what? Try: cat about.txt');
  await run(page, 'cat constructor');
  await expect(answer).toHaveText('cat: constructor: No such file or directory');
  await page.locator('#command').fill('cat ex');
  await page.locator('#command').press('Tab');
  await expect(page.locator('#command')).toHaveValue('cat experience.txt');
  await run(page, 'cat experience.txt');
  await answer.getByRole('link').click();
  await expect(page.locator('.panes > section:visible')).toContainText('Enaimco');
});

test('the up and down arrows bring back earlier commands', async ({ page }) => {
  await page.goto('/');
  const prompt = page.locator('#command');
  await prompt.press('ArrowUp');
  await expect(prompt).toHaveValue('');
  for (const command of ['ls', 'whoami', 'whoami']) await run(page, command);
  await prompt.fill('hel');
  for (const [key, expected] of [['ArrowUp', 'whoami'], ['ArrowUp', 'ls'], ['ArrowUp', 'ls'], ['ArrowDown', 'whoami'], ['ArrowDown', 'hel'], ['ArrowDown', 'hel']] as const) {
    await prompt.press(key);
    await expect(prompt).toHaveValue(expected);
  }
  await prompt.press('ArrowUp');
  await prompt.press('Enter');
  await expect(page.locator('#log > :last-child')).toContainText('A visitor with good taste.');
});

test('git log tells the career, and neofetch shows a glance', async ({ page }) => {
  await page.goto('/');
  const answer = page.locator('#log > :last-child pre');
  await run(page, 'git log');
  await expect(answer).toContainText('Feb 2023  feat: join Enaimco');
  await expect(page.locator('#log > :last-child p')).toBeInViewport();
  await run(page, 'git push');
  await expect(answer).toContainText('Try: git log');
  await run(page, 'neofetch');
  await expect(answer).toContainText('Role: Software Developer');
  await expect(answer.locator('.art')).toBeVisible();
});

test('sudo hire is easy to find, and resume stays out of help', async ({ page }) => {
  await page.goto('/');
  const answer = page.locator('#log > :last-child pre');
  const hint = page.locator('#ghost');
  await expect(hint).toHaveText(/^\s*type help$/);
  await run(page, 'help');
  await expect(hint).toContainText('try sudo hire eduarda');
  await expect(answer).toContainText('sudo hire eduarda');
  await expect(answer).not.toContainText('resume');
  await run(page, 'whoami');
  await expect(hint).toHaveText(/^\s*type help$/);
  await page.locator('#command').fill('su');
  await expect(page.locator('#options button')).toHaveText(['sudo hire eduarda']);
  await page.locator('#options button').click();
  await expect(answer.getByRole('link')).toHaveAttribute('href', 'https://www.linkedin.com/in/eduardandrade');
  await expect(hint).toHaveText(/^\s*type help$/);
  await run(page, 'sudo rm -rf /');
  await expect(answer).toContainText('sudoers');
  await run(page, 'resume');
  await expect(answer).toHaveText('resume: eduarda.pdf: No such file yet. Try: contact');
  await answer.getByRole('button', { name: 'contact' }).click();
  await expect(answer.getByRole('link')).toHaveAttribute('href', 'https://www.linkedin.com/in/eduardandrade');
  for (const start of ['res', 'cv']) {
    await page.locator('#command').fill(start);
    await expect(page.locator('#options button')).toHaveCount(0);
  }
});

test('everyday commands answer without being listed in help', async ({ page }) => {
  await page.goto('/');
  const answer = page.locator('#log > :last-child pre');
  for (const [command, reply] of [
    ['pwd', '/home/eduarda'],
    ['echo "Hello There"', 'Hello There'],
    ['date', String(new Date().getFullYear())],
    ['cd ..', 'no place like home'],
    ['cd nowhere', 'cd: nowhere: No such file'],
    ['rm -rf /', 'read-only'],
    ['vim', 'vim: command not found. Try help.'],
    ['history', '1  pwd'],
  ] as const) {
    await run(page, command);
    await expect(answer).toContainText(reply);
  }
  await expect(answer).toContainText('8  history');
  await run(page, 'help');
  await expect(answer).not.toContainText(/pwd|echo|history|vim/);
});

test('clicking anywhere in the terminal lets the visitor type, and text can still be selected', async ({ page }) => {
  await page.goto('/');
  const prompt = page.locator('#command');
  const { width, height } = page.viewportSize()!;
  await run(page, 'whoami');
  for (const [x, y] of [[width - 20, height - 20], [width / 2, height * 0.8]] as const) {
    await prompt.blur();
    await page.mouse.click(x, y);
    await expect(prompt).toBeFocused();
  }
  await page.locator('#log pre').dblclick({ position: { x: 25, y: 10 } });
  expect(await page.evaluate(() => getSelection()!.toString().trim())).toBe('visitor');
  await expect(prompt).not.toBeFocused();
});

test('cd moves between folders, and only open opens a project', async ({ page }) => {
  await page.goto('/');
  const answer = page.locator('#log > :last-child pre');
  const folder = page.locator('#prompt .sign');
  for (const [command, prompt, reply] of [
    ['cd drums', 'eduarda@portfolio:~/drums$', ''],
    ['pwd', 'eduarda@portfolio:~/drums$', '/home/eduarda/drums'],
    ['ls', 'eduarda@portfolio:~/drums$', 'README.md'],
    ['cat README.md', 'eduarda@portfolio:~/drums$', 'hears every drum hit'],
    ['cat about.txt', 'eduarda@portfolio:~/drums$', 'No such file'],
    ['cat ../about.txt', 'eduarda@portfolio:~/drums$', 'software developer'],
    ['cd tennis', 'eduarda@portfolio:~/drums$', 'No such file'],
    ['open snapfit', 'eduarda@portfolio:~/drums$', 'open: snapfit: No such file'],
    ['play tennis', 'eduarda@portfolio:~/drums$', 'play: tennis: No such file'],
    ['cd ../tennis/', 'eduarda@portfolio:~/tennis$', ''],
    ['cat ../snapfit/readme.md', 'eduarda@portfolio:~/tennis$', 'Snap windows'],
    ['cd ..', 'eduarda@portfolio:~$', ''],
    ['ls', 'eduarda@portfolio:~$', 'experience.txt'],
    ['ls snapfit', 'eduarda@portfolio:~$', 'README.md'],
    ['cat drums', 'eduarda@portfolio:~$', 'Is a directory'],
    ['cat readme.md', 'eduarda@portfolio:~$', 'No such file'],
    ['cat experience', 'eduarda@portfolio:~$', 'cat: experience: No such file'],
    ['experience', 'eduarda@portfolio:~$', 'command not found'],
    ['drums', 'eduarda@portfolio:~$', 'Is a directory'],
    ['ls -la skills.txt', 'eduarda@portfolio:~$', 'skills.txt'],
    ['cd /', 'eduarda@portfolio:~$', 'no place like home'],
    ['ls ..', 'eduarda@portfolio:~$', 'Permission denied'],
    ['cd experience.txt', 'eduarda@portfolio:~$', 'Not a directory'],
    ['cd ~/tokenbar', 'eduarda@portfolio:~/tokenbar$', ''],
    ['cd', 'eduarda@portfolio:~$', 'no place like home'],
    ['cd ~', 'eduarda@portfolio:~$', 'no place like home'],
    ['cd /home/eduarda/drums', 'eduarda@portfolio:~/drums$', ''],
  ] as const) {
    await run(page, command);
    await expect(folder, command).toHaveText(prompt);
    await expect(answer, command).toContainText(reply);
  }
  await expect(page.locator('#demo')).toBeHidden();
  await expect(page.locator('#ghost')).toContainText('type open');
  await page.locator('#command').fill('cat r');
  await page.locator('#command').press('Tab');
  await expect(page.locator('#command')).toHaveValue('cat README.md');
  await run(page, 'open');
  await expect(page.locator('#demo-title')).toHaveText('E-drum Practice Coach');
  await run(page, 'open ../snapfit');
  await expect(page.locator('#demo-title')).toHaveText('Snapfit');
});

test('claude opens a session where questions are asked', async ({ page }) => {
  await page.goto('/');
  const answer = page.locator('#log > :last-child pre');
  const options = page.locator('#options button');
  await run(page, 'claude');
  await expect(answer.locator('.mascot')).toBeVisible();
  await expect(page.locator('#prompt .sign')).toBeHidden();
  await expect(page.locator('#ghost')).toContainText('who should I hire?');
  await options.filter({ hasText: 'who should I hire?' }).click();
  await expect(page.locator('#log > :last-child p')).toHaveText('> who should I hire?');
  await answer.getByRole('button', { name: '3. No' }).click();
  await expect(answer).toContainText('Let me try again');
  await answer.getByRole('button', { name: '1. Yes' }).click();
  await expect(answer.getByRole('link')).toHaveAttribute('href', 'https://www.linkedin.com/in/eduardandrade');
  await run(page, 'exit');
  await expect(page.locator('#prompt .sign')).toBeVisible();
  await run(page, 'whoami');
  await expect(answer).toHaveText('A visitor with good taste.');
  await page.locator('#command').press('ArrowUp');
  await page.locator('#command').press('ArrowUp');
  await expect(page.locator('#command')).toHaveValue('claude');
});

test('codex opens its own session, apart from claude', async ({ page }) => {
  await page.goto('/');
  const answer = page.locator('#log > :last-child pre');
  const asked = page.locator('#log > :last-child p');
  await run(page, 'cd drums');
  await run(page, 'codex');
  await expect(answer).toContainText('OpenAI Codex (not the real one)');
  await expect(answer).toContainText('~/drums');
  await expect(page.locator('#agent-sign')).toHaveText('›');
  await expect(page.locator('#ghost')).toContainText('Ask Codex to do anything');
  await expect(page.locator('#options button')).toHaveText(['fix my bug', 'exit']);
  await page.locator('#options').getByRole('button', { name: 'fix my bug' }).click();
  await expect(asked).toHaveText('› fix my bug');
  await expect(answer).toContainText('Claude wrote it');
  await run(page, 'who should I hire?');
  await expect(answer).not.toContainText('sudo hire');
  await run(page, 'exit');
  await run(page, 'claude');
  await page.locator('#command').press('ArrowUp');
  await expect(page.locator('#command')).toHaveValue('');
  await run(page, 'exit');
  await run(page, 'codex');
  await run(page, 'hello');
  await page.goto('/about');
  await page.goto('/');
  await expect(asked).toHaveText('› hello');
  await expect(page.locator('#prompt .sign')).toBeVisible();
});

test('shell commands clicked inside claude leave it first', async ({ page }) => {
  await page.goto('/');
  const answer = page.locator('#log > :last-child pre');
  await run(page, 'cd drums');
  await run(page, 'claude');
  await run(page, 'who should I hire?');
  await answer.getByRole('button', { name: 'experience.txt' }).click();
  await expect(page.locator('#log > :last-child p')).toHaveText('eduarda@portfolio:~/drums$ cat ../experience.txt');
  await expect(answer).toContainText('Enaimco');
  await run(page, 'claude');
  await run(page, 'fix my bug');
  await expect(answer).toContainText('usage limit reached');
  await answer.getByRole('button', { name: 'open tokenbar' }).click();
  await expect(page.locator('#demo-title')).toHaveText('TokenBar for Linux');
  await run(page, 'claude');
  await page.getByRole('button', { name: 'Close' }).click();
  await expect(page.locator('#demo')).toBeHidden();
  await expect(page.locator('#agent-sign')).toBeVisible();
  await page.locator('#command').press('Control+c');
  await expect(page.locator('#agent-sign')).toBeHidden();
});

test('claude works step by step, and all at once with reduced motion', async ({ page }) => {
  for (const [reducedMotion, delay] of [['no-preference', 'hidden'], ['reduce', 'visible']] as const) {
    await page.emulateMedia({ reducedMotion });
    await page.goto('/');
    await run(page, 'claude');
    const last = await page.evaluate(() => {
      const command = document.querySelector<HTMLInputElement>('#command')!;
      command.value = 'who should I hire?';
      command.form!.requestSubmit();
      return getComputedStyle([...document.querySelectorAll('.step')].at(-1)!).visibility;
    });
    expect(last).toBe(delay);
    await expect(page.locator('.step').last()).toBeVisible();
    await expect(page.locator('#log').getByRole('button', { name: '2. Yes' }).last()).toBeInViewport();
  }
});

test('names in ls and help run when clicked, from any folder', async ({ page }) => {
  await page.goto('/');
  const answer = page.locator('#log > :last-child pre');
  const last = page.locator('#log > :last-child p');
  await run(page, 'ls');
  const firstList = page.locator('#log > :first-child');
  await firstList.getByRole('button', { name: 'drums/' }).click();
  await expect(last).toHaveText('eduarda@portfolio:~/drums$ ls');
  await answer.getByRole('button', { name: 'README.md' }).click();
  await expect(last).toHaveText('eduarda@portfolio:~/drums$ cat README.md');
  await expect(answer).toContainText('hears every drum hit');
  await expect(answer.locator('.art')).toBeVisible();
  await firstList.getByRole('button', { name: 'about.txt' }).click();
  await expect(last).toHaveText('eduarda@portfolio:~/drums$ cat ../about.txt');
  await expect(answer).toContainText('software developer');
  await firstList.getByRole('button', { name: 'tennis/' }).click();
  await expect(last).toHaveText('eduarda@portfolio:~/tennis$ ls');
  await run(page, 'help');
  await answer.getByRole('button', { name: 'open drums' }).click();
  await expect(page.locator('#demo-title')).toHaveText('E-drum Practice Coach');
});

test('every command shown in help works', async ({ page }) => {
  await page.goto('/');
  await run(page, 'help');
  const commands = await page.locator('#log pre button').allTextContents();
  expect(commands).toContain('claude');
  for (const command of commands.filter((name) => !['clear', 'claude', 'codex'].includes(name))) {
    await run(page, command);
    await expect(page.locator('#log > :last-child'), command).not.toContainText(/not found|No such file/);
    await run(page, 'cd');
  }
});

test('a typo gets a suggestion that can be clicked', async ({ page }) => {
  await page.goto('/');
  const answer = page.locator('#log > :last-child pre');
  await run(page, 'opne tennis');
  await expect(answer).toHaveText('opne: command not found. Did you mean open tennis?');
  await answer.getByRole('button').click();
  await expect(page.locator('#demo-title')).toHaveText('Herdr Tennis');
  for (const word of ['hi', 'resum', 'qwerty']) {
    await run(page, word);
    await expect(answer).toHaveText(`${word}: command not found. Try help.`);
  }
});

test('the terminal is still there after visiting another page', async ({ page }) => {
  await page.goto('/');
  for (const command of ['neofetch', 'cd drums', '<b>hi</b>']) await run(page, command);
  const before = await page.locator('#log').textContent();
  await page.goto('/about');
  await page.goto('/');
  await expect(page.locator('#log')).toHaveText(before!);
  await expect(page.locator('#log b', { hasText: 'hi' })).toHaveCount(0);
  await expect(page.locator('#prompt .sign')).toHaveText('eduarda@portfolio:~/drums$');
  await page.locator('#command').press('ArrowUp');
  await expect(page.locator('#command')).toHaveValue('<b>hi</b>');
  await page.goto('/projects');
  await page.goto('/#tennis');
  await expect(page.locator('#demo-title')).toHaveText('Herdr Tennis');
  await run(page, 'clear');
  await page.goto('/about');
  await page.goto('/');
  await expect(page.locator('#log')).toBeEmpty();
});

test('a damaged saved visit does not break the terminal', async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('terminal', '{"entries":[{}]}'));
  await page.goto('/');
  await run(page, 'whoami');
  await expect(page.locator('#log')).toContainText('good taste');
});

test('Ctrl+C cancels the line and Ctrl+L clears the screen', async ({ page }) => {
  await page.goto('/');
  const prompt = page.locator('#command');
  await prompt.fill('open dru');
  await prompt.press('Control+c');
  await expect(prompt).toHaveValue('');
  await expect(page.locator('#log > :last-child p')).toHaveText('eduarda@portfolio:~$ open dru^C');
  await prompt.fill('whoami');
  await prompt.selectText();
  await prompt.press('Control+c');
  await expect(prompt).toHaveValue('whoami');
  await prompt.press('Control+l');
  await expect(page.locator('#log')).toBeEmpty();
  await expect(prompt).toHaveValue('whoami');
});

test('the other addresses lead to the same page on eduardafranca.dev', async () => {
  const visit = async (url: string) => {
    const response = await worker.fetch(new Request(url), { ASSETS: { fetch: async () => new Response('the site') } });
    return response.headers.get('location') ?? response.text();
  };
  expect(await visit('https://portfolio.eduardafa.workers.dev/projects?a=1')).toBe('https://eduardafranca.dev/projects?a=1');
  expect(await visit('https://www.eduardafranca.dev/')).toBe('https://eduardafranca.dev/');
  expect(await visit('https://eduardafranca.dev/')).toBe('the site');
  expect(await visit('https://pr-1-portfolio.eduardafa.workers.dev/')).toBe('the site');
});

test('the sitemap lists pages that exist, and robots.txt points to it', async ({ request }) => {
  expect(await (await request.get('/robots.txt')).text()).toContain('/sitemap.xml');
  const xml = await (await request.get('/sitemap.xml')).text();
  const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url!).pathname);
  expect(paths).toContain('/projects/snapfit');
  for (const path of paths) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(await response.text()).toContain(`<link rel="canonical" href="https://eduardafranca.dev${path}">`);
  }
});
