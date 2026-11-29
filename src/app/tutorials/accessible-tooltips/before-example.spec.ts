import { TestBed } from '@angular/core/testing';
import { runAxe } from '../../../testing/axe';
import { ToolbarComponent } from './examples/before/toolbar';

describe('Tutorial 1 "before" toolbar', () => {
  async function render(): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(ToolbarComponent);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  it('renders three icon-only buttons', async () => {
    const buttons = (await render()).querySelectorAll('button');
    expect(buttons).toHaveLength(3);
    for (const button of buttons) {
      expect(button.textContent?.trim()).toBe('');
      expect(button.querySelector('svg')).not.toBeNull();
    }
  });

  it('gives the buttons no accessible name and no tooltip', async () => {
    for (const button of (await render()).querySelectorAll('button')) {
      expect(button.hasAttribute('aria-label')).toBe(false);
      expect(button.hasAttribute('aria-labelledby')).toBe(false);
      expect(button.hasAttribute('title')).toBe(false);
      expect(button.hasAttribute('ngbtooltip')).toBe(false);
    }
  });

  it('fails axe button-name for every button, which the tutorial fixes', async () => {
    const violations = await runAxe(await render());
    expect(violations.map((violation) => violation.id)).toEqual(['button-name']);
    expect(violations[0].nodes).toHaveLength(3);
  });
});
