import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NavItem } from '../../nav-data';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header';

@Component({
  selector: 'app-manual-testing',
  imports: [PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="d-flex flex-column gap-4">
      <app-page-header [heading]="navItem().title" [status]="navItem().status" />
      <p class="mb-0">[Intro: why manual testing is still needed after automated tests pass]</p>
      @for (topic of topics; track topic) {
        <section class="d-flex flex-column gap-3">
          <h2 class="mb-0">[Heading: {{ topic }}]</h2>
          <p class="mb-0">[What to check, the tools and steps, and what a pass looks like]</p>
        </section>
      }
    </div>
  `,
})
export class ManualTestingComponent {
  readonly navItem = input.required<NavItem>();

  protected readonly topics = [
    'keyboard navigation',
    'screen readers: NVDA and JAWS',
    'browser developer tools and axe DevTools',
    'other checks',
  ];
}
