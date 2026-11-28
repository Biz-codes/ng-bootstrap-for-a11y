import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { NgbConfig } from '@ng-bootstrap/ng-bootstrap';
import { expectNoAxeViolations } from '../../../testing/axe';
import { NAV_ITEMS } from '../../nav-data';
import { HeaderComponent, SOURCE_URL } from './header';

@Component({
  imports: [HeaderComponent],
  template: `
    <app-header />
    <main id="main"><h1>[Page heading]</h1></main>
  `,
})
class HostComponent {}

@Component({ template: '' })
class BlankPageComponent {}

const tick = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

describe('HeaderComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let element: HTMLElement;

  const brand = () => element.querySelector<HTMLAnchorElement>('a.navbar-brand')!;
  const openButton = () =>
    element.querySelector<HTMLButtonElement>('button[aria-label="Open navigation"]')!;
  const panel = () => document.querySelector<HTMLElement>('ngb-offcanvas-panel');
  const closeButton = () =>
    panel()!.querySelector<HTMLButtonElement>('button[aria-label="Close navigation"]')!;

  async function render(): Promise<void> {
    await fixture.whenStable();
  }

  async function openPanel(): Promise<void> {
    openButton().focus();
    openButton().click();
    await render();
  }

  async function settle(): Promise<void> {
    await tick(20);
    await render();
    await tick();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
      providers: [
        provideRouter(
          NAV_ITEMS.map((item) => ({ path: item.path, component: BlankPageComponent })),
        ),
      ],
    }).compileComponents();
    TestBed.inject(NgbConfig).animation = false;
    fixture = TestBed.createComponent(HostComponent);
    element = fixture.nativeElement;
    await render();
  });

  afterEach(() => {
    document
      .querySelectorAll('ngb-tooltip-window, ngb-offcanvas-panel, ngb-offcanvas-backdrop')
      .forEach((node) => node.remove());
  });

  describe('banner', () => {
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
      expect(brand().querySelector('span')!.getAttribute('aria-hidden')).toBe('true');
    });
  });

  describe('open navigation button', () => {
    it('is an icon button named "Open navigation", shown only below lg', () => {
      expect(openButton().type).toBe('button');
      expect(openButton().classList).toContain('d-lg-none');
      const svg = openButton().querySelector('svg')!;
      expect(svg.getAttribute('aria-hidden')).toBe('true');
      expect(svg.getAttribute('focusable')).toBe('false');
    });

    it('has a matching tooltip', async () => {
      openButton().dispatchEvent(new Event('mouseenter'));
      await render();
      expect(document.querySelector('ngb-tooltip-window')?.textContent?.trim()).toBe(
        'Open navigation',
      );
    });

    it('starts with aria-expanded="false"', () => {
      expect(openButton().getAttribute('aria-expanded')).toBe('false');
      expect(panel()).toBeNull();
    });
  });

  describe('source link', () => {
    const sourceLink = () =>
      element.querySelector<HTMLAnchorElement>('a[aria-label="View source code"]')!;

    it('is an icon-only link to the repository, named "View source code"', () => {
      expect(sourceLink().getAttribute('href')).toBe(SOURCE_URL);
      expect(sourceLink().textContent?.trim()).toBe('');
      const svg = sourceLink().querySelector('svg')!;
      expect(svg.getAttribute('aria-hidden')).toBe('true');
      expect(svg.getAttribute('focusable')).toBe('false');
    });

    it('is shown at every width', () => {
      expect(sourceLink().className).not.toMatch(/d-(\w+-)?none/);
    });

    it('shows a matching tooltip on hover and on keyboard focus', async () => {
      sourceLink().dispatchEvent(new Event('mouseenter'));
      await render();
      expect(document.querySelector('ngb-tooltip-window')?.textContent?.trim()).toBe(
        'View source code',
      );
      sourceLink().dispatchEvent(new Event('mouseleave'));
      await render();
      expect(document.querySelector('ngb-tooltip-window')).toBeNull();

      sourceLink().dispatchEvent(new FocusEvent('focusin'));
      await render();
      expect(document.querySelector('ngb-tooltip-window')?.textContent?.trim()).toBe(
        'View source code',
      );
    });

    it('describes itself with the tooltip while it is open', async () => {
      sourceLink().dispatchEvent(new Event('mouseenter'));
      await render();
      const tooltip = document.querySelector('ngb-tooltip-window')!;
      expect(sourceLink().getAttribute('aria-describedby')).toBe(tooltip.id);
    });
  });

  describe('offcanvas panel', () => {
    it('opens a start-side dialog named "Navigation"', async () => {
      await openPanel();
      expect(openButton().getAttribute('aria-expanded')).toBe('true');
      expect(panel()!.getAttribute('role')).toBe('dialog');
      expect(panel()!.getAttribute('aria-modal')).toBe('true');
      expect(panel()!.classList).toContain('offcanvas-start');
      const title = document.getElementById(panel()!.getAttribute('aria-labelledby')!)!;
      expect(title.tagName).toBe('H2');
      expect(title.textContent?.trim()).toBe('Navigation');
    });

    it('holds the site nav', async () => {
      await openPanel();
      expect(panel()!.querySelector('nav[aria-label="Site"]')).not.toBeNull();
      expect(panel()!.querySelectorAll('nav a')).toHaveLength(NAV_ITEMS.length);
    });

    it('moves focus to the Close button when it opens', async () => {
      await openPanel();
      expect(document.activeElement).toBe(closeButton());
    });

    it('closes with the Close button and returns focus to the open button', async () => {
      await openPanel();
      closeButton().click();
      await settle();
      expect(panel()).toBeNull();
      expect(openButton().getAttribute('aria-expanded')).toBe('false');
      expect(document.activeElement).toBe(openButton());
    });

    it('closes the menu tooltip first, so it cannot swallow Escape in the panel', async () => {
      openButton().focus();
      openButton().dispatchEvent(new FocusEvent('focusin'));
      await render();
      expect(document.querySelector('ngb-tooltip-window')).not.toBeNull();
      openButton().click();
      await render();
      expect(document.querySelector('ngb-tooltip-window')).toBeNull();
      panel()!.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }),
      );
      await settle();
      expect(panel()).toBeNull();
    });

    it('closes on Escape and returns focus to the open button', async () => {
      await openPanel();
      panel()!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await settle();
      expect(panel()).toBeNull();
      expect(document.activeElement).toBe(openButton());
    });

    it('closes when a link is chosen and moves focus to the page h1', async () => {
      await openPanel();
      const link = Array.from(panel()!.querySelectorAll<HTMLAnchorElement>('nav a')).find(
        (candidate) => candidate.getAttribute('href') === '/about',
      )!;
      link.click();
      await settle();
      expect(TestBed.inject(Router).url).toBe('/about');
      expect(panel()).toBeNull();
      expect(document.activeElement).toBe(element.querySelector('main h1'));
    });

    it('closes when navigation starts elsewhere, such as the Back button', async () => {
      await openPanel();
      await TestBed.inject(Router).navigateByUrl('/writing-conventions');
      await settle();
      expect(panel()).toBeNull();
      expect(document.activeElement).toBe(element.querySelector('main h1'));
    });

    it('opens again after closing', async () => {
      await openPanel();
      closeButton().click();
      await settle();
      await openPanel();
      expect(panel()).not.toBeNull();
    });
  });

  describe('axe', () => {
    it('has no violations when closed', async () => {
      await expectNoAxeViolations(element);
    });

    it('has no violations in the open panel', async () => {
      await openPanel();
      await expectNoAxeViolations(panel()!);
    });
  });
});
