import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, Router, TitleStrategy, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { expectNoAxeViolations } from '../../../testing/axe';
import { routes } from '../../app.routes';
import { SITE_NAME, SiteTitleStrategy } from '../../site-title-strategy';

describe('NotFoundComponent', () => {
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
    await harness.navigateByUrl('/no/such/page');
  });

  it('is the last route, matching any unknown URL', () => {
    expect(routes.at(-1)?.path).toBe('**');
  });

  it('renders "Page not found" as the only h1', () => {
    const headings = page().querySelectorAll('h1');
    expect(headings).toHaveLength(1);
    expect(headings[0].textContent?.trim()).toBe('Page not found');
  });

  it('sets the document title', () => {
    expect(TestBed.inject(Title).getTitle()).toBe(`Page not found | ${SITE_NAME}`);
  });

  it('keeps the unknown URL in the address bar', () => {
    expect(TestBed.inject(Router).url).toBe('/no/such/page');
  });

  it('holds a placeholder for the owner message', () => {
    expect(page().textContent).toContain('[Not found message:');
  });

  it('links to the home page', async () => {
    const link = page().querySelector<HTMLAnchorElement>('a')!;
    expect(link.textContent?.trim()).toBe('Go to the home page');
    expect(link.getAttribute('href')).toBe('/');
  });

  it('does not catch real pages', async () => {
    await harness.navigateByUrl('/about');
    expect(page().querySelector('h1')?.textContent?.trim()).toBe('About this project');
  });

  it('has no axe violations', async () => {
    await expectNoAxeViolations(page());
  });
});
