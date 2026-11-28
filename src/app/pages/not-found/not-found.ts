import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="d-flex flex-column gap-4">
      <h1 class="mb-0">Page not found</h1>
      <p class="mb-0">[Not found message: what happened and what the reader can do next]</p>
      <p class="mb-0"><a routerLink="/">Go to the home page</a></p>
    </div>
  `,
})
export class NotFoundComponent {}
