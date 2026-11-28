import { expectNoAxeViolations } from '../../../testing/axe';
import { renderPage, RenderedPage, textOf } from '../../../testing/page';
import { SITE_NAME } from '../../site-title-strategy';
import { TUTORIAL_SECTION_LIST } from '../tutorial-sections';
import { AccessibleTooltipsComponent } from './accessible-tooltips';

describe('AccessibleTooltipsComponent', () => {
  let page: RenderedPage;

  beforeEach(async () => {
    page = await renderPage('/refactors/accessible-tooltips');
  });

  const sections = () => [...page.element.querySelectorAll('section')];

  describe('page', () => {
    it('is the page at /refactors/accessible-tooltips', () => {
      expect(page.component).toBeInstanceOf(AccessibleTooltipsComponent);
    });

    it('renders the tutorial title as the only h1', () => {
      const headings = page.element.querySelectorAll('h1');
      expect(headings).toHaveLength(1);
      expect(textOf(headings[0])).toBe('Accessible tooltips for icon-only buttons');
    });

    it('sets the document title', () => {
      expect(page.title).toBe(`Accessible tooltips for icon-only buttons | ${SITE_NAME}`);
    });

    it('shows the Under construction badge next to the h1', () => {
      const heading = page.element.querySelector('h1')!;
      expect(textOf(heading.parentElement!.querySelector('app-status-badge'))).toBe(
        'Under construction',
      );
    });

    it('holds the intro placeholders', () => {
      const text = textOf(page.element);
      expect(text).toContain('[X] min');
      expect(text).toContain('[The problem in one sentence:');
      expect(text).toContain('[What the reader will have when they finish]');
    });

    it('has eight numbered sections in the template order', () => {
      expect(sections().map((section) => section.id)).toEqual(
        TUTORIAL_SECTION_LIST.map((section) => section.id),
      );
      sections().forEach((section, index) => {
        expect(textOf(section.querySelector('h2')?.previousElementSibling)).toBe(`${index + 1}`);
      });
    });

    it('uses the template section headings, naming the directive in Unboxing', () => {
      const headings = sections().map((section) => textOf(section.querySelector('h2')));
      expect(headings).toEqual(
        TUTORIAL_SECTION_LIST.map((section) =>
          section.id === 'unboxing' ? 'Unboxing ngbTooltip' : section.heading,
        ),
      );
    });

    it('lists every section in On this page', () => {
      const links = [...page.element.querySelectorAll('app-on-this-page a')];
      expect(links.map((link) => link.getAttribute('href'))).toEqual(
        TUTORIAL_SECTION_LIST.map((section) => `/refactors/accessible-tooltips#${section.id}`),
      );
    });

    it('links back to the previous page in the nav and has no next page yet', () => {
      const pagination = page.element.querySelector('nav[aria-label="Tutorial pagination"]')!;
      const links = [...pagination.querySelectorAll('a')];
      expect(links).toHaveLength(1);
      expect(textOf(links[0])).toBe('Previous: Manual a11y testing');
      expect(links[0].getAttribute('href')).toBe('/foundations/manual-testing');
    });
  });

  it('has no axe violations', async () => {
    await expectNoAxeViolations(page.element);
  });
});
