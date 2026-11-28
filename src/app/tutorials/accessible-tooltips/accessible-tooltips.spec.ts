import { expectNoAxeViolations, runAxe } from '../../../testing/axe';
import { renderPage, RenderedPage, textOf } from '../../../testing/page';
import { SITE_NAME } from '../../site-title-strategy';
import { TUTORIAL_SECTION_LIST } from '../tutorial-sections';
import { AccessibleTooltipsComponent } from './accessible-tooltips';
import { SOURCES as BEFORE_SOURCES } from './examples/before/sources.generated';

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

  describe('section 1, the ticket', () => {
    const ticket = () => page.element.querySelector('#ticket app-ticket')!;

    it('shows ticket A11Y-1 for the Toolbar component', () => {
      expect(ticket().querySelector('article')?.getAttribute('aria-label')).toBe('Ticket A11Y-1');
      expect(textOf(ticket())).toContain('Toolbar');
    });

    it('holds placeholders for the summary and description', () => {
      const text = textOf(ticket());
      expect(text).toContain('[One line: the user-facing problem, not the fix]');
      expect(text).toContain('[User story: As a [user], I want [goal] so that [benefit]]');
      expect(text).toContain('[Context: where the toolbar lives and how it is used]');
    });

    it('lists four placeholder acceptance criteria, AC1 to AC4', () => {
      const criteria = [...ticket().querySelectorAll('.list-group-item')].map(textOf);
      expect(criteria).toEqual([1, 2, 3, 4].map((n) => `AC${n} [Acceptance criterion]`));
    });

    it('links to the real ng-bootstrap and WCAG pages', () => {
      const links = [...ticket().querySelectorAll('a')].map((link) => [
        textOf(link),
        link.getAttribute('href'),
      ]);
      expect(links).toEqual([
        [
          'ng-bootstrap: Tooltip examples',
          'https://ng-bootstrap.github.io/#/components/tooltip/examples',
        ],
        ['ng-bootstrap: NgbTooltip API', 'https://ng-bootstrap.github.io/#/components/tooltip/api'],
        [
          'WCAG 1.1.1 Non-text Content',
          'https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html',
        ],
        [
          'WCAG 1.4.13 Content on Hover or Focus',
          'https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html',
        ],
        ['WCAG 2.1.1 Keyboard', 'https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html'],
        [
          'WCAG 4.1.2 Name, Role, Value',
          'https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html',
        ],
      ]);
    });
  });

  describe('section 2, current implementation', () => {
    const section = () => page.element.querySelector<HTMLElement>('#current-implementation')!;
    const example = () => section().querySelector('app-working-example')!;

    it('keeps the outline placeholder', () => {
      expect(textOf(section())).toContain(
        '[Where this code comes from and what it is meant to do]',
      );
    });

    it('labels the live example "Live example · Before"', () => {
      expect(textOf(example().querySelector('[role="group"] .card-header'))).toBe(
        'Live example · Before',
      );
    });

    it('renders the real "before" toolbar, marked as the broken example', () => {
      const wrapper = example().querySelector('[data-a11y-example="before"]')!;
      expect(wrapper.querySelector('app-toolbar')).not.toBeNull();
      expect(wrapper.querySelectorAll('button')).toHaveLength(3);
    });

    it('offers the "before" source files, generated from the real files', () => {
      const tabs = [...example().querySelectorAll('[role="tab"]')].map(textOf);
      expect(tabs).toEqual(BEFORE_SOURCES.map((file) => file.name));
      expect(tabs).toEqual(['toolbar.html', 'toolbar.ts']);
    });

    it('is the only part of the page that axe skips', async () => {
      expect(await runAxe(section())).not.toEqual([]);
      await expectNoAxeViolations(section());
    });
  });

  it('has no axe violations', async () => {
    await expectNoAxeViolations(page.element);
  });
});
