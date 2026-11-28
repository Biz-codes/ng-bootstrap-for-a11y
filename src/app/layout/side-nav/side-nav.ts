import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NAV_GROUPS } from '../../nav-data';

let nextId = 0;

@Component({
  selector: 'app-side-nav',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav aria-label="Site" class="d-flex flex-column gap-4 px-3 py-4">
      @for (group of groups; track group.label; let groupIndex = $index) {
        <div>
          <p
            [id]="groupId(groupIndex)"
            class="mb-2 ms-2 small fw-bold text-uppercase text-body-secondary"
          >
            {{ group.label }}
          </p>
          <ul class="list-unstyled mb-0" [attr.aria-labelledby]="groupId(groupIndex)">
            @for (item of group.items; track item.path) {
              <li>
                <a [routerLink]="'/' + item.path">{{ item.title }}</a>
              </li>
            }
          </ul>
        </div>
      }
    </nav>
  `,
})
export class SideNavComponent {
  protected readonly groups = NAV_GROUPS;
  private readonly idPrefix = `side-nav-${nextId++}`;

  protected groupId(index: number): string {
    return `${this.idPrefix}-group-${index}`;
  }
}
