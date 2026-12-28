import { expect, test, type Page } from '@playwright/test';

const pages = ['', 'projects/', 'projects/snapfit/', 'about/'];

/** A window's place as fractions of the desktop. */
const rect = (page: Page, id: string) =>
  page.locator(`#${id}`).evaluate((el) => ['x', 'y', 'w', 'h'].map((k) => Number(el.style.getPropertyValue(`--${k}`))));

test('every page loads without errors or sideways scrolling, in both languages', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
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
  await page.getByRole('link', { name: 'Português' }).click();
  await expect(page).toHaveURL('/pt/projects/snapfit/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL('/projects/snapfit/');
});

test('theme and court choices are remembered', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Switch between light and dark' }).click();
  await page.getByRole('radio', { name: 'Clay' }).check();
  await page.goto('/about/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('html')).toHaveAttribute('data-court', 'clay');
});

test('a rally starts, ends when the ball is missed, and can restart', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await page.locator('#tennis-canvas').focus();
  await page.keyboard.down('ArrowUp');
  await expect(page.getByRole('button', { name: 'Play again' })).toBeVisible({ timeout: 25_000 });
});

test('drum pads play from a click and from the letter keys', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Snare' }).click();
  await expect(page.locator('.pad.snare')).toHaveClass(/hit/);
  await page.keyboard.press('x');
  await expect(page.locator('.pad.kick')).toHaveClass(/hit/);
});

test('content is readable without JavaScript', async ({ browser }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  await page.goto('http://localhost:4329/');
  await expect(page.getByRole('link', { name: 'Snapfit' })).toBeVisible();
  await expect(page.getByRole('button')).toHaveCount(0);
});

test.describe('desktop windows', () => {
  test.beforeEach(async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'Windows only move on wide screens');
    await page.goto('/');
  });

  test('dragging to an edge snaps, dragging away shrinks, tidy resets', async ({ page }) => {
    const start = await rect(page, 'projects');
    const grab = async () => {
      const box = (await page.locator('#projects .titlebar').boundingBox())!;
      await page.mouse.move(box.x + 60, box.y + 18);
      await page.mouse.down();
    };
    await grab();
    await page.mouse.move(4, 480, { steps: 8 });
    await expect(page.locator('#snap-preview')).toBeVisible();
    await page.mouse.up();
    expect(await rect(page, 'projects')).toEqual([0, 0, 0.5, 1]);
    await expect(page.locator('#snap-preview')).toBeHidden();

    await page.waitForTimeout(250);
    await grab();
    await page.mouse.move(600, 400, { steps: 8 });
    await page.mouse.up();
    expect((await rect(page, 'projects')).slice(2)).toEqual(start.slice(2));

    await page.getByRole('button', { name: 'Tidy windows' }).click();
    expect(await rect(page, 'projects')).toEqual(start);
  });

  test('snapping works from the keyboard', async ({ page }) => {
    const start = await rect(page, 'drums');
    await page.getByRole('button', { name: 'Move window: Drums' }).focus();
    await page.keyboard.press('ArrowLeft');
    expect(await rect(page, 'drums')).toEqual([0, 0, 0.5, 1]);
    await page.keyboard.press('ArrowLeft');
    expect((await rect(page, 'drums'))[2]).toBeCloseTo(2 / 3);
    await page.keyboard.press('k');
    expect(await rect(page, 'drums')).toEqual([0.5, 0.5, 0.5, 0.5]);
    await page.keyboard.press('Enter');
    expect(await rect(page, 'drums')).toEqual([0, 0, 1, 1]);
    await page.keyboard.press('Enter');
    expect(await rect(page, 'drums')).toEqual([0.5, 0.5, 0.5, 0.5]);
    await page.keyboard.press('Backspace');
    expect(await rect(page, 'drums')).toEqual(start);
  });
});
