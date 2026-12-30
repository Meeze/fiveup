import { expect, test } from '@playwright/test';
import { baseConfig, demoMode } from '../src/app/site.config';

test.beforeEach(async ({ page }) => {
  page.on('pageerror', (error) => {
    throw error;
  });
  page.on('console', (message) => {
    if (message.type() === 'error') throw new Error(message.text());
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('FAQ responds to nested clicks, Space and Enter', async ({ page }) => {
  const button = page.locator('app-accordion button').first();
  const answer = page.locator('.accordion-text').first();
  await button.locator('span').last().click();
  await expect(answer).toBeVisible();
  await button.locator('.arrow').click();
  await expect(answer).toBeHidden();
  await button.press('Space');
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await button.press('Enter');
  await expect(button).toHaveAttribute('aria-expanded', 'false');
});

test('feedback restores navigation and focus after repeated closes', async ({ page }) => {
  const nav = page.locator('app-nav');
  const preview = page.locator('.preview');
  const dialog = page.getByRole('dialog');
  for (const key of ['Escape', 'close']) {
    await preview.click();
    await expect(dialog).toBeVisible();
    await expect(nav).toHaveCSS('opacity', '0');
    const previous = await dialog.locator('img').getAttribute('src');
    await page.keyboard.press('ArrowRight');
    await expect(dialog.locator('img')).not.toHaveAttribute('src', previous!);
    if (key === 'Escape') await page.keyboard.press(key);
    else await dialog.getByRole('button', { name: 'Close dialog' }).click();
    await expect(dialog).toHaveCount(0);
    await expect(preview).toBeFocused();
    await expect(nav).toHaveCSS('opacity', '1');
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(nav).toBeInViewport();
  }
});

test('contact can be opened repeatedly and dismissed by backdrop or keyboard', async ({ page }) => {
  const contact = page.locator('button.contact');
  for (let i = 0; i < 3; i++) {
    await contact.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeInViewport({ ratio: 0.99 });
    await expect(dialog.locator('a[href^="mailto:"]')).toHaveCount(1);
    if (i === 1) await page.keyboard.press('Escape');
    else await page.mouse.click(4, 4);
    await expect(dialog).toHaveCount(0);
    await expect(contact).toBeFocused();
  }
  await page.locator('app-accordion button').last().click();
});

test('fragment navigation works after content grows', async ({ page }) => {
  await page.evaluate(() => document.fonts.ready);
  await page.getByRole('link', { name: 'FAQ', exact: true }).click();
  await expect(page).toHaveURL(/#faq$/);
  await expect(page.locator('#faq h2')).toBeInViewport();
  await page.locator('app-accordion button').first().click();
  await expect(page.locator('.accordion-text').first()).toBeVisible();
  await page.keyboard.press('Control+Home');
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(page.locator('app-nav')).toBeInViewport();
  await page.getByRole('link', { name: 'Coaching', exact: true }).click();
  await expect(page).toHaveURL(/#info$/);
  await expect(page.locator('#info')).toBeInViewport();
});

test('layout stays within the viewport and local images load', async ({ page }) => {
  for (const width of [320, 390, 640, 641, 661, 662, 768, 864, 1024, 1040, 1041, 1440, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
    const clipped = await page.locator('app-text-media article a').evaluateAll((links) =>
      links
        .filter((link) => {
          const outer = link.closest('article')!.getBoundingClientRect();
          const inner = link.getBoundingClientRect();
          return (
            inner.top < outer.top ||
            inner.bottom > outer.bottom ||
            inner.left < outer.left ||
            inner.right > outer.right
          );
        })
        .map((link) => link.textContent),
    );
    expect(clipped, 'Offer links clipped at ' + width + 'px').toEqual([]);
    const stage = await page.locator('.stage').boundingBox();
    const ctas = await page.locator('.stage-cta').boundingBox();
    expect(ctas!.y + ctas!.height).toBeLessThanOrEqual(stage!.y + stage!.height);
  }
  await page.evaluate(() =>
    Promise.all(
      Array.from(document.images, (img) => {
        img.loading = 'eager';
        return img.decode();
      }),
    ),
  );
});

test('slideshow starts paused for reduced motion and can be resumed', async ({ page }) => {
  const play = page.getByRole('button', { name: 'Play slideshow' });
  await expect(play).toBeVisible();
  const img = page.locator('.preview img');
  const first = await img.getAttribute('src');
  await play.click();
  await expect(img).not.toHaveAttribute('src', first!, { timeout: 10000 });
  await page.getByRole('button', { name: 'Pause slideshow' }).click();
  await expect(play).toBeVisible();
});

test('active navigation tracks each fragment in both directions', async ({ page }) => {
  const nav = page.getByRole('navigation', { name: 'Main' });
  for (const name of ['Coaching', 'Results', 'FAQ', 'Results', 'Coaching', 'Home']) {
    const link = nav.getByRole('link', { name, exact: true });
    await link.click();
    await expect(nav.locator('a[aria-current="location"]')).toHaveText(name);
    const target = page.locator((await link.getAttribute('href'))!);
    await expect(target).toBeInViewport();
  }
});

test('swiping horizontally changes slides, scrolling vertically keeps the same result', async ({
  page,
}) => {
  test.skip(!test.info().project.use.hasTouch, 'Touch gestures only');
  const preview = page.locator('.preview');
  await preview.scrollIntoViewIfNeeded();
  await expect(page.locator('.play')).toHaveAttribute('title', 'Play slideshow');
  const image = preview.locator('img');
  const original = await image.getAttribute('src');
  const swipe = async (x: number, y: number) => {
    await preview.evaluate(
      (button, [x, y]) => {
        const touch = (clientX: number, clientY: number) =>
          new Touch({ identifier: 1, target: button, clientX, clientY });
        button.dispatchEvent(
          new TouchEvent('touchstart', { bubbles: true, touches: [touch(220, 200)] }),
        );
        button.dispatchEvent(
          new TouchEvent('touchend', { bubbles: true, changedTouches: [touch(x, y)] }),
        );
      },
      [x, y],
    );
  };
  await swipe(150, 10);
  await expect(image).toHaveAttribute('src', original!);
  await swipe(50, 200);
  await expect(image).not.toHaveAttribute('src', original!);
});

test('sample coaching and social content is usable without leaving the page', async ({ page }) => {
  test.skip(!demoMode, 'Only the demo includes the sample replay and legal notice');
  await expect(page.locator('app-replay-review li')).toHaveCount(3);
  const dialog = page.getByRole('dialog');
  await expect(page.getByRole('button', { name: 'Impressum' })).toHaveCount(2);
  for (const trigger of await page.getByRole('button', { name: 'Impressum' }).all()) {
    await trigger.click();
    await expect(dialog).toContainText('Musterangaben');
    await page.keyboard.press('Escape');
    await expect(trigger).toBeFocused();
  }
  if (!baseConfig.social.instagram) {
    const instagram = page.getByRole('button', { name: 'Instagram preview' });
    await instagram.click();
    await expect(dialog.getByRole('article')).toHaveCount(3);
    await expect(dialog.getByRole('link')).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(instagram).toBeFocused();
  }
});

test('opening and closing multiple FAQ answers keeps the portrait anchored', async ({ page }) => {
  const faq = page.locator('#faq');
  const portrait = faq.locator('.portrait');
  await page.getByRole('link', { name: 'FAQ', exact: true }).click();
  await page.evaluate(() => document.fonts.ready);
  await portrait.locator('img').evaluate((image: HTMLImageElement) => image.decode());

  // Compare section-relative coordinates so normal viewport scrolling is allowed.
  const layout = () =>
    portrait.evaluate((frame) => {
      const section = frame.closest('section')!.getBoundingClientRect();
      return [frame, frame.querySelector('img')!].map((element) => {
        const { top, left, width, height } = element.getBoundingClientRect();
        return { top: top - section.top, left: left - section.left, width, height };
      });
    });
  const initial = await layout();
  const buttons = faq.locator('app-accordion button');
  for (const [index, expanded] of [
    [0, true],
    [1, true],
    [0, false],
    [1, false],
  ] as const) {
    const button = buttons.nth(index);
    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', String(expanded));
    expect(await layout()).toEqual(initial);
  }
});
