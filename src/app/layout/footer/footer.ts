import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="border-top py-4 small text-body-secondary">
      <ul class="list-unstyled d-flex flex-wrap gap-3 mb-0">
        <li>[Author name]</li>
        <li>[Portfolio link]</li>
        <li>[Last updated: date]</li>
      </ul>
    </footer>
  `,
})
export class FooterComponent {}
