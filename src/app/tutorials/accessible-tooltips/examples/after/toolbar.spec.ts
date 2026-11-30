import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NgbConfig } from '@ng-bootstrap/ng-bootstrap';
import axe from 'axe-core';
import { ToolbarComponent } from './toolbar';

describe('ToolbarComponent', () => {
  let fixture: ComponentFixture<ToolbarComponent>;

  const buttons = () => [...(fixture.nativeElement as HTMLElement).querySelectorAll('button')];
  const tooltip = () => document.querySelector('ngb-tooltip-window');

  async function focus(button: HTMLButtonElement) {
    button.focus();
    button.dispatchEvent(new FocusEvent('focusin'));
    await fixture.whenStable();
  }

  beforeEach(async () => {
    TestBed.inject(NgbConfig).animation = false;
    fixture = TestBed.createComponent(ToolbarComponent);
    await fixture.whenStable();
  });

  afterEach(() => {
    document.querySelectorAll('ngb-tooltip-window').forEach((window) => window.remove());
  });

  it('gives every icon-only button an accessible name', () => {
    expect(buttons().map((button) => button.getAttribute('aria-label'))).toEqual([
      'Edit',
      'Delete',
      'Share',
    ]);
  });

  it('hides the icons from assistive technology', () => {
    for (const button of buttons()) {
      expect(button.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
    }
  });

  it('shows the tooltip on keyboard focus, not only on hover', async () => {
    await focus(buttons()[0]);
    expect(tooltip()?.textContent?.trim()).toBe('Edit');
  });

  it('closes the tooltip with Escape without moving focus', async () => {
    const button = buttons()[1];
    await focus(button);
    expect(tooltip()?.textContent?.trim()).toBe('Delete');
    button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(tooltip()).toBeNull();
    expect(document.activeElement).toBe(button);
  });

  it('keeps the tooltip open while the pointer moves onto it', async () => {
    const button = buttons()[2];
    button.dispatchEvent(new MouseEvent('mouseenter'));
    await fixture.whenStable();
    expect(tooltip()?.textContent?.trim()).toBe('Share');

    button.dispatchEvent(new MouseEvent('mouseleave'));
    tooltip()?.dispatchEvent(new MouseEvent('mouseenter'));
    await new Promise((resolve) => setTimeout(resolve, 300));
    expect(tooltip()?.textContent?.trim()).toBe('Share');

    tooltip()?.dispatchEvent(new MouseEvent('mouseleave'));
    await new Promise((resolve) => setTimeout(resolve, 300));
    expect(tooltip()).toBeNull();
  });

  it('has no automated accessibility violations', async () => {
    const { violations } = await axe.run(fixture.nativeElement, {
      runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
    });
    expect(violations).toEqual([]);
  });
});
