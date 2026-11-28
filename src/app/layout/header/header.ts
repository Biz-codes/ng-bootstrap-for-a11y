import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  TemplateRef,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationStart, Router, RouterLink } from '@angular/router';
import { NgbOffcanvas, NgbOffcanvasRef, NgbTooltip } from '@ng-bootstrap/ng-bootstrap';
import { filter } from 'rxjs';
import { SITE_NAME } from '../../site-title-strategy';
import { MainFocusService } from '../main-focus';
import { SideNavComponent } from '../side-nav/side-nav';

export const SOURCE_URL = 'https://github.com/Biz-codes/ng-bootstrap-for-a11y';

let nextId = 0;

@Component({
  selector: 'app-header',
  imports: [NgbTooltip, RouterLink, SideNavComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.html',
})
export class HeaderComponent {
  protected readonly siteName = SITE_NAME;
  protected readonly sourceUrl = SOURCE_URL;
  protected readonly navTitleId = `site-nav-panel-title-${nextId++}`;
  protected readonly navOpen = signal(false);

  private readonly offcanvas = inject(NgbOffcanvas);
  private readonly mainFocus = inject(MainFocusService);
  private panelRef: NgbOffcanvasRef | undefined;
  private closingForNavigation = false;

  constructor() {
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationStart),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe(() => this.closeForNavigation());
  }

  protected openNav(content: TemplateRef<unknown>): void {
    if (this.panelRef) {
      return;
    }
    const ref = this.offcanvas.open(content, {
      ariaLabelledBy: this.navTitleId,
      position: 'start',
      panelClass: 'bg-body-tertiary',
    });
    this.panelRef = ref;
    this.navOpen.set(true);
    ref.hidden.subscribe(() => {
      this.panelRef = undefined;
      this.navOpen.set(false);
      if (this.closingForNavigation) {
        this.closingForNavigation = false;
        setTimeout(() => this.mainFocus.focusMain());
      }
    });
  }

  protected closeForNavigation(): void {
    if (!this.panelRef || this.closingForNavigation) {
      return;
    }
    this.closingForNavigation = true;
    this.panelRef.close();
  }
}
