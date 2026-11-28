import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NavItem } from '../../nav-data';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge';

@Component({
  selector: 'app-page-placeholder',
  imports: [StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="d-flex flex-wrap align-items-center gap-3">
      <h1 class="mb-0 text-break">{{ navItem().title }}</h1>
      @if (navItem().status; as status) {
        <app-status-badge [status]="status" />
      }
    </div>
  `,
})
export class PagePlaceholderComponent {
  readonly navItem = input.required<NavItem>();
}
