import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { expectNoAxeViolations } from '../../../testing/axe';
import { NAV_GROUPS, NAV_ITEMS } from '../../nav-data';
import { SideNavComponent } from './side-nav';

describe('SideNavComponent', () => {
  let fixture: ComponentFixture<SideNavComponent>;
  let element: HTMLElement;

  const nav = () => element.querySelector('nav')!;
  const links = () => Array.from(element.querySelectorAll<HTMLAnchorElement>('nav a'));

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SideNavComponent],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(SideNavComponent);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('is a nav landmark named "Site"', () => {
    expect(nav().getAttribute('aria-label')).toBe('Site');
  });

  it('renders one list per group, named by its visible group label', () => {
    const lists = Array.from(nav().querySelectorAll('ul'));
    expect(lists).toHaveLength(NAV_GROUPS.length);
    const names = lists.map((list) =>
      element.querySelector(`#${list.getAttribute('aria-labelledby')}`)?.textContent?.trim(),
    );
    expect(names).toEqual(NAV_GROUPS.map((group) => group.label));
  });

  it('links to every page in nav order', () => {
    expect(links().map((link) => link.textContent?.trim())).toEqual(
      NAV_ITEMS.map((item) => item.title),
    );
    expect(links().map((link) => link.getAttribute('href'))).toEqual(
      NAV_ITEMS.map((item) => `/${item.path}`),
    );
  });

  it('has no axe violations', async () => {
    await expectNoAxeViolations(element);
  });
});
