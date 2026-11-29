import { adjacentNavItems, NavItem } from '../nav-data';
import { TutorialLink } from '../shared/components/tutorial-layout/tutorial-layout';

function toLink(item: NavItem | undefined): TutorialLink | undefined {
  return item && { title: item.title, link: `/${item.path}` };
}

export function tutorialLinks(path: string): { previous?: TutorialLink; next?: TutorialLink } {
  const { previous, next } = adjacentNavItems(path);
  return { previous: toLink(previous), next: toLink(next) };
}
