import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NavItem } from '../../nav-data';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header';

@Component({
  selector: 'app-how-tutorials-work',
  imports: [PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="d-flex flex-column gap-4">
      <app-page-header [heading]="navItem().title" [status]="navItem().status" />
      <p class="mb-0">
        [Frame the series: every tutorial is a refactor ticket, worked from start to finish]
      </p>
      <ol class="d-flex flex-column gap-3 mb-0">
        @for (section of sections; track section) {
          <li>
            <span class="fw-semibold">{{ section }}:</span>
            [What this section shows]
          </li>
        }
      </ol>
      <p class="mb-0">[Watch out: what the icon marks, and that selecting it opens a short note]</p>
    </div>
  `,
})
export class HowTutorialsWorkComponent {
  readonly navItem = input.required<NavItem>();

  protected readonly sections = [
    'Ticket',
    'Current implementation',
    'Manual a11y testing (before)',
    'Unboxing',
    'Refactor, step by step',
    'Final implementation',
    'Automated tests',
    'Manual a11y testing (after)',
  ];
}
