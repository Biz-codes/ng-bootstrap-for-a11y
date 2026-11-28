import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { adjacentNavItems, NavItem } from '../../nav-data';
import {
  TutorialLayoutComponent,
  TutorialLink,
} from '../../shared/components/tutorial-layout/tutorial-layout';
import { TutorialSectionComponent } from '../../shared/components/tutorial-section/tutorial-section';
import { TUTORIAL_SECTIONS } from '../tutorial-sections';

function toLink(item: NavItem | undefined): TutorialLink | undefined {
  return item && { title: item.title, link: `/${item.path}` };
}

@Component({
  selector: 'app-accessible-tooltips',
  imports: [TutorialLayoutComponent, TutorialSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './accessible-tooltips.html',
})
export class AccessibleTooltipsComponent {
  readonly navItem = input.required<NavItem>();

  protected readonly sections = TUTORIAL_SECTIONS;
  protected readonly previous = computed(() =>
    toLink(adjacentNavItems(this.navItem().path).previous),
  );
  protected readonly next = computed(() => toLink(adjacentNavItems(this.navItem().path).next));
}
