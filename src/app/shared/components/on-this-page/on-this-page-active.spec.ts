import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NgbConfig } from '@ng-bootstrap/ng-bootstrap';
import { expectNoAxeViolations } from '../../../../testing/axe';
import { OnThisPageComponent, PageSection } from './on-this-page';

class FakeIntersectionObserver {
  static instances: FakeIntersectionObserver[] = [];
  readonly observed: Element[] = [];
  disconnected = false;

  constructor(
    readonly callback: IntersectionObserverCallback,
    readonly options?: IntersectionObserverInit,
  ) {
    FakeIntersectionObserver.instances.push(this);
  }

  observe(element: Element): void {
    this.observed.push(element);
  }

  disconnect(): void {
    this.disconnected = true;
  }

  unobserve(element: Element): void {
    this.observed.splice(this.observed.indexOf(element), 1);
  }

  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }

  emit(changes: Record<string, boolean>): void {
    const entries = Object.entries(changes).map(
      ([id, isIntersecting]) =>
        ({
          target: document.getElementById(id)!,
          isIntersecting,
        }) as unknown as IntersectionObserverEntry,
    );
    this.callback(entries, this as unknown as IntersectionObserver);
  }

  static latest(): FakeIntersectionObserver {
    return FakeIntersectionObserver.instances.at(-1)!;
  }
}

@Component({
  imports: [OnThisPageComponent],
  template: `
    <app-on-this-page [sections]="sections()" />
    @for (section of sections(); track section.id) {
      <section [id]="section.id">
        <h2>{{ section.heading }}</h2>
      </section>
    }
  `,
})
class HostComponent {
  readonly sections = signal<PageSection[]>([
    { id: 'first', heading: '[Section one]' },
    { id: 'second', heading: '[Section two]' },
    { id: 'third', heading: '[Section three]' },
  ]);
}

describe('OnThisPageComponent active section', () => {
  let fixture: ComponentFixture<HostComponent>;
  let element: HTMLElement;
  let original: typeof IntersectionObserver | undefined;

  const links = () => Array.from(element.querySelectorAll<HTMLAnchorElement>('nav a'));
  const linkFor = (id: string) => links().find((link) => link.getAttribute('href') === `/#${id}`)!;
  const current = () => links().filter((link) => link.getAttribute('aria-current') === 'location');

  async function render(): Promise<void> {
    await fixture.whenStable();
  }

  beforeEach(async () => {
    original = window.IntersectionObserver;
    FakeIntersectionObserver.instances = [];
    window.IntersectionObserver =
      FakeIntersectionObserver as unknown as typeof IntersectionObserver;

    await TestBed.configureTestingModule({
      imports: [HostComponent],
      providers: [provideRouter([])],
    }).compileComponents();
    TestBed.inject(NgbConfig).animation = false;
    fixture = TestBed.createComponent(HostComponent);
    element = fixture.nativeElement;
    await render();
  });

  afterEach(() => {
    if (original) {
      window.IntersectionObserver = original;
    } else {
      delete (window as { IntersectionObserver?: unknown }).IntersectionObserver;
    }
  });

  it('observes every section, watching the top 40% of the viewport', () => {
    const observer = FakeIntersectionObserver.latest();
    expect(observer.observed.map((section) => section.id)).toEqual(['first', 'second', 'third']);
    expect(observer.options?.rootMargin).toBe('0px 0px -60% 0px');
  });

  it('marks no section current before any is in view', () => {
    expect(current()).toEqual([]);
  });

  it('marks the first visible section current with aria-current="location"', async () => {
    FakeIntersectionObserver.latest().emit({ second: true, third: true });
    await render();
    expect(current()).toEqual([linkFor('second')]);
  });

  it('styles the current link with the subtle primary colors', async () => {
    FakeIntersectionObserver.latest().emit({ second: true });
    await render();
    const link = linkFor('second');
    expect(link.classList).toContain('bg-primary-subtle');
    expect(link.classList).toContain('text-primary-emphasis');
    expect(link.classList).toContain('fw-semibold');
    expect(link.classList).not.toContain('text-body');
    expect(linkFor('first').classList).toContain('text-body');
  });

  it('moves the current section as sections scroll in and out', async () => {
    const observer = FakeIntersectionObserver.latest();
    observer.emit({ first: true });
    await render();
    observer.emit({ first: false, second: true });
    await render();
    expect(current()).toEqual([linkFor('second')]);
  });

  it('keeps the last current section while none is in view', async () => {
    const observer = FakeIntersectionObserver.latest();
    observer.emit({ third: true });
    await render();
    observer.emit({ third: false });
    await render();
    expect(current()).toEqual([linkFor('third')]);
  });

  it('marks a section current as soon as its link is chosen', async () => {
    linkFor('third').click();
    await render();
    expect(current()).toEqual([linkFor('third')]);
  });

  it('observes the new sections when the list changes', async () => {
    const first = FakeIntersectionObserver.latest();
    fixture.componentInstance.sections.set([{ id: 'only', heading: '[Only section]' }]);
    await render();
    expect(first.disconnected).toBe(true);
    expect(FakeIntersectionObserver.latest().observed.map((section) => section.id)).toEqual([
      'only',
    ]);
  });

  it('has no axe violations with a current section', async () => {
    FakeIntersectionObserver.latest().emit({ first: true });
    await render();
    await expectNoAxeViolations(element);
  });
});
