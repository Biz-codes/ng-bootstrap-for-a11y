import { expect, Locator, Page, test } from '@playwright/test';

test.use({ reducedMotion: 'reduce' });

const triggers: { name: string; locate: (page: Page) => Locator }[] = [
  {
    name: 'header "View source code"',
    locate: (page) => page.getByRole('link', { name: 'View source code' }),
  },
  {
    name: 'code viewer "Copy code"',
    locate: (page) => page.locator('#refactor').getByRole('button', { name: 'Copy code' }).first(),
  },
  {
    name: 'tutorial "after" toolbar "Edit"',
    locate: (page) => page.locator('#final-implementation').getByRole('button', { name: 'Edit' }),
  },
];

test.skip(
  ({ viewport }) => (viewport?.width ?? 0) < 1280,
  'Pointer test runs once, at desktop width',
);

for (const { name, locate } of triggers) {
  test(`${name}: the tooltip stays open while the pointer moves onto it (WCAG 1.4.13)`, async ({
    page,
  }) => {
    await page.goto('/refactors/accessible-tooltips');
    const trigger = locate(page);
    await trigger.scrollIntoViewIfNeeded();
    await trigger.hover();

    const tooltip = page.locator('ngb-tooltip-window');
    await expect(tooltip).toBeVisible();

    const box = (await tooltip.locator('.tooltip-inner').boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 10 });
    await page.waitForTimeout(500);
    await expect(tooltip).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(tooltip).toBeHidden();
  });
}
