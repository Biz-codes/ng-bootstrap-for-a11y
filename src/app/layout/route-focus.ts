import { DestroyRef, Injectable, Injector, afterNextRender, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { MainFocusService } from './main-focus';

@Injectable({ providedIn: 'root' })
export class RouteFocusService {
  private readonly router = inject(Router);
  private readonly injector = inject(Injector);
  private readonly mainFocus = inject(MainFocusService);
  private readonly destroyRef = inject(DestroyRef);
  private previousPath: string | undefined;
  private started = false;

  start(): void {
    if (this.started) {
      return;
    }
    this.started = true;
    const subscription = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => this.onNavigationEnd(event));
    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }

  private onNavigationEnd(event: NavigationEnd): void {
    const tree = this.router.parseUrl(event.urlAfterRedirects);
    const fragment = tree.fragment;
    tree.fragment = null;
    const path = this.router.serializeUrl(tree);
    const isFirstNavigation = this.previousPath === undefined;
    const pathChanged = path !== this.previousPath;
    this.previousPath = path;

    if (isFirstNavigation) {
      return;
    }

    afterNextRender(
      () => {
        if (fragment && this.mainFocus.focusFragment(fragment, { preventScroll: true })) {
          return;
        }
        if (pathChanged) {
          this.mainFocus.focusMain({ preventScroll: true });
        }
      },
      { injector: this.injector },
    );
  }
}
