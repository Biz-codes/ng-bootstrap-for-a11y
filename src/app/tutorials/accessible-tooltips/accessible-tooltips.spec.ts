import { expectNoAxeViolations, runAxe } from '../../../testing/axe';
import { renderPage, RenderedPage, textOf } from '../../../testing/page';
import { SITE_NAME } from '../../site-title-strategy';
import { TUTORIAL_SECTION_LIST } from '../tutorial-sections';
import { AccessibleTooltipsComponent } from './accessible-tooltips';
import { SOURCES as AFTER_SOURCES } from './examples/after/sources.generated';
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

  describe('section 3, manual testing before', () => {
    const section = () => page.element.querySelector<HTMLElement>('#manual-testing-before')!;

    it('keeps the outline placeholder', () => {
      expect(textOf(section())).toContain(
        '[What you tested with, and that the results below are what you observed]',
      );
    });

    it('shows a results table named "Manual testing results: before"', () => {
      const table = section().querySelector('table')!;
      expect(textOf(table.querySelector('caption'))).toBe('Manual testing results: before');
      expect([...table.querySelectorAll('thead th')].map(textOf)).toEqual([
        'Test',
        'Tool',
        'What happened',
        'WCAG',
        'Result',
      ]);
    });

    it('has four placeholder rows, each marked Fail', () => {
      const rows = [...section().querySelectorAll('tbody tr')];
      expect(rows).toHaveLength(4);
      for (const row of rows) {
        expect([...row.children].map(textOf)).toEqual([
          '[Test]',
          '[Tool]',
          '[Observed result]',
          '[WCAG criterion]',
          'Fail',
        ]);
      }
    });

    it('shows the screen recording placeholder with a caption placeholder', () => {
      const video = section().querySelector('app-video')!;
      expect(textOf(video)).toContain('Screen recording coming soon...');
      expect(textOf(video.querySelector('figcaption'))).toBe(
        '[Caption: what the video demonstrates]',
      );
    });
  });

  describe('section 4, unboxing', () => {
    const section = () => page.element.querySelector<HTMLElement>('#unboxing')!;
    const callouts = () => [...section().querySelectorAll('app-callout')];

    it('keeps the outline placeholder', () => {
      expect(textOf(section())).toContain(
        '[What adding the directive with no options changes, and how you checked]',
      );
    });

    it('shows "In the box" and "You still add" callouts side by side from md', () => {
      expect(callouts().map((callout) => textOf(callout.querySelector('strong')))).toEqual([
        'In the box',
        'You still add',
      ]);
      expect(section().querySelector('.row')?.classList).toContain('row-cols-md-2');
    });

    it('lists placeholder behaviors in each callout', () => {
      const items = callouts().map((callout) => [...callout.querySelectorAll('li')].map(textOf));
      expect(items).toEqual([
        [
          '[Default behavior 1, linked to the API docs]',
          '[Default behavior 2, and how you verified it]',
          '[Default behavior 3]',
        ],
        [
          '[What the directive does not do for you, e.g. the accessible name]',
          '[Anything else the defaults leave out]',
          '[Hoverable: what closeDelay adds for WCAG 1.4.13]',
        ],
      ]);
    });
  });

  describe('section 5, refactor', () => {
    const section = () => page.element.querySelector<HTMLElement>('#refactor')!;
    const steps = () => [...section().querySelectorAll(':scope ol > li')];

    it('has four placeholder steps as an ordered list, each with an h3', () => {
      expect(steps()).toHaveLength(4);
      expect(steps().map((step) => textOf(step.querySelector('h3')))).toEqual([
        '1 [Step 1 title: imperative verb + object]',
        '2 [Step 2 title: imperative verb + object]',
        '3 [Step 3 title: imperative verb + object]',
        '4 [Step 4 title: imperative verb + object]',
      ]);
    });

    it('hides the decorative step number from assistive technology', () => {
      for (const step of steps()) {
        expect(step.querySelector('h3 .badge')?.getAttribute('aria-hidden')).toBe('true');
      }
    });

    it('gives each step why and action placeholders and a result callout', () => {
      for (const step of steps()) {
        const text = textOf(step);
        expect(text).toContain('[Why this step: one sentence, before the code]');
        expect(text).toContain('[The action: what to change, in which file]');
        expect(textOf(step.querySelector('app-callout'))).toBe(
          'You should now see: [The visible or audible result of this step]',
        );
      }
    });

    it('shows each step code open, with the added line marked', () => {
      const added = steps().map((step) => {
        const viewer = step.querySelector('app-code-viewer')!;
        expect(textOf(viewer)).not.toContain('View code');
        return viewer.querySelector('code .bg-success-subtle')?.textContent;
      });
      expect(added.slice(0, 3)).toEqual(
        Array(3).fill('+ <!-- [Added line: the change this step makes] -->'),
      );
      expect(added[3]).toBe('+   [closeDelay]="200"');
    });

    it('names toolbar.html as the file step 4 changes', () => {
      const tabs = [...steps()[3].querySelectorAll('app-code-viewer [role="tab"]')].map(textOf);
      expect(tabs).toEqual(['toolbar.html']);
    });

    it('marks steps 2, 3 and 4 as Beyond the defaults', () => {
      const flagged = steps().map((step) => textOf(step).includes('Beyond the defaults'));
      expect(flagged).toEqual([false, true, true, true]);
    });

    it('puts a Watch out on step 2 with placeholder content', () => {
      const watchOuts = steps().map((step) => step.querySelector('app-watch-out button'));
      expect(watchOuts.map((button) => button?.getAttribute('aria-label') ?? null)).toEqual([
        null,
        'Watch out: [The mistake, in 6 words or fewer]',
        null,
        null,
      ]);
    });

    it('shows screenshots with alt and caption placeholders on steps 1 and 3', () => {
      const shots = steps().map((step) => step.querySelector('app-screenshot'));
      expect(shots.map((shot) => shot !== null)).toEqual([true, false, true, false]);
      for (const shot of [shots[0]!, shots[2]!]) {
        expect(shot.querySelector('[role="img"]')?.getAttribute('aria-label')).toBe(
          '[Alt text: what to notice in the UI after this step]',
        );
        expect(textOf(shot.querySelector('figcaption'))).toBe(
          '[Caption: what callouts 1 and 2 point to]',
        );
      }
    });
  });

  describe('section 6, final implementation', () => {
    const section = () => page.element.querySelector<HTMLElement>('#final-implementation')!;
    const example = () => section().querySelector('app-working-example')!;

    it('labels the live example "Live example · After"', () => {
      expect(textOf(example().querySelector('.card-header'))).toBe('Live example · After');
    });

    it('renders the real "after" toolbar, with named buttons', () => {
      const buttons = [...example().querySelectorAll('app-toolbar button')];
      expect(buttons.map((button) => button.getAttribute('aria-label'))).toEqual([
        'Edit',
        'Delete',
        'Share',
      ]);
      expect(example().querySelector('[data-a11y-example]')).toBeNull();
    });

    it('offers the "after" component files, not the spec', () => {
      const tabs = [...example().querySelectorAll('[role="tab"]')].map(textOf);
      expect(tabs).toEqual(['toolbar.html', 'toolbar.ts']);
    });

    it('keeps the caption placeholder below the example', () => {
      expect(textOf(example().nextElementSibling)).toBe(
        '[What changed, in one sentence, and how to try it: Tab to a button, hover, move the pointer onto the tooltip, press Escape]',
      );
    });

    it('has no axe violations, including the example', async () => {
      await expectNoAxeViolations(section());
    });
  });

  describe('section 7, automated tests', () => {
    const section = () => page.element.querySelector<HTMLElement>('#automated-tests')!;

    it('keeps the outline and runner output placeholders', () => {
      const text = textOf(section());
      expect(text).toContain(
        "[What the tests protect against, and what automated tests can't catch]",
      );
      expect(text).toContain('[Test runner output: pass summary]');
    });

    it('shows the real "after" spec, open, as the only file', () => {
      const viewer = section().querySelector('app-code-viewer')!;
      expect([...viewer.querySelectorAll('[role="tab"]')].map(textOf)).toEqual(['toolbar.spec.ts']);
      expect(textOf(viewer)).not.toContain('View code');
      const spec = AFTER_SOURCES.find((file) => file.name === 'toolbar.spec.ts')!;
      expect(viewer.querySelector('code')?.textContent).toBe(spec.code);
    });

    it('lists every test in the spec with a criteria placeholder', () => {
      const table = section().querySelector('table')!;
      expect(textOf(table.querySelector('caption'))).toBe(
        'Tests and the acceptance criteria they protect',
      );
      const rows = [...table.querySelectorAll('tbody tr')].map((row) =>
        [...row.children].map(textOf),
      );
      expect(rows).toEqual(
        [
          'gives every icon-only button an accessible name',
          'hides the icons from assistive technology',
          'shows the tooltip on keyboard focus, not only on hover',
          'closes the tooltip with Escape without moving focus',
          'keeps the tooltip open while the pointer moves onto it',
          'has no automated accessibility violations',
        ].map((name) => [name, '[Acceptance criteria IDs]']),
      );
    });

    it('lets keyboard users scroll the table, named by its caption', () => {
      const region = section().querySelector<HTMLElement>('.table-responsive')!;
      expect(region.getAttribute('role')).toBe('region');
      expect(region.tabIndex).toBe(0);
      expect(textOf(document.getElementById(region.getAttribute('aria-labelledby')!))).toBe(
        'Tests and the acceptance criteria they protect',
      );
    });
  });

  describe('section 8, manual testing after', () => {
    const section = () => page.element.querySelector<HTMLElement>('#manual-testing-after')!;

    it('shows a results table named "Manual testing results: after"', () => {
      const table = section().querySelector('table')!;
      expect(textOf(table.querySelector('caption'))).toBe('Manual testing results: after');
      expect([...table.querySelectorAll('thead th')].map(textOf)).toEqual([
        'Test',
        'Tool',
        'What happened',
        'Meets',
        'Result',
      ]);
    });

    it('has four placeholder rows, each marked Pass', () => {
      const rows = [...section().querySelectorAll('tbody tr')];
      expect(rows).toHaveLength(4);
      for (const row of rows) {
        expect([...row.children].map(textOf)).toEqual([
          '[Test]',
          '[Tool]',
          '[Observed result]',
          '[Criteria and WCAG met]',
          'Pass',
        ]);
      }
    });

    it('shows the screen recording placeholder with a caption placeholder', () => {
      const video = section().querySelector('app-video')!;
      expect(textOf(video)).toContain('Screen recording coming soon...');
      expect(textOf(video.querySelector('figcaption'))).toBe(
        '[Caption: what the video demonstrates]',
      );
    });

    it('lists every ticket criterion as met, with an icon and the ID', () => {
      const box = section().querySelector('.alert-success')!;
      expect(textOf(box.querySelector('p'))).toBe('Acceptance criteria met');
      const items = [...box.querySelectorAll('li')];
      expect(items.map(textOf)).toEqual(['AC1', 'AC2', 'AC3', 'AC4']);
      for (const item of items) {
        expect(item.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
      }
    });
  });

  it('has no axe violations', async () => {
    await expectNoAxeViolations(page.element);
  });
});
