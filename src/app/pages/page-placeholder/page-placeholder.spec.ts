import { TestBed } from '@angular/core/testing';
import { expectNoAxeViolations } from '../../../testing/axe';
import { textOf } from '../../../testing/page';
import { NavItem } from '../../nav-data';
import { PagePlaceholderComponent } from './page-placeholder';

describe('PagePlaceholderComponent', () => {
  const navItem: NavItem = { title: '[Page title]', path: 'new-page', status: 'coming-soon' };

  async function render(item: NavItem): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(PagePlaceholderComponent);
    fixture.componentRef.setInput('navItem', item);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  it('renders the nav item title as the only h1', async () => {
    const headings = (await render(navItem)).querySelectorAll('h1');
    expect(headings).toHaveLength(1);
    expect(textOf(headings[0])).toBe('[Page title]');
  });

  it('shows the nav item status badge', async () => {
    expect(textOf((await render(navItem)).querySelector('app-status-badge'))).toBe('Coming soon');
  });

  it('shows no badge for a finished page', async () => {
    const element = await render({ ...navItem, status: undefined });
    expect(element.querySelector('app-status-badge')).toBeNull();
  });

  it('has no axe violations', async () => {
    await expectNoAxeViolations(await render(navItem));
  });
});
