import { NgComponentOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { adjacentNavItems, NavItem } from '../../nav-data';
import { CalloutComponent } from '../../shared/components/callout/callout';
import { CodeFile, CodeViewerComponent } from '../../shared/components/code-viewer/code-viewer';
import { ResultsTableComponent } from '../../shared/components/results-table/results-table';
import { ScreenshotComponent } from '../../shared/components/screenshot/screenshot';
import { TicketComponent } from '../../shared/components/ticket/ticket';
import {
  TutorialLayoutComponent,
  TutorialLink,
} from '../../shared/components/tutorial-layout/tutorial-layout';
import { TutorialSectionComponent } from '../../shared/components/tutorial-section/tutorial-section';
import { VideoComponent } from '../../shared/components/video/video';
import { WatchOutComponent } from '../../shared/components/watch-out/watch-out';
import { WorkingExampleComponent } from '../../shared/components/working-example/working-example';
import { TUTORIAL_SECTIONS } from '../tutorial-sections';
import { SOURCES as AFTER_SOURCES } from './examples/after/sources.generated';
import { ToolbarComponent as AfterToolbarComponent } from './examples/after/toolbar';
import { SOURCES as BEFORE_SOURCES } from './examples/before/sources.generated';
import { ToolbarComponent as BeforeToolbarComponent } from './examples/before/toolbar';
import { REFACTOR_STEPS, SCREENSHOT_CALLOUTS } from './refactor-steps';
import { AFTER_HEADERS, AFTER_RESULTS, BEFORE_HEADERS, BEFORE_RESULTS } from './results';
import { CRITERIA, NGB_LINKS, WCAG_LINKS } from './ticket';

function isSpec(file: CodeFile): boolean {
  return file.name.endsWith('.spec.ts');
}

function testNamesIn(code: string): string[] {
  return [...code.matchAll(/\bit\('((?:[^'\\]|\\.)*)'/g)].map((match) => match[1]);
}

function toLink(item: NavItem | undefined): TutorialLink | undefined {
  return item && { title: item.title, link: `/${item.path}` };
}

@Component({
  selector: 'app-accessible-tooltips',
  imports: [
    CalloutComponent,
    CodeViewerComponent,
    NgComponentOutlet,
    ResultsTableComponent,
    ScreenshotComponent,
    TicketComponent,
    TutorialLayoutComponent,
    TutorialSectionComponent,
    VideoComponent,
    WatchOutComponent,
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
  protected readonly beforeHeaders = BEFORE_HEADERS;
  protected readonly beforeResults = BEFORE_RESULTS;
  protected readonly steps = REFACTOR_STEPS;
  protected readonly afterToolbar = AfterToolbarComponent;
  protected readonly afterFiles = AFTER_SOURCES.filter((file) => !isSpec(file));
  protected readonly afterSpecs = AFTER_SOURCES.filter(isSpec);
  protected readonly testNames = this.afterSpecs.flatMap((file) => testNamesIn(file.code));
  protected readonly testsCaptionId = 'accessible-tooltips-tests-caption';
  protected readonly afterHeaders = AFTER_HEADERS;
  protected readonly afterResults = AFTER_RESULTS;
  protected readonly screenshotCallouts = SCREENSHOT_CALLOUTS;
  protected readonly previous = computed(() =>
    toLink(adjacentNavItems(this.navItem().path).previous),
  );
  protected readonly next = computed(() => toLink(adjacentNavItems(this.navItem().path).next));
}
