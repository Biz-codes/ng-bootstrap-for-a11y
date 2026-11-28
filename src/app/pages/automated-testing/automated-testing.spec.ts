import { expectNoAxeViolations } from '../../../testing/axe';
import { renderPage, RenderedPage, textOf } from '../../../testing/page';
import { SITE_NAME } from '../../site-title-strategy';
import { AutomatedTestingComponent } from './automated-testing';

describe('AutomatedTestingComponent', () => {
  let page: RenderedPage;

  beforeEach(async () => {
    page = await renderPage('/foundations/automated-testing');
  });

  it('is the page at /foundations/automated-testing', () => {
    expect(page.component).toBeInstanceOf(AutomatedTestingComponent);
  });

  it('renders "Automated testing" as the only h1', () => {
    const headings = page.element.querySelectorAll('h1');
    expect(headings).toHaveLength(1);
    expect(textOf(headings[0])).toBe('Automated testing');
  });

  it('sets the document title', () => {
    expect(page.title).toBe(`Automated testing | ${SITE_NAME}`);
  });

  it('starts with an intro placeholder', () => {
    expect(textOf(page.element.querySelector('p'))).toMatch(/^\[Intro:/);
  });

  it('outlines linting, axe in unit tests, axe in browser tests, and CI', () => {
    const headings = [...page.element.querySelectorAll('section > h2')].map(textOf);
    expect(headings).toEqual([
      '[Heading: template linting with angular-eslint]',
      '[Heading: unit tests with axe-core]',
      '[Heading: browser tests with Playwright and axe]',
      '[Heading: running the tests on every commit and pull request]',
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
