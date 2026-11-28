import { expectNoAxeViolations } from '../../../testing/axe';
import { renderPage, RenderedPage, textOf } from '../../../testing/page';
import { SITE_NAME } from '../../site-title-strategy';
import { PagePlaceholderComponent } from './page-placeholder';

describe('PagePlaceholderComponent', () => {
  let page: RenderedPage;

  beforeEach(async () => {
    page = await renderPage('/foundations/setup');
  });

  it('is the page for nav items without their own page yet', () => {
    expect(page.component).toBeInstanceOf(PagePlaceholderComponent);
  });

  it('renders the nav item title as the only h1', () => {
    const headings = page.element.querySelectorAll('h1');
    expect(headings).toHaveLength(1);
    expect(textOf(headings[0])).toBe('Set up Bootstrap and ng-bootstrap');
  });

  it('shows the nav item status badge', () => {
    expect(textOf(page.element.querySelector('app-status-badge'))).toBe('Coming soon');
  });

  it('sets the document title', () => {
    expect(page.title).toBe(`Set up Bootstrap and ng-bootstrap | ${SITE_NAME}`);
  });

  it('has no axe violations', async () => {
    await expectNoAxeViolations(page.element);
  });
});
