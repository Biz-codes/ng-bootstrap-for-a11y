import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { NgbConfig } from '@ng-bootstrap/ng-bootstrap';
import { App } from '../app';
import { appConfig } from '../app.config';

describe('RouteFocusService', () => {
  let fixture: ComponentFixture<App>;
  let element: HTMLElement;
  let router: Router;

  async function navigate(url: string): Promise<void> {
    await router.navigateByUrl(url);
    await fixture.whenStable();
  }

  const h1 = () => element.querySelector<HTMLElement>('main h1')!;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [...appConfig.providers],
    }).compileComponents();
    TestBed.inject(NgbConfig).animation = false;
    fixture = TestBed.createComponent(App);
    element = fixture.nativeElement;
    router = TestBed.inject(Router);
    await fixture.whenStable();
  });

  it('leaves focus alone on the first page load', async () => {
    (document.activeElement as HTMLElement | null)?.blur();
    await navigate('/about');
    expect(document.activeElement).not.toBe(h1());
  });

  it('moves focus to the new page h1 after navigating', async () => {
    await navigate('/about');
    await navigate('/writing-conventions');
    expect(h1().textContent?.trim()).toBe('Writing conventions');
    expect(document.activeElement).toBe(h1());
    expect(h1().getAttribute('tabindex')).toBe('-1');
  });

  it('moves focus again on each later navigation', async () => {
    await navigate('/about');
    await navigate('/how-tutorials-work');
    await navigate('/foundations/setup');
    expect(document.activeElement).toBe(h1());
    expect(h1().textContent?.trim()).toBe('Set up Bootstrap and ng-bootstrap');
  });

  it('moves focus to the heading of a #fragment target on the same page', async () => {
    await navigate('/dev/components');
    await navigate('/dev/components#ticket');
    const heading = element.querySelector<HTMLElement>('#ticket h2')!;
    expect(document.activeElement).toBe(heading);
    expect(heading.getAttribute('tabindex')).toBe('-1');
  });

  it('moves focus to a #fragment target when arriving from another page', async () => {
    await navigate('/about');
    await navigate('/dev/components#callout');
    expect(document.activeElement).toBe(element.querySelector('#callout h2'));
  });

  it('falls back to the h1 when the fragment does not exist on a new page', async () => {
    await navigate('/about');
    await navigate('/writing-conventions#missing');
    expect(document.activeElement).toBe(h1());
  });

  it('focuses the fragment again when the same link is chosen twice', async () => {
    await navigate('/dev/components');
    await navigate('/dev/components#ticket');
    (document.activeElement as HTMLElement).blur();
    await navigate('/dev/components#ticket');
    expect(document.activeElement).toBe(element.querySelector('#ticket h2'));
  });
});
