import { expectNoAxeViolations } from '../../../testing/axe';
import { renderPage, RenderedPage, textOf } from '../../../testing/page';
import { SITE_NAME } from '../../site-title-strategy';
import { ManualTestingComponent } from './manual-testing';

describe('ManualTestingComponent', () => {
  let page: RenderedPage;

  beforeEach(async () => {
    page = await renderPage('/foundations/manual-testing');
  });

  it('is the page at /foundations/manual-testing', () => {
    expect(page.component).toBeInstanceOf(ManualTestingComponent);
  });

  it('renders "Manual a11y testing" as the only h1', () => {
    const headings = page.element.querySelectorAll('h1');
    expect(headings).toHaveLength(1);
    expect(textOf(headings[0])).toBe('Manual a11y testing');
  });

  it('sets the document title', () => {
    expect(page.title).toBe(`Manual a11y testing | ${SITE_NAME}`);
  });

  it('starts with an intro placeholder', () => {
    expect(textOf(page.element.querySelector('p'))).toMatch(/^\[Intro:/);
  });

  it('outlines keyboard, screen reader, developer tools, and other checks', () => {
    const headings = [...page.element.querySelectorAll('section > h2')].map(textOf);
    expect(headings).toEqual([
      '[Heading: keyboard navigation]',
      '[Heading: screen readers: NVDA and JAWS]',
      '[Heading: browser developer tools and axe DevTools]',
      '[Heading: other checks]',
    ]);
  });

  it('gives every section a placeholder body', () => {
    for (const section of page.element.querySelectorAll('section')) {
      expect(textOf(section.querySelector('p'))).toMatch(/^\[.+\]$/);
    }
  });

  it('has no axe violations', async () => {
    await expectNoAxeViolations(page.element);
  });
});
