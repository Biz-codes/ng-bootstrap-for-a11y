import { expect, test } from '@playwright/test';

test.describe('skip link', () => {
  test('is the first Tab stop and moves focus to the page h1', async ({ page }) => {
    await page.goto('/about');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to main content' });
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page.locator('main h1')).toBeFocused();
    await expect(page).toHaveURL('/about');
  });
});

test.describe('layout by width', () => {
  test('shows the side nav at lg and up, and the menu button below', async ({ page }, testInfo) => {
    await page.goto('/');
    const siteNav = page.getByRole('navigation', { name: 'Site' });
    const menu = page.getByRole('button', { name: 'Open navigation' });
    if (testInfo.project.name === 'desktop') {
      await expect(siteNav).toBeVisible();
      await expect(menu).toBeHidden();
    } else {
      await expect(siteNav).toBeHidden();
      await expect(menu).toBeVisible();
    }
  });

  test('never scrolls the page sideways, down to 320px on phones', async ({ page }, testInfo) => {
    if (testInfo.project.name === 'phone') {
      await page.setViewportSize({ width: 320, height: 640 });
    }
    for (const path of [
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
    ]) {
      for (const font of [undefined, 'Verdana']) {
        await page.goto(path);
        await expect(page.locator('main h1')).toBeVisible();
        if (font) {
          await page.addStyleTag({ content: `* { font-family: ${font} !important; }` });
        }
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, `${path} (${font ?? 'site font'})`).toBeLessThanOrEqual(0);
      }
    }
  });
});

test.describe('navigation panel', () => {
  test.beforeEach(() => {
    test.skip(test.info().project.name === 'desktop', 'The panel is only used below lg');
  });

  test('opens from the keyboard with focus on Close, and Escape returns focus', async ({
    page,
  }) => {
    await page.goto('/about');
    const menu = page.getByRole('button', { name: 'Open navigation' });
    await menu.focus();
    await page.keyboard.press('Enter');
    const panel = page.getByRole('dialog', { name: 'Navigation' });
    await expect(panel).toBeVisible();
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    await expect(panel.getByRole('button', { name: 'Close navigation' })).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
    await expect(menu).toBeFocused();
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
  });

  test('keeps focus inside the panel while it is open', async ({ page }) => {
    await page.goto('/about');
    await page.getByRole('button', { name: 'Open navigation' }).click();
    const panel = page.getByRole('dialog', { name: 'Navigation' });
    await expect(panel).toBeVisible();
    for (let step = 0; step < 12; step++) {
      await page.keyboard.press('Tab');
      expect(await panel.evaluate((node) => node.contains(document.activeElement))).toBe(true);
    }
  });

  test('closes when a page is chosen and moves focus to its h1', async ({ page }) => {
    await page.goto('/about');
    await page.getByRole('button', { name: 'Open navigation' }).click();
    const panel = page.getByRole('dialog', { name: 'Navigation' });
    await panel.getByRole('link', { name: 'Writing conventions' }).click();
    await expect(panel).toBeHidden();
    await expect(page).toHaveURL('/writing-conventions');
    await expect(page.locator('main h1')).toBeFocused();
    await expect(page.locator('main h1')).toHaveText('Writing conventions');
  });
});

test.describe('route changes', () => {
  test('move focus to the new h1 and scroll to the top', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'Uses the visible side nav');
    await page.goto('/dev/components');
    await page.mouse.wheel(0, 2000);
    await page
      .getByRole('navigation', { name: 'Site' })
      .getByRole('link', { name: 'About this project' })
      .click();
    await expect(page.locator('main h1')).toHaveText('About this project');
    await expect(page.locator('main h1')).toBeFocused();
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  });

  test('On this page links scroll to and focus the section heading', async ({ page }) => {
    await page.goto('/dev/components');
    const onThisPage = page.getByRole('navigation', { name: 'On this page' });
    const toggle = onThisPage.getByRole('button', { name: 'On this page' });
    if (await toggle.isVisible()) {
      await toggle.click();
    }
    await onThisPage.getByRole('link', { name: 'CalloutComponent' }).click();
    await expect(page).toHaveURL(/#callout$/);
    const heading = page.locator('#callout h2');
    await expect(heading).toBeFocused();
    await expect(heading).toBeInViewport();
  });

  test('page titles name the page and the site', async ({ page }) => {
    await page.goto('/writing-conventions');
    await expect(page).toHaveTitle('Writing conventions | ng-bootstrap for a11y');
  });
});
