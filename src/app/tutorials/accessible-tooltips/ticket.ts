import { TicketCriterion, TicketLink } from '../../shared/components/ticket/ticket';

export const CRITERIA: readonly TicketCriterion[] = [
  { id: 'AC1', text: '[Acceptance criterion]' },
  { id: 'AC2', text: '[Acceptance criterion]' },
  { id: 'AC3', text: '[Acceptance criterion]' },
  { id: 'AC4', text: '[Acceptance criterion]' },
];

export const NGB_LINKS: readonly TicketLink[] = [
  {
    label: 'ng-bootstrap: Tooltip examples',
    href: 'https://ng-bootstrap.github.io/#/components/tooltip/examples',
  },
  {
    label: 'ng-bootstrap: NgbTooltip API',
    href: 'https://ng-bootstrap.github.io/#/components/tooltip/api',
  },
];

export const WCAG_LINKS: readonly TicketLink[] = [
  {
    label: 'WCAG 1.1.1 Non-text Content',
    href: 'https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html',
  },
  {
    label: 'WCAG 1.4.13 Content on Hover or Focus',
    href: 'https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html',
  },
  {
    label: 'WCAG 2.1.1 Keyboard',
    href: 'https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html',
  },
  {
    label: 'WCAG 4.1.2 Name, Role, Value',
    href: 'https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html',
  },
];
