import { expectNoAxeViolations } from '../../../testing/axe';
import { renderPage, RenderedPage, textOf } from '../../../testing/page';
import { SITE_NAME } from '../../site-title-strategy';
import { WritingConventionsComponent } from './writing-conventions';

describe('WritingConventionsComponent', () => {
  let page: RenderedPage;

  beforeEach(async () => {
    page = await renderPage('/writing-conventions');
  });

  it('is the page at /writing-conventions', () => {
    expect(page.component).toBeInstanceOf(WritingConventionsComponent);
  });

  it('renders "Writing conventions" as the only h1', () => {
    const headings = page.element.querySelectorAll('h1');
    expect(headings).toHaveLength(1);
    expect(textOf(headings[0])).toBe('Writing conventions');
  });

  it('sets the document title', () => {
    expect(page.title).toBe(`Writing conventions | ${SITE_NAME}`);
  });

  it('starts with an intro placeholder', () => {
    expect(textOf(page.element.querySelector('p'))).toMatch(/^\[Intro:/);
  });

  it('has one h2 section per topic, each with a placeholder heading and body', () => {
    const sections = [...page.element.querySelectorAll('section')];
    expect(sections).toHaveLength(8);
    for (const section of sections) {
      expect(textOf(section.querySelector('h2'))).toMatch(/^\[Heading: .+\]$/);
      expect(textOf(section.querySelector('p'))).toMatch(/^\[Conventions for .+\]$/);
    }
  });

  it('has no axe violations', async () => {
    await expectNoAxeViolations(page.element);
  });
});
