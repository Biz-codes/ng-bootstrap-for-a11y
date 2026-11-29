import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { NavItem } from '../../nav-data';
import { TutorialLayoutComponent } from '../../shared/components/tutorial-layout/tutorial-layout';
import { TutorialSectionComponent } from '../../shared/components/tutorial-section/tutorial-section';
import { tutorialLinks } from '../tutorial-links';
import { TutorialOutline } from './outlines';

@Component({
  selector: 'app-outline-tutorial',
  imports: [TutorialLayoutComponent, TutorialSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-tutorial-layout
      [title]="navItem().title"
      [status]="navItem().status"
      [previous]="links().previous"
      [next]="links().next"
    >
      <div class="d-flex flex-column gap-3">
        <p class="small text-body-secondary mb-0">
          [X] min · Tested with Angular [version] and ng-bootstrap [version]
        </p>
        <p class="lead mb-0">{{ outline().intro }}</p>
      </div>
      @for (section of outline().sections; track section.id; let index = $index) {
        <app-tutorial-section
          [id]="section.id"
          [heading]="'[Heading: ' + section.topic + ']'"
          [number]="index + 1"
        >
          <p class="mb-0">{{ outline().body }}</p>
        </app-tutorial-section>
      }
    </app-tutorial-layout>
  `,
})
export class OutlineTutorialComponent {
  readonly navItem = input.required<NavItem>();
  readonly outline = input.required<TutorialOutline>();

  protected readonly links = computed(() => tutorialLinks(this.navItem().path));
}
