import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NavItem } from '../../nav-data';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header';

@Component({
  selector: 'app-writing-conventions',
  imports: [PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="d-flex flex-column gap-4">
      <app-page-header [heading]="navItem().title" [status]="navItem().status" />
      <p class="mb-0">
        [Intro: the base style guide, and that this page lists only the exceptions]
      </p>
      @for (topic of topics; track topic) {
        <section class="d-flex flex-column gap-3">
          <h2 class="mb-0">[Heading: {{ topic }}]</h2>
          <p class="mb-0">[Conventions for {{ topic }}]</p>
        </section>
      }
    </div>
  `,
})
export class WritingConventionsComponent {
  readonly navItem = input.required<NavItem>();

  protected readonly topics = [
    'voice and tone',
    'headings and titles',
    'steps',
    'code',
    'screenshots and video',
    'links and references',
    'UI and terminology',
    'accessibility of the docs',
  ];
}
