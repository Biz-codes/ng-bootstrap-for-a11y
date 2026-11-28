import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NavItem } from '../../nav-data';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge';
import { SITE_NAME } from '../../site-title-strategy';

@Component({
  selector: 'app-home',
  imports: [StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="d-flex flex-column gap-4">
      <div class="d-flex flex-wrap align-items-center gap-3">
        <h1 class="mb-0 text-break">{{ siteName }}</h1>
        @if (navItem().status; as status) {
          <app-status-badge [status]="status" />
        }
      </div>
      <p class="lead mb-0">Coming soon...</p>
    </div>
  `,
})
export class HomeComponent {
  readonly navItem = input.required<NavItem>();

  protected readonly siteName = SITE_NAME;
}
