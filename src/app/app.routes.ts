import { Type } from '@angular/core';
import { Routes } from '@angular/router';
import { NAV_ITEMS } from './nav-data';
import { MANUAL_TESTING_OUTLINE, SETUP_OUTLINE } from './tutorials/outline-tutorial/outlines';

const outlineTutorial = () =>
  import('./tutorials/outline-tutorial/outline-tutorial').then((m) => m.OutlineTutorialComponent);

const pageData: Partial<Record<string, Record<string, unknown>>> = {
  'foundations/setup': { outline: SETUP_OUTLINE },
  'foundations/manual-testing': { outline: MANUAL_TESTING_OUTLINE },
};

const pageComponents: Partial<Record<string, () => Promise<Type<unknown>>>> = {
  '': () => import('./pages/home/home').then((m) => m.HomeComponent),
  about: () => import('./pages/about/about').then((m) => m.AboutComponent),
  'how-tutorials-work': () =>
    import('./pages/how-tutorials-work/how-tutorials-work').then(
      (m) => m.HowTutorialsWorkComponent,
    ),
  'writing-conventions': () =>
    import('./pages/writing-conventions/writing-conventions').then(
      (m) => m.WritingConventionsComponent,
    ),
  'foundations/setup': outlineTutorial,
  'foundations/automated-testing': () =>
    import('./pages/automated-testing/automated-testing').then((m) => m.AutomatedTestingComponent),
  'foundations/manual-testing': outlineTutorial,
  'refactors/accessible-tooltips': () =>
    import('./tutorials/accessible-tooltips/accessible-tooltips').then(
      (m) => m.AccessibleTooltipsComponent,
    ),
};

const placeholder = () =>
  import('./pages/page-placeholder/page-placeholder').then((m) => m.PagePlaceholderComponent);

const pageRoutes: Routes = NAV_ITEMS.map((item) => ({
  path: item.path,
  pathMatch: 'full',
  title: item.title,
  data: { navItem: item, ...pageData[item.path] },
  loadComponent: pageComponents[item.path] ?? placeholder,
}));

const devRoutes: Routes =
  typeof ngDevMode === 'undefined' || ngDevMode
    ? [
        {
          path: 'dev/components',
          title: 'Component demo',
          loadComponent: () =>
            import('./dev/component-demo/component-demo').then((m) => m.ComponentDemoComponent),
        },
      ]
    : [];

const notFoundRoute: Routes = [
  {
    path: '**',
    title: 'Page not found',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFoundComponent),
  },
];

export const routes: Routes = [...pageRoutes, ...devRoutes, ...notFoundRoute];
