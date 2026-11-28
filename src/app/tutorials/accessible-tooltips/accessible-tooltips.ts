import { NgComponentOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { adjacentNavItems, NavItem } from '../../nav-data';
import { TicketComponent } from '../../shared/components/ticket/ticket';
import {
  TutorialLayoutComponent,
  TutorialLink,
} from '../../shared/components/tutorial-layout/tutorial-layout';
import { TutorialSectionComponent } from '../../shared/components/tutorial-section/tutorial-section';
import { WorkingExampleComponent } from '../../shared/components/working-example/working-example';
import { TUTORIAL_SECTIONS } from '../tutorial-sections';
import { SOURCES as BEFORE_SOURCES } from './examples/before/sources.generated';
import { ToolbarComponent as BeforeToolbarComponent } from './examples/before/toolbar';
import { CRITERIA, NGB_LINKS, WCAG_LINKS } from './ticket';

function toLink(item: NavItem | undefined): TutorialLink | undefined {
  return item && { title: item.title, link: `/${item.path}` };
}

@Component({
  selector: 'app-accessible-tooltips',
  imports: [
    NgComponentOutlet,
    TicketComponent,
    TutorialLayoutComponent,
    TutorialSectionComponent,
    WorkingExampleComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './accessible-tooltips.html',
})
export class AccessibleTooltipsComponent {
  readonly navItem = input.required<NavItem>();

  protected readonly sections = TUTORIAL_SECTIONS;
  protected readonly criteria = CRITERIA;
  protected readonly ngbLinks = NGB_LINKS;
  protected readonly wcagLinks = WCAG_LINKS;
  protected readonly beforeToolbar = BeforeToolbarComponent;
  protected readonly beforeSources = BEFORE_SOURCES;
  protected readonly previous = computed(() =>
    toLink(adjacentNavItems(this.navItem().path).previous),
  );
  protected readonly next = computed(() => toLink(adjacentNavItems(this.navItem().path).next));
}
