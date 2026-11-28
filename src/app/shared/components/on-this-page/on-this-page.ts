import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  afterRenderEffect,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap';

export interface PageSection {
  id: string;
  heading: string;
}

let nextId = 0;

@Component({
  selector: 'app-on-this-page',
  imports: [NgbCollapse, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './on-this-page.html',
})
export class OnThisPageComponent {
  readonly sections = input.required<readonly PageSection[]>();

  protected readonly collapsed = signal(true);
  protected readonly activeId = signal<string | undefined>(undefined);
  protected readonly labelId = `on-this-page-label-${nextId}`;
  protected readonly listId = `on-this-page-list-${nextId++}`;

  private readonly document = inject(DOCUMENT);

  constructor() {
    afterRenderEffect((onCleanup) => {
      const ids = this.sections().map((section) => section.id);
      const Observer = this.document.defaultView?.IntersectionObserver;
      if (!Observer || !ids.length) {
        return;
      }
      const visible = new Set<string>();
      const observer = new Observer(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              visible.add(entry.target.id);
            } else {
              visible.delete(entry.target.id);
            }
          }
          const first = ids.find((id) => visible.has(id));
          if (first) {
            this.activeId.set(first);
          }
        },
        { rootMargin: '0px 0px -60% 0px' },
      );
      for (const id of ids) {
        const element = this.document.getElementById(id);
        if (element) {
          observer.observe(element);
        }
      }
      onCleanup(() => observer.disconnect());
    });
  }

  protected toggle(): void {
    this.collapsed.update((collapsed) => !collapsed);
  }

  protected choose(id: string): void {
    this.activeId.set(id);
    this.collapsed.set(true);
  }
}
