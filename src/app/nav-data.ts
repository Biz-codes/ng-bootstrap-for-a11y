import { Status } from './shared/components/status-badge/status-badge';

export interface NavItem {
  title: string;
  path: string;
  status?: Status;
}

export interface NavGroup {
  label: string;
  items: readonly NavItem[];
}

export const NAV_GROUPS: readonly NavGroup[] = [
  {
    label: 'Overview',
    items: [
      { title: 'Home', path: '', status: 'coming-soon' },
      { title: 'About this project', path: 'about', status: 'coming-soon' },
      { title: 'How tutorials work', path: 'how-tutorials-work', status: 'coming-soon' },
      { title: 'Writing conventions', path: 'writing-conventions', status: 'coming-soon' },
    ],
  },
  {
    label: 'Foundations',
    items: [
      {
        title: 'Set up Bootstrap and ng-bootstrap',
        path: 'foundations/setup',
        status: 'coming-soon',
      },
      { title: 'Automated testing', path: 'foundations/automated-testing', status: 'coming-soon' },
      { title: 'Manual a11y testing', path: 'foundations/manual-testing', status: 'coming-soon' },
    ],
  },
  {
    label: 'Refactors',
    items: [
      {
        title: 'Accessible tooltips for icon-only buttons',
        path: 'refactors/accessible-tooltips',
        status: 'under-construction',
      },
    ],
  },
];

export const NAV_ITEMS: readonly NavItem[] = NAV_GROUPS.flatMap((group) => group.items);

export function findNavItem(path: string): NavItem | undefined {
  return NAV_ITEMS.find((item) => item.path === path);
}

export function adjacentNavItems(path: string): { previous?: NavItem; next?: NavItem } {
  const index = NAV_ITEMS.findIndex((item) => item.path === path);
  if (index === -1) {
    return {};
  }
  return { previous: NAV_ITEMS[index - 1], next: NAV_ITEMS[index + 1] };
}
