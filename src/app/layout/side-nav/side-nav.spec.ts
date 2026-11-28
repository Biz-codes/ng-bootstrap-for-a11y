import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { expectNoAxeViolations } from '../../../testing/axe';
import { NAV_GROUPS, NAV_ITEMS } from '../../nav-data';
import { SideNavComponent } from './side-nav';

@Component({ template: '' })
class BlankPageComponent {}

describe('SideNavComponent', () => {
  let fixture: ComponentFixture<SideNavComponent>;
  let element: HTMLElement;

  const nav = () => element.querySelector('nav')!;
  const links = () => Array.from(element.querySelectorAll<HTMLAnchorElement>('nav a'));
  const linkTo = (path: string) =>
    links().find((link) => link.getAttribute('href') === `/${path}`)!;
  const activeLinks = () => links().filter((link) => link.classList.contains('active'));

  async function navigateTo(path: string): Promise<void> {
    await TestBed.inject(Router).navigateByUrl(`/${path}`);
    await fixture.whenStable();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SideNavComponent],
      providers: [
        provideRouter(
          NAV_ITEMS.map((item) => ({ path: item.path, component: BlankPageComponent })),
        ),
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(SideNavComponent);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  describe('structure', () => {
    it('is a nav landmark named "Site"', () => {
      expect(nav().getAttribute('aria-label')).toBe('Site');
    });

    it('renders one .nav-pills .flex-column list per group, named by its visible group label', () => {
      const lists = Array.from(nav().querySelectorAll('ul'));
      expect(lists).toHaveLength(NAV_GROUPS.length);
      for (const list of lists) {
        expect(list.classList).toContain('nav-pills');
        expect(list.classList).toContain('flex-column');
      }
      const names = lists.map((list) =>
        element.querySelector(`#${list.getAttribute('aria-labelledby')}`)?.textContent?.trim(),
      );
      expect(names).toEqual(NAV_GROUPS.map((group) => group.label));
    });

    it('links to every page in nav order with .nav-link', () => {
      expect(links().map((link) => link.textContent?.trim())).toEqual(
        NAV_ITEMS.map((item) => item.title),
      );
      expect(links().map((link) => link.getAttribute('href'))).toEqual(
        NAV_ITEMS.map((item) => `/${item.path}`),
      );
      for (const link of links()) {
        expect(link.classList).toContain('nav-link');
      }
    });
  });

  describe('current page', () => {
    it('marks only the current page active, with aria-current="page"', async () => {
      await navigateTo('about');
      expect(activeLinks()).toEqual([linkTo('about')]);
      expect(linkTo('about').getAttribute('aria-current')).toBe('page');
      expect(linkTo('about').classList).toContain('fw-semibold');
      expect(linkTo('about').classList).not.toContain('text-body');
    });

    it('leaves other links without aria-current, in body text color', async () => {
      await navigateTo('about');
      for (const link of links().filter((candidate) => candidate !== linkTo('about'))) {
        expect(link.hasAttribute('aria-current')).toBe(false);
        expect(link.classList).toContain('text-body');
      }
    });

    it('does not mark Home active on other pages', async () => {
      await navigateTo('refactors/accessible-tooltips');
      expect(linkTo('').classList).not.toContain('active');
      expect(activeLinks()).toEqual([linkTo('refactors/accessible-tooltips')]);
    });

    it('marks Home active on the home page', async () => {
      await navigateTo('');
      expect(activeLinks()).toEqual([linkTo('')]);
    });

    it('moves the active state when the route changes', async () => {
      await navigateTo('about');
      await navigateTo('writing-conventions');
      expect(activeLinks()).toEqual([linkTo('writing-conventions')]);
      expect(linkTo('about').hasAttribute('aria-current')).toBe(false);
    });
  });

  describe('events', () => {
    it('emits navigate when a link is chosen', () => {
      let count = 0;
      fixture.componentInstance.navigate.subscribe(() => count++);
      linkTo('about').click();
      expect(count).toBe(1);
    });
  });

  describe('axe', () => {
    it('has no violations with an active page', async () => {
      await navigateTo('about');
      await expectNoAxeViolations(element);
    });
  });
});
