import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_NAME } from '../../site-title-strategy';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="navbar border-bottom bg-body px-3 px-md-4 py-2">
      <div class="d-flex align-items-center gap-2 flex-grow-1">
        <a
          routerLink="/"
          class="navbar-brand d-inline-flex align-items-center gap-2 fw-bold me-auto py-0"
        >
          <span
            class="d-inline-flex align-items-center justify-content-center rounded-2 bg-primary text-white small fw-bold p-2"
            aria-hidden="true"
            >a11y</span
          >
          {{ siteName }}
        </a>
      </div>
    </header>
  `,
})
export class HeaderComponent {
  protected readonly siteName = SITE_NAME;
}
