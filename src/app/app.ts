import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './layout/footer/footer';
import { HeaderComponent } from './layout/header/header';
import { MAIN_ID, MainFocusService } from './layout/main-focus';
import { RouteFocusService } from './layout/route-focus';
import { SideNavComponent } from './layout/side-nav/side-nav';

@Component({
  selector: 'app-root',
  imports: [FooterComponent, HeaderComponent, RouterOutlet, SideNavComponent],
  templateUrl: './app.html',
  host: { class: 'd-flex flex-column min-vh-100' },
})
export class App {
  protected readonly mainId = MAIN_ID;
  private readonly mainFocus = inject(MainFocusService);

  constructor() {
    inject(RouteFocusService).start();
  }

  protected skipToMain(event: Event): void {
    if (this.mainFocus.focusMain()) {
      event.preventDefault();
    }
  }
}
