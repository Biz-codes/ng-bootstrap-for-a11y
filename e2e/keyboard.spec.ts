import { expect, test } from '@playwright/test';

const pages = [
  '/',
  '/about',
  '/how-tutorials-work',
  '/writing-conventions',
  '/foundations/setup',
  '/foundations/automated-testing',
  '/foundations/manual-testing',
  '/refactors/accessible-tooltips',
  '/no/such/page',
];

test.use({ reducedMotion: 'reduce' });

interface TabStop {
  label: string;
  outlineStyle: string;
  outlineWidth: number;
  width: number;
  height: number;
  inViewport: boolean;
  ariaHidden: boolean;
}

for (const path of pages) {
  test(`${path}: every Tab stop is on screen and shows the focus indicator`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('main h1')).toBeVisible();

    const stops: TabStop[] = [];
    for (let i = 0; i < 300; i++) {
      await page.keyboard.press('Tab');
      const stop = await page.evaluate((): TabStop | null => {
        const element = document.activeElement as HTMLElement | null;
        if (!element || element === document.body || element.dataset['tabVisited']) {
          return null;
        }
        element.dataset['tabVisited'] = 'true';
        const style = getComputedStyle(element);
        const rect = element.getBoundingClientRect();
        return {
          label:
            element.getAttribute('aria-label') ??
            element.textContent?.replace(/\s+/g, ' ').trim().slice(0, 40) ??
            element.tagName,
          outlineStyle: style.outlineStyle,
          outlineWidth: parseFloat(style.outlineWidth),
          width: rect.width,
          height: rect.height,
          inViewport:
            rect.bottom > 0 &&
            rect.top < window.innerHeight &&
            rect.right > 0 &&
            rect.left < window.innerWidth,
          ariaHidden: element.closest('[aria-hidden="true"]') !== null,
        };
      });
      if (!stop) {
        break;
      }
      stops.push(stop);
    }

    expect(stops.length, 'reaches more than the skip link').toBeGreaterThan(1);
    expect(stops[0].label).toBe('Skip to main content');
    for (const stop of stops) {
      expect(stop.outlineStyle, `${stop.label}: outline`).toBe('solid');
      expect(stop.outlineWidth, `${stop.label}: outline width`).toBeGreaterThanOrEqual(3);
      expect(stop.width * stop.height, `${stop.label}: size`).toBeGreaterThan(0);
      expect(stop.inViewport, `${stop.label}: scrolled into view`).toBe(true);
      expect(stop.ariaHidden, `${stop.label}: not inside aria-hidden`).toBe(false);
    }
  });
}
