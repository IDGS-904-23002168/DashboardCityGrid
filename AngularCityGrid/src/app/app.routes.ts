import { Routes } from '@angular/router';
import { LayoutPrincipalComponent } from './layout/layout-principal/layout-principal.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/pages/login-page.component').then(m => m.LoginPageComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/pages/register-page.component').then(m => m.RegisterPageComponent)
  },
  {
    path: '',
    component: LayoutPrincipalComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/pages/dashboard-principal/dashboard-principal.component').then(m => m.DashboardPrincipalComponent)
      },
      {
        path: 'residuos',
        loadComponent: () => import('./features/residuos/pages/residuos-page/residuos-page.component').then(m => m.ResiduosPageComponent)
      },
      {
        path: 'alumbrado',
        loadComponent: () => import('./features/alumbrado/pages/alumbrado-page/alumbrado-page.component').then(m => m.AlumbradoPageComponent)
      },
      {
        path: 'agua',
        loadComponent: () => import('./features/agua/pages/agua-page/agua-page.component').then(m => m.AguaPageComponent)
      },
      {
        path: 'alertas',
        loadComponent: () => import('./features/alertas/pages/alertas-page/alertas-page.component').then(m => m.AlertasPageComponent)
      },
      {
        path: 'mantenimiento',
        loadComponent: () => import('./features/mantenimiento/pages/mantenimiento-page/mantenimiento-page.component').then(m => m.MantenimientoPageComponent)
      },
      {
        path: 'graficas',
        loadComponent: () => import('./features/graficas/pages/graficas-page/graficas-page.component').then(m => m.GraficasPageComponent)
      },
      {
        path: 'dispositivos',
        loadComponent: () => import('./features/dispositivos/pages/dispositivos-page/dispositivos-page.component').then(m => m.DispositivosPageComponent)
      },
      {
        path: 'usuarios',
        loadComponent: () => import('./features/usuarios/pages/usuarios-page/usuarios-page.component').then(m => m.UsuariosPageComponent)
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];

