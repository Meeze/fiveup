import { expect, test, type Page } from '@playwright/test';

test('prerendered HTML includes the main content and the responsive preload', async ({
  request,
}) => {
  const response = await request.get('/');
  expect(response.ok()).toBe(true);
  const html = await response.text();
  expect(html).toMatch(/<h1[^>]*>[^<]*Dota 2[^<]*<span[^>]*>Coaching<\/span>/i);
  expect(html).toContain('Frequently asked questions');
  expect(html).toContain('assets/feedback/feedback1.webp');
  expect(html).toContain('imagesrcset="assets/stage-small.webp 960w, assets/stage.webp 1920w"');
});

async function beforeStartup(page: Page, interact: () => Promise<void>) {
  let resume!: () => void;
  const gate = new Promise<void>((resolve) => {
    resume = resolve;
  });
  await page.route(/\/main(?:-[\w-]+)?\.js(?:\?.*)?$/, async (route) => {
    await gate;
    await route.continue();
  });
  const loading = page.goto('/', { waitUntil: 'load' });
  try {
    await interact();
  } finally {
    resume();
    await loading;
  }
}

test('one FAQ click made before the app loads is replayed once', async ({ page }) => {
  const first = page.locator('app-accordion button').first();
  await beforeStartup(page, async () => {
    await expect(page.locator('.stage h1')).toBeVisible();
    await first.click();
    await expect(first).toHaveAttribute('aria-expanded', 'false');
  });
  await expect(first).toHaveAttribute('aria-expanded', 'true');
  await first.click();
  await expect(first).toHaveAttribute('aria-expanded', 'false');
});

test('the hero loads only one image at the configured viewport', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (request) => {
    if (/\/stage(?:-small)?\.webp$/.test(request.url()))
      requests.push(new URL(request.url()).pathname);
  });
  await page.goto('/');
  const image = page.locator('.stage img');
  await image.evaluate((img: HTMLImageElement) => img.decode());
  const small = (page.viewportSize()?.width ?? 0) <= 960;
  expect(requests).toEqual([small ? '/assets/stage-small.webp' : '/assets/stage.webp']);
});

test('slideshow suspends offscreen and follows changes to reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const play = page.locator('app-gallery .play');
  await play.scrollIntoViewIfNeeded();
  await expect(play).toHaveText('Pause slideshow');
  const caption = page.locator('app-gallery [aria-live]');
  await expect(caption).toHaveAttribute('aria-live', 'off');
  await page.mouse.move(0, 0);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(caption).toHaveAttribute('aria-live', 'polite');
  await play.scrollIntoViewIfNeeded();
  await expect(caption).toHaveAttribute('aria-live', 'off');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(play).toHaveText('Play slideshow');
});

test('first feedback click opens the lightbox even before startup finishes', async ({ page }) => {
  const dialog = page.getByRole('dialog');
  await beforeStartup(page, async () => {
    await page.locator('.preview').click();
    await expect(dialog).toHaveCount(0);
  });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
});
