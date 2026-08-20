import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard',
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/dashboard.page').then((module) => module.DashboardPage),
  },
  {
    path: 'usuarios',
    loadChildren: () =>
      import('@mercadofabio/nx-usuarios-lib').then((module) => module.usuariosRoutes),
  },
  {
    path: 'productos',
    loadChildren: () =>
      import('@mercadofabio/nx-productos-lib').then((module) => module.productosRoutes),
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
