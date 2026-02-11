import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListadoNotificacionComponent } from './listado-notificacion/listado-notificacion.component';
import { CreateNotificacionComponent } from './create-notificacion/create-notificacion.component';
import { DetalleTrazabilidadComponent } from './detalle-trazabilidad/detalle-trazabilidad.component';
import { DetalleSeguimientoComponent } from './detalle-seguimiento/detalle-seguimiento.component';

const routes: Routes = [
	{
		path: '',
		component: ListadoNotificacionComponent,
	},
    {
		path: 'create-notificacion',
		component: CreateNotificacionComponent
	},
    {
		path: 'detalle-trazabilidad',
		component: DetalleTrazabilidadComponent
	},
    {
		path: 'detalle-seguimiento',
		component: DetalleSeguimientoComponent
	}
];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule]
})
export class NotificacionRoutingModule { }