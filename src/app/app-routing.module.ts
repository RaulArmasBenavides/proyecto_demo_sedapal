import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { AuthGuardInsideService } from './core/interceptors/auth-guard-inside.service';
import { AuthorizationGuard } from './core/model/auth/auth.guard';
const routes: Routes = [
  { path: '', redirectTo: '/iniciar-sesion', pathMatch: 'full' },
  {
    path: 'iniciar-sesion',
    component: LoginComponent,
    canActivate: [AuthGuardInsideService],
    children: [
      { path: '', component: LoginComponent },
    ]
  },
  {
    path: 'inicio',
    loadChildren: './pages/inicio/inicio.module#InicioModule',
    canActivate: [AuthorizationGuard],
    data: { requiredPermissions: ['/inicio'] } // Define los permisos necesarios para esta ruta
  },
  {
    path: 'notificaciones',
    loadChildren: './pages/notificaciones/notificaciones.module#NotificacionesModule',
    canActivate: [AuthorizationGuard],
    data: { requiredPermissions: ['/notificaciones'] }
  },
  {
    path: 'arbitrajes',
    loadChildren: './pages/arbitrajes/arbitrajes.module#ArbitrajesModule',
    canActivate: [AuthorizationGuard],
    data: { requiredPermissions: ['/arbitrajes'] }
  },
  {
    path: 'mantenimiento',
    loadChildren: './pages/mantenimiento/mantenimiento.module#MantenimientoModule',
    canActivate: [AuthorizationGuard],
    data: { requiredPermissions: ['/mantenimiento'] }
  },
  {
    path: 'conciliacion',
    loadChildren: './pages/conciliacion/conciliacion.module#ConciliacionModule',
    canActivate: [AuthorizationGuard],
    data: { requiredPermissions: ['/conciliacion'] }
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
