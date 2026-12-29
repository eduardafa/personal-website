import { expect, test } from '@playwright/test';
import { showAbout } from '../src/i18n/ui';

const phones = { small: [320, 568], narrow: [360, 740], normal: [390, 844], sideways: [844, 390], 'small sideways': [568, 320] } as const;
const pages = ['', 'projects/', 'projects/e-drum-practice-coach/', ...(showAbout ? ['about/'] : [])];
/** What a finger needs in each tour and game. */
const controls = {
  snapfit: '.view, .steps', drums: '.view, .steps', tokenbar: '.view, .steps', tennis: '.view, .steps',
  'play-snapfit': '[data-side=bottom]', 'play-drums': '#stage .go', 'play-tokenbar': '.used', 'play-tennis': '.court',
};

test.skip(({ isMobile }) => !isMobile, 'Touch screens only');

for (const [name, [width, height]] of Object.entries(phones)) {
  test.describe(`${name} phone`, () => {
    test.use({ viewport: { width, height } });

    test('pages fit the width, and links and buttons are big enough to tap', async ({ page }) => {
      for (const prefix of ['/', '/pt/']) {
        for (const path of pages) {
          await page.goto(prefix + path);
          const found = await page.evaluate(() => ({
            sideways: document.documentElement.scrollWidth - document.documentElement.clientWidth,
            // Rows on the projects page are tapped as a whole, and links inside text are exempt.
            small: [...document.querySelectorAll<HTMLElement>('a, button')]
              .filter((el) => el.checkVisibility() && !el.closest('.prose, .project-rows h2, .skip') && el.getBoundingClientRect().height < 44)
              .map((el) => el.textContent),
          }));
          expect(found, prefix + path).toEqual({ sideways: 0, small: [] });
        }
      }
    });

    for (const [demo, control] of Object.entries(controls)) {
      test(`${demo} fits on screen`, async ({ page }) => {
        for (const home of ['/', '/pt/']) {
          await page.goto(`${home}#${demo}`);
          await expect(page.locator('#demo')).toBeVisible();
          await page.waitForTimeout(700); // The pane's opening animation.
          for (const part of await page.locator(control).all()) await expect(part).toBeInViewport({ ratio: 1 });
          await expect(page.locator('#demo-close')).toBeInViewport({ ratio: 1 });
          await expect(page.locator('#command')).toBeInViewport();
        }
      });
    }
  });
}

test('a finger on the court moves the racket and serves', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#play-tennis');
  await expect(page.locator('#demo-hint')).toContainText('Slide your finger');
  await page.locator('.court').tap();
  await expect(page.locator('.say')).not.toBeEmpty();
});

test('turning the phone rearranges an open project', async ({ page }) => {
  await page.goto('/#drums');
  await expect(page.locator('#demo')).toBeVisible();
  const width = () => page.locator('#terminal').evaluate((el) => el.style.width);
  expect(await width()).toBe('100%');
  await page.setViewportSize({ width: 844, height: 390 });
  await expect.poll(width).toBe('50%');
  await page.setViewportSize({ width: 390, height: 844 });
  await expect.poll(width).toBe('100%');
});
