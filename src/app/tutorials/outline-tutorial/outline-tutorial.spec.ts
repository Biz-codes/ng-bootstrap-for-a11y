import { expectNoAxeViolations } from '../../../testing/axe';
import { renderPage, RenderedPage, textOf } from '../../../testing/page';
import { SITE_NAME } from '../../site-title-strategy';
import { OutlineTutorialComponent } from './outline-tutorial';

interface Case {
  path: string;
  title: string;
  intro: string;
  body: string;
  sections: [string, string][];
  previous: [string, string];
  next: [string, string];
}

const cases: Case[] = [
  {
    path: '/foundations/setup',
    title: 'Set up Bootstrap and ng-bootstrap',
    intro: '[Intro: what the reader sets up, and what they need before starting]',
    body: '[Steps, commands, and what the reader should see]',
    sections: [
      ['installation', '[Heading: installation]'],
      ['imports', '[Heading: imports]'],
      ['setup', '[Heading: project setup]'],
    ],
    previous: ['Previous: Writing conventions', '/writing-conventions'],
    next: ['Next: Automated testing', '/foundations/automated-testing'],
  },
  {
    path: '/foundations/manual-testing',
    title: 'Manual a11y testing',
    intro: '[Intro: why manual testing is still needed after automated tests pass]',
    body: '[What to check, the tools and steps, and what a pass looks like]',
    sections: [
      ['keyboard-navigation', '[Heading: keyboard navigation]'],
      ['screen-readers', '[Heading: screen readers: NVDA and JAWS]'],
      ['developer-tools', '[Heading: browser developer tools and axe DevTools]'],
      ['other-checks', '[Heading: other checks]'],
    ],
    previous: ['Previous: Automated testing', '/foundations/automated-testing'],
    next: ['Next: Accessible tooltips for icon-only buttons', '/refactors/accessible-tooltips'],
  },
];

describe('OutlineTutorialComponent', () => {
  for (const item of cases) {
    describe(item.path, () => {
      let page: RenderedPage;

      beforeEach(async () => {
        page = await renderPage(item.path);
      });

      it('uses the outline tutorial page', () => {
        expect(page.component).toBeInstanceOf(OutlineTutorialComponent);
      });

      it(`renders "${item.title}" as the only h1, with the Coming soon badge`, () => {
        const headings = page.element.querySelectorAll('h1');
        expect(headings).toHaveLength(1);
        expect(textOf(headings[0])).toBe(item.title);
        expect(textOf(headings[0].parentElement!.querySelector('app-status-badge'))).toBe(
          'Coming soon',
        );
      });

      it('sets the document title', () => {
        expect(page.title).toBe(`${item.title} | ${SITE_NAME}`);
      });

      it('holds the time, versions, and intro placeholders', () => {
        const text = textOf(page.element);
        expect(text).toContain(
          '[X] min · Tested with Angular [version] and ng-bootstrap [version]',
        );
        expect(text).toContain(item.intro);
      });

      it('has numbered placeholder sections, each with a body placeholder', () => {
        const sections = [...page.element.querySelectorAll('section')];
        expect(
          sections.map((section) => [section.id, textOf(section.querySelector('h2'))]),
        ).toEqual(item.sections);
        sections.forEach((section, index) => {
          expect(textOf(section.querySelector('h2')?.previousElementSibling)).toBe(`${index + 1}`);
          expect(textOf(section.querySelector('p'))).toBe(item.body);
        });
      });

      it('lists every section in On this page', () => {
        const links = [...page.element.querySelectorAll('app-on-this-page a')];
        expect(links.map((link) => link.getAttribute('href'))).toEqual(
          item.sections.map(([id]) => `${item.path}#${id}`),
        );
      });

      it('links to the previous and next pages in the nav', () => {
        const links = [
          ...page.element.querySelectorAll('nav[aria-label="Tutorial pagination"] a'),
        ].map((link) => [textOf(link), link.getAttribute('href')]);
        expect(links).toEqual([item.previous, item.next]);
      });

      it('has no axe violations', async () => {
        await expectNoAxeViolations(page.element);
      });
    });
  }
});
