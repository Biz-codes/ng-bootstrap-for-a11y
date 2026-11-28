import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, TitleStrategy, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app/app.routes';
import { SiteTitleStrategy } from '../app/site-title-strategy';

export interface RenderedPage {
  harness: RouterTestingHarness;
  element: HTMLElement;
  component: unknown;
  title: string;
}

export async function renderPage(url: string): Promise<RenderedPage> {
  TestBed.configureTestingModule({
    providers: [
      provideRouter(routes, withComponentInputBinding()),
      { provide: TitleStrategy, useExisting: SiteTitleStrategy },
    ],
  });
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl(url);
  return {
    harness,
    element: harness.routeNativeElement!,
    component: harness.routeDebugElement?.componentInstance,
    title: TestBed.inject(Title).getTitle(),
  };
}

export function textOf(element: Element | null | undefined): string {
  return element?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
}
