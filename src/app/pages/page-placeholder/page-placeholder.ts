import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NavItem } from '../../nav-data';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header';

@Component({
  selector: 'app-page-placeholder',
  imports: [PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<app-page-header [heading]="navItem().title" [status]="navItem().status" />`,
})
export class PagePlaceholderComponent {
  readonly navItem = input.required<NavItem>();
}
