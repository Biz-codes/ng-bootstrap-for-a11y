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
  '/no/such/page',
];

test.skip(!process.env['PLACEHOLDERS'], 'Runs only through npm run placeholders');

const TEXT_TAGS = ['P', 'LI', 'SPAN', 'H1', 'H2', 'H3', 'TD', 'TH', 'FIGCAPTION', 'BUTTON', 'DIV'];

async function collect(page: Page, selector: string): Promise<string[]> {
  return page.evaluate(
    ({ selector, textTags }) => {
      const pattern = /\[(?![.'"\]])[^\]\n]*[A-Za-z][^\]\n]*\]/g;
      const counts = new Map<string, number>();
      const seen = new Set<string>();
      const add = (value: string | null | undefined, prefix = '') => {
        const text = value?.replace(/\s+/g, ' ').trim();
        const brackets = text?.match(pattern);
        if (!text || !brackets) {
          return;
        }
        const isAttribute = prefix !== '' && prefix !== 'code: ';
        if (isAttribute && brackets.every((bracket) => seen.has(bracket))) {
          return;
        }
        brackets.forEach((bracket) => seen.add(bracket));
        const key = prefix + text;
        counts.set(key, (counts.get(key) ?? 0) + 1);
      };
      const nodes = [...document.querySelectorAll(selector)]
        .flatMap((root) => [root, ...root.querySelectorAll('*')])
        .filter((node) => !node.closest('app-on-this-page'));
      for (const node of nodes) {
        if (node.tagName === 'CODE') {
          const lines = node.querySelectorAll(':scope > span.d-block');
          const texts = lines.length
            ? [...lines].map((line) => line.textContent)
            : (node.textContent?.split('\n') ?? []);
          texts.forEach((line) => add(line, 'code: '));
        } else if (textTags.includes(node.tagName) && !node.closest('code')) {
          add(
            [...node.childNodes]
              .filter((child) => child.nodeType === Node.TEXT_NODE)
              .map((child) => child.textContent)
              .join(' '),
          );
        }
      }
      for (const node of nodes) {
        for (const attribute of ['aria-label', 'alt', 'title']) {
          add(node.getAttribute(attribute), `${attribute}: `);
        }
      }
      return [...counts].map(([text, count]) => (count > 1 ? `${text} (×${count})` : text));
    },
    { selector, textTags: TEXT_TAGS },
  );
}

test('list every placeholder by page', async ({ page }) => {
  const report: string[] = [];
  let footer: string[] = [];

  for (const path of pages) {
    await page.goto(path);
    await expect(page.locator('main h1')).toBeVisible();
    const title = await page.locator('main h1').innerText();
    const items = await collect(page, 'main');
    for (const watchOut of await page.locator('app-watch-out button').all()) {
      await watchOut.click();
      await expect(page.locator('ngb-popover-window')).toBeVisible();
      for (const item of await collect(page, 'ngb-popover-window')) {
        items.push(`Watch out note: ${item}`);
      }
      await page.keyboard.press('Escape');
    }
    footer = await collect(page, 'footer');
    report.push(`## ${title} (${path})`, '', ...items.map((item) => `- ${item}`), '');
  }

  report.push('## Every page: footer', '', ...footer.map((item) => `- ${item}`), '');
  console.log(`\n${report.join('\n')}`);
});
