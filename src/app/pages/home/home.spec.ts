import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, TitleStrategy, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { expectNoAxeViolations } from '../../../testing/axe';
import { routes } from '../../app.routes';
import { SITE_NAME, SiteTitleStrategy } from '../../site-title-strategy';
import { HomeComponent } from './home';

describe('HomeComponent', () => {
  let harness: RouterTestingHarness;

  const page = () => harness.routeNativeElement!;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        { provide: TitleStrategy, useExisting: SiteTitleStrategy },
      ],
    });
    harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/');
  });

  it('is the page at the root URL', () => {
    expect(harness.routeDebugElement?.componentInstance).toBeInstanceOf(HomeComponent);
  });

  it('renders the site name as the only h1', () => {
    const headings = page().querySelectorAll('h1');
    expect(headings).toHaveLength(1);
    expect(headings[0].textContent?.trim()).toBe(SITE_NAME);
  });

  it('shows "Coming soon..."', () => {
    expect(page().querySelector('p')?.textContent?.trim()).toBe('Coming soon...');
  });

  it('shows the Coming soon status badge', () => {
    expect(page().querySelector('app-status-badge')?.textContent?.trim()).toBe('Coming soon');
  });

  it('sets the document title', () => {
    expect(TestBed.inject(Title).getTitle()).toBe(`Home | ${SITE_NAME}`);
  });

  it('has no axe violations', async () => {
    await expectNoAxeViolations(page());
  });
});
