import AxeBuilder from '@axe-core/playwright';
import { expect, Page, test } from '@playwright/test';

const pages = [
  '/',
  '/about',
  '/how-tutorials-work',
  '/writing-conventions',
  '/foundations/setup',
  '/foundations/automated-testing',
  '/foundations/manual-testing',
  '/refactors/accessible-tooltips',
  '/dev/components',
  '/no/such/page',
];

const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

const brokenExample = '[data-a11y-example="before"]';

function axe(page: Page) {
  return new AxeBuilder({ page }).withTags(tags).exclude(brokenExample).analyze();
}

function format(violations: Awaited<ReturnType<AxeBuilder['analyze']>>['violations']): string {
  return violations
    .map(
      (violation) =>
        `[${violation.impact}] ${violation.id}: ${violation.help}\n` +
        violation.nodes.map((node) => `    ${node.target.join(' ')}`).join('\n'),
    )
    .join('\n\n');
}

for (const path of pages) {
  test(`${path} has no axe violations`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('main h1')).toBeVisible();
    const { violations } = await axe(page);
    expect(violations, format(violations)).toEqual([]);
  });
}

test('the component demo has no axe violations with every panel open', async ({ page }) => {
  await page.goto('/dev/components');
  await expect(page.locator('main h1')).toBeVisible();

  for (const viewer of await page.locator('app-code-viewer').all()) {
    await viewer.getByRole('button', { name: 'View code' }).click();
    await expect(viewer.getByRole('button', { name: 'Hide code' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
  }
  const onThisPage = page.getByRole('button', { name: 'On this page' });
  if (await onThisPage.isVisible()) {
    await onThisPage.click();
  }
  await page.getByRole('button', { name: 'Watch out: [Common mistake]' }).click();
  await expect(page.locator('ngb-popover-window')).toBeVisible();

  const { violations } = await axe(page);
  expect(violations, format(violations)).toEqual([]);
});

test('tutorial 1 has no axe violations with code, Watch out, and a tooltip open', async ({
  page,
}) => {
  await page.goto('/refactors/accessible-tooltips');
  await expect(page.locator('main h1')).toBeVisible();

  for (const viewer of await page.locator('app-working-example app-code-viewer').all()) {
    await viewer.getByRole('button', { name: 'View code' }).click();
    await expect(viewer.getByRole('button', { name: 'Hide code' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
  }
  await page.getByRole('button', { name: 'Watch out: [The mistake, in 6 words or fewer]' }).click();
  await expect(page.locator('ngb-popover-window')).toBeVisible();

  const edit = page.locator('#final-implementation').getByRole('button', { name: 'Edit' });
  await edit.focus();
  await expect(page.getByRole('tooltip', { name: 'Edit' })).toBeVisible();

  const { violations } = await axe(page);
  expect(violations, format(violations)).toEqual([]);
});

test('the open navigation panel has no axe violations', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === 'desktop', 'The panel is only used below lg');
  await page.goto('/about');
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await expect(page.getByRole('dialog', { name: 'Navigation' })).toBeVisible();
  const { violations } = await axe(page);
  expect(violations, format(violations)).toEqual([]);
});
