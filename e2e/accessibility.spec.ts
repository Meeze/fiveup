import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('main page and feedback lightbox pass automated accessibility checks', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Results', exact: true }).click();
  await page.locator('.preview').scrollIntoViewIfNeeded();
  await page.evaluate(() => document.fonts.ready);
  const audit = async () => {
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect
      .soft(
        violations.map(({ id, nodes }) => ({
          id,
          issues: nodes.map((n) => [n.target, n.failureSummary]),
        })),
      )
      .toEqual([]);
  };
  await audit();
  await page.locator('.preview').click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await audit();
});
