import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, TitleStrategy, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { expectNoAxeViolations } from '../testing/axe';
import { routes } from './app.routes';
import { NAV_ITEMS } from './nav-data';
import { SITE_NAME, SiteTitleStrategy } from './site-title-strategy';

describe('app routes', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        { provide: TitleStrategy, useExisting: SiteTitleStrategy },
      ],
    });
    harness = await RouterTestingHarness.create();
  });

  it('has a route for every nav item', () => {
    const paths = routes.map((route) => route.path);
    for (const item of NAV_ITEMS) {
      expect(paths).toContain(item.path);
    }
  });

  for (const item of NAV_ITEMS) {
    describe(`/${item.path}`, () => {
      beforeEach(async () => {
        await harness.navigateByUrl(`/${item.path}`);
      });

      it(`renders "${item.title}" as the h1`, () => {
        const headings = harness.routeNativeElement!.querySelectorAll('h1');
        expect(headings).toHaveLength(1);
        expect(headings[0].textContent?.trim()).toBe(item.title);
      });

      it('sets the document title to the page title and site name', () => {
        expect(TestBed.inject(Title).getTitle()).toBe(`${item.title} | ${SITE_NAME}`);
      });

      it('shows the status badge next to the h1 when the page has a status', () => {
        const badge = harness.routeNativeElement!.querySelector('app-status-badge');
        if (item.status) {
          const heading = harness.routeNativeElement!.querySelector('h1')!;
          expect(heading.parentElement!.contains(badge)).toBe(true);
        } else {
          expect(badge).toBeNull();
        }
      });

      it('has no axe violations', async () => {
        await expectNoAxeViolations(harness.routeNativeElement!);
      });
    });
  }

  it('only matches the home page at the root', () => {
    const home = routes.find((route) => route.path === '');
    expect(home?.pathMatch).toBe('full');
  });

  it('keeps the dev-only component demo route in dev builds', async () => {
    await harness.navigateByUrl('/dev/components');
    expect(TestBed.inject(Title).getTitle()).toBe(`Component demo | ${SITE_NAME}`);
  });
});
