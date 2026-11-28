import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NgbConfig } from '@ng-bootstrap/ng-bootstrap';
import { expectNoAxeViolations } from '../../../testing/axe';
import { HeaderComponent } from './header';

describe('HeaderComponent', () => {
  let fixture: ComponentFixture<HeaderComponent>;
  let element: HTMLElement;

  const brand = () => element.querySelector<HTMLAnchorElement>('a.navbar-brand')!;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderComponent],
      providers: [provideRouter([])],
    }).compileComponents();
    TestBed.inject(NgbConfig).animation = false;
    fixture = TestBed.createComponent(HeaderComponent);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  afterEach(() => {
    document
      .querySelectorAll('ngb-tooltip-window, ngb-offcanvas-panel, ngb-offcanvas-backdrop')
      .forEach((node) => node.remove());
  });

  it('is a banner landmark styled as a Bootstrap navbar', () => {
    const header = element.querySelector('header')!;
    expect(header.classList).toContain('navbar');
    expect(header.classList).toContain('border-bottom');
  });

  it('links the site name to the home page', () => {
    expect(brand().getAttribute('href')).toBe('/');
    expect(brand().textContent?.replace(/\s+/g, ' ').trim()).toBe('a11y ng-bootstrap for a11y');
  });

  it('hides the decorative "a11y" mark so the link is named once', () => {
    const mark = brand().querySelector('span')!;
    expect(mark.getAttribute('aria-hidden')).toBe('true');
  });

  it('has no axe violations', async () => {
    await expectNoAxeViolations(element);
  });
});
