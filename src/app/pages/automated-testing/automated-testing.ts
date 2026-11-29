import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NavItem } from '../../nav-data';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header';

@Component({
  selector: 'app-automated-testing',
  imports: [PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="d-flex flex-column gap-4">
      <app-page-header [heading]="navItem().title" [status]="navItem().status" />
      <p class="mb-0">[Intro: what automated accessibility tests catch, and what they miss]</p>
      @for (topic of topics; track topic) {
        <section class="d-flex flex-column gap-3">
          <h2 class="mb-0">[Heading: {{ topic }}]</h2>
          <p class="mb-0">[What it checks, how to set it up, and how to run it]</p>
        </section>
      }
    </div>
  `,
})
export class AutomatedTestingComponent {
  readonly navItem = input.required<NavItem>();

  protected readonly topics = [
    'template linting with angular-eslint',
    'unit tests with axe-core',
    'browser tests with Playwright and axe',
    'running the tests on every commit and pull request',
  ];
}
