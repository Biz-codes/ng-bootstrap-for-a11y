import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { expectNoAxeViolations } from '../../../../testing/axe';
import { Status } from '../status-badge/status-badge';
import { PageHeaderComponent } from './page-header';

@Component({
  imports: [PageHeaderComponent],
  template: `<app-page-header [heading]="heading()" [status]="status()" />`,
})
class HostComponent {
  readonly heading = signal('Page heading');
  readonly status = signal<Status | undefined>(undefined);
}

describe('PageHeaderComponent', () => {
  async function render(status?: Status) {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.status.set(status);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('renders the heading as an h1', async () => {
    const element = await render();
    expect(element.querySelector('h1')?.textContent?.trim()).toBe('Page heading');
  });

  it('wraps long words in the heading', async () => {
    const element = await render();
    expect(element.querySelector('h1')?.classList).toContain('text-break');
  });

  it('shows no badge without a status', async () => {
    const element = await render();
    expect(element.querySelector('app-status-badge')).toBeNull();
  });

  it('shows the Coming soon badge next to the heading', async () => {
    const element = await render('coming-soon');
    expect(element.querySelector('app-status-badge')?.textContent?.trim()).toBe('Coming soon');
  });

  it('shows the Under construction badge next to the heading', async () => {
    const element = await render('under-construction');
    expect(element.querySelector('app-status-badge')?.textContent?.trim()).toBe(
      'Under construction',
    );
  });

  it('has no axe violations', async () => {
    await expectNoAxeViolations(await render('coming-soon'));
  });
});
