import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListadoConciliacionComponent } from './listado-conciliacion/listado-conciliacion.component';
import { CreateConciliacionComponent } from './create-conciliacion/create-conciliacion.component';
import { CreateAudienciaComponent } from './create-audiencia/create-audiencia.component';
import { CreateSesionComponent } from './create-sesion/create-sesion.component';
import { DetalleSesionesComponent } from './detalle-sesiones/detalle-sesiones.component';
import { DetalleconSeguimientoComponent } from './detallecon-seguimiento/detallecon-seguimiento.component';
 
const routes: Routes = [
	{
		path: '',
		component: ListadoConciliacionComponent,
	},
    {
		path: 'create-conciliacion',
		component: CreateConciliacionComponent
	},
	{
		path: 'detalle-seguimiento',
		component: DetalleconSeguimientoComponent
	},
	{
		path: 'create-audiencia',
		component: CreateAudienciaComponent
	},
	{
		path: 'create-sesion',
		component: CreateSesionComponent
	},	
	{
		path: 'detalle-sesiones',
		component: DetalleSesionesComponent
	}
 
];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule]
})
export class ConciliacionRoutingModule { }