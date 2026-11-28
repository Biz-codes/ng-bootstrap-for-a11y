import { adjacentNavItems, findNavItem, NAV_GROUPS, NAV_ITEMS } from './nav-data';

describe('nav data', () => {
  it('has the Overview, Foundations, and Refactors groups in order', () => {
    expect(NAV_GROUPS.map((group) => group.label)).toEqual([
      'Overview',
      'Foundations',
      'Refactors',
    ]);
  });

  it('starts with Home at the root path', () => {
    expect(NAV_ITEMS[0]).toEqual({ title: 'Home', path: '', status: 'coming-soon' });
  });

  it('flattens every group into NAV_ITEMS in order', () => {
    expect(NAV_ITEMS).toHaveLength(
      NAV_GROUPS.reduce((count, group) => count + group.items.length, 0),
    );
    expect(NAV_ITEMS.at(-1)?.path).toBe('refactors/accessible-tooltips');
  });

  it('uses unique paths and titles', () => {
    expect(new Set(NAV_ITEMS.map((item) => item.path)).size).toBe(NAV_ITEMS.length);
    expect(new Set(NAV_ITEMS.map((item) => item.title)).size).toBe(NAV_ITEMS.length);
  });

  it('uses relative paths with no leading or trailing slash', () => {
    for (const item of NAV_ITEMS) {
      expect(item.path).not.toMatch(/^\/|\/$/);
    }
  });

  it('only uses known statuses', () => {
    for (const item of NAV_ITEMS) {
      expect([undefined, 'coming-soon', 'under-construction']).toContain(item.status);
    }
  });

  describe('findNavItem', () => {
    it('finds an item by path', () => {
      expect(findNavItem('about')?.title).toBe('About this project');
    });

    it('returns undefined for an unknown path', () => {
      expect(findNavItem('missing')).toBeUndefined();
    });
  });

  describe('adjacentNavItems', () => {
    it('returns the items before and after, across groups', () => {
      const { previous, next } = adjacentNavItems('foundations/setup');
      expect(previous?.path).toBe('writing-conventions');
      expect(next?.path).toBe('foundations/automated-testing');
    });

    it('has no previous item for the first page and no next item for the last', () => {
      expect(adjacentNavItems('').previous).toBeUndefined();
      expect(adjacentNavItems('refactors/accessible-tooltips').next).toBeUndefined();
    });

    it('returns nothing for an unknown path', () => {
      expect(adjacentNavItems('missing')).toEqual({});
    });
  });
});
