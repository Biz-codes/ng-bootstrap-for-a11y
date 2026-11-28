import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expectNoAxeViolations } from '../../../testing/axe';
import { FooterComponent } from './footer';

describe('FooterComponent', () => {
  let fixture: ComponentFixture<FooterComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [FooterComponent] }).compileComponents();
    fixture = TestBed.createComponent(FooterComponent);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('is a footer with a top border and small secondary text', () => {
    const footer = element.querySelector('footer')!;
    expect(footer.classList).toContain('border-top');
    expect(footer.classList).toContain('small');
    expect(footer.classList).toContain('text-body-secondary');
  });

  it('holds the owner placeholders as a list', () => {
    const items = Array.from(element.querySelectorAll('footer li')).map((li) =>
      li.textContent?.trim(),
    );
    expect(items).toEqual(['[Author name]', '[Portfolio link]', '[Last updated: date]']);
  });

  it('has no axe violations', async () => {
    await expectNoAxeViolations(element);
  });
});
