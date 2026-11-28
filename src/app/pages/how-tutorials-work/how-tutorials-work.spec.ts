import { expectNoAxeViolations } from '../../../testing/axe';
import { renderPage, RenderedPage, textOf } from '../../../testing/page';
import { SITE_NAME } from '../../site-title-strategy';
import { HowTutorialsWorkComponent } from './how-tutorials-work';

describe('HowTutorialsWorkComponent', () => {
  let page: RenderedPage;

  beforeEach(async () => {
    page = await renderPage('/how-tutorials-work');
  });

  it('is the page at /how-tutorials-work', () => {
    expect(page.component).toBeInstanceOf(HowTutorialsWorkComponent);
  });

  it('renders "How tutorials work" as the only h1', () => {
    const headings = page.element.querySelectorAll('h1');
    expect(headings).toHaveLength(1);
    expect(textOf(headings[0])).toBe('How tutorials work');
  });

  it('sets the document title', () => {
    expect(page.title).toBe(`How tutorials work | ${SITE_NAME}`);
  });

  it('lists the eight tutorial sections in order, each with a placeholder', () => {
    const items = [...page.element.querySelectorAll('ol > li')].map(textOf);
    expect(items).toEqual([
      'Ticket: [What this section shows]',
      'Current implementation: [What this section shows]',
      'Manual a11y testing (before): [What this section shows]',
      'Unboxing: [What this section shows]',
      'Refactor, step by step: [What this section shows]',
      'Final implementation: [What this section shows]',
      'Automated tests: [What this section shows]',
      'Manual a11y testing (after): [What this section shows]',
    ]);
  });

  it('holds the intro and Watch out placeholders', () => {
    const paragraphs = [...page.element.querySelectorAll(':scope > div > p')].map(textOf);
    expect(paragraphs).toEqual([
      expect.stringMatching(/^\[Frame the series:/),
      expect.stringMatching(/^\[Watch out:/),
    ]);
  });

  it('has no axe violations', async () => {
    await expectNoAxeViolations(page.element);
  });
});
