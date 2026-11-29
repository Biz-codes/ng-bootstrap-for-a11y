import { expectNoAxeViolations } from '../../../testing/axe';
import { renderPage, RenderedPage, textOf } from '../../../testing/page';
import { SITE_NAME } from '../../site-title-strategy';
import { AboutComponent } from './about';

describe('AboutComponent', () => {
  let page: RenderedPage;

  beforeEach(async () => {
    page = await renderPage('/about');
  });

  it('is the page at /about', () => {
    expect(page.component).toBeInstanceOf(AboutComponent);
  });

  it('renders "About this project" as the only h1', () => {
    const headings = page.element.querySelectorAll('h1');
    expect(headings).toHaveLength(1);
    expect(textOf(headings[0])).toBe('About this project');
  });

  it('sets the document title', () => {
    expect(page.title).toBe(`About this project | ${SITE_NAME}`);
  });

  it('holds the outline placeholders in order', () => {
    const paragraphs = [...page.element.querySelectorAll('p')].map(textOf);
    expect(paragraphs).toEqual([
      expect.stringMatching(/^\[The problem:/),
      expect.stringMatching(/^\[The approach:/),
      expect.stringMatching(/^\[Scope:/),
    ]);
  });

  it('has no axe violations', async () => {
    await expectNoAxeViolations(page.element);
  });
});
