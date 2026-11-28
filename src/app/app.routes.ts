import { Routes } from '@angular/router';
import { NAV_ITEMS } from './nav-data';

const pageRoutes: Routes = NAV_ITEMS.map((item) => ({
  path: item.path,
  pathMatch: 'full',
  title: item.title,
  data: { navItem: item },
  loadComponent: () =>
    import('./pages/page-placeholder/page-placeholder').then((m) => m.PagePlaceholderComponent),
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
