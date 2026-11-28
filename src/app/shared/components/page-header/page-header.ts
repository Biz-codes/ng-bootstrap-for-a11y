import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Status, StatusBadgeComponent } from '../status-badge/status-badge';

@Component({
  selector: 'app-page-header',
  imports: [StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="d-flex flex-wrap align-items-center gap-3">
      <h1 class="mb-0 text-break">{{ heading() }}</h1>
      @if (status(); as status) {
        <app-status-badge [status]="status" />
      }
    </div>
  `,
})
export class PageHeaderComponent {
  readonly heading = input.required<string>();
  readonly status = input<Status>();
}
