import { expect, test } from '@playwright/test';

test('the side nav column reaches the bottom of the window on a short page', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'The side nav column shows at lg and up');
  await page.goto('/');
  await expect(page.locator('main h1')).toBeVisible();
  const column = page.locator('div:has(> app-side-nav)');
  const box = (await column.boundingBox())!;
  const viewport = page.viewportSize()!;
  expect(Math.round(box.y + box.height)).toBeGreaterThanOrEqual(viewport.height);
});

test('the footer sits at the bottom of the window on a short page', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('main h1')).toBeVisible();
  const footer = (await page.locator('footer').boundingBox())!;
  const viewport = page.viewportSize()!;
  expect(Math.round(footer.y + footer.height)).toBeGreaterThanOrEqual(viewport.height - 1);
});
