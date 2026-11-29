import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NavItem } from '../../nav-data';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header';

@Component({
  selector: 'app-about',
  imports: [PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="d-flex flex-column gap-4">
      <app-page-header [heading]="navItem().title" [status]="navItem().status" />
      <p class="mb-0">[The problem: why custom-built UI often has accessibility gaps]</p>
      <p class="mb-0">
        [The approach: refactor existing code to use ng-bootstrap, then test before and after]
      </p>
      <p class="mb-0">[Scope: what the series covers and what it leaves out]</p>
    </div>
  `,
})
export class AboutComponent {
  readonly navItem = input.required<NavItem>();
}
