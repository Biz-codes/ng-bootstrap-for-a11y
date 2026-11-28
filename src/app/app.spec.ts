import { TestBed } from '@angular/core/testing';
import { appConfig } from './app.config';
import { Router } from '@angular/router';
import { NgbConfig } from '@ng-bootstrap/ng-bootstrap';
import { expectNoAxeViolations } from '../testing/axe';
import { App } from './app';

describe('App', () => {
  async function renderApp() {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return fixture;
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [...appConfig.providers],
    }).compileComponents();
    TestBed.inject(NgbConfig).animation = false;
  });

  it('renders the header, site nav, main, and footer landmarks in order', async () => {
    const element: HTMLElement = (await renderApp()).nativeElement;
    const landmarks = Array.from(
      element.querySelectorAll('header, nav[aria-label="Site"], main, footer'),
    );
    expect(landmarks.map((landmark) => landmark.tagName.toLowerCase())).toEqual([
      'header',
      'nav',
      'main',
      'footer',
    ]);
  });

  it('has exactly one main, with id="main"', async () => {
    const element: HTMLElement = (await renderApp()).nativeElement;
    const mains = element.querySelectorAll('main');
    expect(mains).toHaveLength(1);
    expect(mains[0].id).toBe('main');
  });

  it('keeps the header and footer outside main', async () => {
    const element: HTMLElement = (await renderApp()).nativeElement;
    expect(element.querySelector('main header, main footer')).toBeNull();
  });

  async function renderAt(url: string): Promise<HTMLElement> {
    const fixture = await renderApp();
    await TestBed.inject(Router).navigateByUrl(url);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  it('renders the routed page inside main', async () => {
    const element = await renderAt('/');
    const main = element.querySelector('main')!;
    expect(main.querySelector('h1')?.textContent?.trim()).toBe('Home');
  });

  it('has no axe violations on the home page, with landmark rules on', async () => {
    const element = await renderAt('/');
    await expectNoAxeViolations(element, { rules: { region: { enabled: true } } });
  });
});
