import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NAV_GROUPS } from '../../nav-data';

let nextId = 0;

@Component({
  selector: 'app-side-nav',
  imports: [RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav aria-label="Site" class="d-flex flex-column gap-4 px-3 py-4">
      @for (group of groups; track group.label; let groupIndex = $index) {
        <div>
          <p
            [id]="groupId(groupIndex)"
            class="mb-2 ms-3 small fw-bold text-uppercase text-body-secondary"
          >
            {{ group.label }}
          </p>
          <ul class="nav nav-pills flex-column gap-1" [attr.aria-labelledby]="groupId(groupIndex)">
            @for (item of group.items; track item.path) {
              <li class="nav-item">
                <a
                  class="nav-link small lh-lg py-2 px-3"
                  [routerLink]="'/' + item.path"
                  routerLinkActive="active fw-semibold"
                  ariaCurrentWhenActive="page"
                  [routerLinkActiveOptions]="{ exact: true }"
                  #active="routerLinkActive"
                  [class.text-body]="!active.isActive"
                  (click)="navigate.emit()"
                  >{{ item.title }}</a
                >
              </li>
            }
          </ul>
        </div>
      }
    </nav>
  `,
})
export class SideNavComponent {
  readonly navigate = output();

  protected readonly groups = NAV_GROUPS;
  private readonly idPrefix = `side-nav-${nextId++}`;

  protected groupId(index: number): string {
    return `${this.idPrefix}-group-${index}`;
  }
}
