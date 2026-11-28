import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { adjacentNavItems, NavItem } from '../../nav-data';
import { TicketComponent } from '../../shared/components/ticket/ticket';
import {
  TutorialLayoutComponent,
  TutorialLink,
} from '../../shared/components/tutorial-layout/tutorial-layout';
import { TutorialSectionComponent } from '../../shared/components/tutorial-section/tutorial-section';
import { TUTORIAL_SECTIONS } from '../tutorial-sections';
import { CRITERIA, NGB_LINKS, WCAG_LINKS } from './ticket';

function toLink(item: NavItem | undefined): TutorialLink | undefined {
  return item && { title: item.title, link: `/${item.path}` };
}

@Component({
  selector: 'app-accessible-tooltips',
  imports: [TicketComponent, TutorialLayoutComponent, TutorialSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './accessible-tooltips.html',
})
export class AccessibleTooltipsComponent {
  readonly navItem = input.required<NavItem>();

  protected readonly sections = TUTORIAL_SECTIONS;
  protected readonly criteria = CRITERIA;
  protected readonly ngbLinks = NGB_LINKS;
  protected readonly wcagLinks = WCAG_LINKS;
  protected readonly previous = computed(() =>
    toLink(adjacentNavItems(this.navItem().path).previous),
  );
  protected readonly next = computed(() => toLink(adjacentNavItems(this.navItem().path).next));
}
