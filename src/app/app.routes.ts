import { Type } from '@angular/core';
import { Routes } from '@angular/router';
import { NAV_ITEMS } from './nav-data';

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
  'foundations/automated-testing': () =>
    import('./pages/automated-testing/automated-testing').then((m) => m.AutomatedTestingComponent),
  'foundations/manual-testing': () =>
    import('./pages/manual-testing/manual-testing').then((m) => m.ManualTestingComponent),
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
  data: { navItem: item },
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
