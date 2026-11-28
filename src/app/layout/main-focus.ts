import { DOCUMENT, Injectable, inject } from '@angular/core';

export const MAIN_ID = 'main';

@Injectable({ providedIn: 'root' })
export class MainFocusService {
  private readonly document = inject(DOCUMENT);

  focusMain(): boolean {
    const main = this.document.getElementById(MAIN_ID);
    const target = main?.querySelector<HTMLElement>('h1') ?? main;
    if (!target) {
      return false;
    }
    focusProgrammatically(target);
    return true;
  }
}

export function focusProgrammatically(target: HTMLElement): void {
  if (!target.hasAttribute('tabindex')) {
    target.setAttribute('tabindex', '-1');
  }
  target.focus();
}
