
import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  {
    path: 'dashboard', //  layout principal
    component: DashboardComponent,
    canActivate: [AuthGuard],
        data: { roles: ['COMISIONADO', 'ESPECIALISTA', 'EXTERNO', 'ADMINISTRADOR'] }, // 👈 agregamos aquí también
    children: [
      {
        path: 'usuarios',
        loadComponent: () =>
          import('./admin/usuarios/usuarios.component').then(m => m.UsuariosComponent),
          data: { roles: ['COMISIONADO', 'ADMINISTRADOR'] } 

      },
      {
        path: 'roles',
        loadComponent: () =>
          import('./admin/roles/roles.component').then(m => m.RolesComponent),
        //data: { roles: ['ESPECIALISTA'] }
        data: { roles: ['ESPECIALISTA', 'ADMINISTRADOR'] } 

      },
        {
        path: 'monitoreo',
        loadComponent: () =>
          import('./admin/monitoreo/monitoreo.component').then(m => m.ResumenRegionComponent),
       // data: { roles: ['ESPECIALISTA'] }
        data: { roles: ['ESPECIALISTA', 'ADMINISTRADOR'] }

      },
        {
        path: 'seccion1-listado',
        loadComponent: () =>
          import('./admin/seccion1-listado/seccion1-listado.component').then(m => m.Seccion1ListadoComponent),
        data: { roles: ['ESPECIALISTA', 'ADMINISTRADOR'] }

      }, 
      {
        path: 'reportes',
        loadComponent: () => import('./admin/ficha/reportes/reportes1.component').then(m => m.ReporteEstadisticoComponent)
      },
      {
        path: 'ficha',
        loadComponent: () =>
          import('./admin/ficha/ficha.component').then(m => m.FichaComponent),
       // data: { roles: ['COMISIONADO', 'ESPECIALISTA'] }
          data: { roles: ['COMISIONADO', 'ESPECIALISTA', 'ADMINISTRADOR'] }
      },
      {
        path: 'registrar-ficha',
        loadComponent: () =>
          import('./admin/ficha/registrar-ficha/registrar-ficha.component').then(m => m.RegistrarFichaComponent),
        //data: { roles: ['COMISIONADO', 'ESPECIALISTA', 'EXTERNO'] }
        data: { roles: ['COMISIONADO', 'ESPECIALISTA', 'EXTERNO', 'ADMINISTRADOR'] }

      },
      { path: '', redirectTo: 'usuarios', pathMatch: 'full' }
    ]
  },
  {
    path: 'unauthorized',
    loadComponent: () =>
      import('./unauthorized/unauthorized.component').then(m => m.UnauthorizedComponent)
  },
  { path: '**', redirectTo: '' }
];
