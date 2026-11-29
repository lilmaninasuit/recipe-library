import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'recipe/:id',
    loadComponent: () =>
      import('./recipe-detail/recipe-detail.page').then((m) => m.RecipeDetailPage),
  },
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
  {
    path: 'discover',
    loadComponent: () => import('./discover/discover.page').then((m) => m.DiscoverPage),
  },
];