import { DOCUMENT, Injectable, inject } from '@angular/core';

export const MAIN_ID = 'main';

const HEADING_SELECTOR = 'h1, h2, h3, h4, h5, h6';

@Injectable({ providedIn: 'root' })
export class MainFocusService {
  private readonly document = inject(DOCUMENT);

  focusMain(options?: FocusOptions): boolean {
    const main = this.document.getElementById(MAIN_ID);
    const target = main?.querySelector<HTMLElement>('h1') ?? main;
    if (!target) {
      return false;
    }
    focusProgrammatically(target, options);
    return true;
  }

  focusFragment(fragment: string, options?: FocusOptions): boolean {
    const element = this.document.getElementById(fragment);
    if (!element) {
      return false;
    }
    const target = element.matches(HEADING_SELECTOR)
      ? element
      : (element.querySelector<HTMLElement>(HEADING_SELECTOR) ?? element);
    focusProgrammatically(target, options);
    return true;
  }
}

export function focusProgrammatically(target: HTMLElement, options?: FocusOptions): void {
  if (!target.hasAttribute('tabindex') && !isNativelyFocusable(target)) {
    target.setAttribute('tabindex', '-1');
  }
  target.focus(options);
}

function isNativelyFocusable(element: HTMLElement): boolean {
  return element.matches('a[href], button, input, select, textarea, [contenteditable]');
}
