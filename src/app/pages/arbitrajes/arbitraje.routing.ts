import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListadoArbitrajeComponent } from './listado-arbitraje/listado-arbitraje.component';
import { DetalleArbitrajeComponent } from './detalle-arbitraje/detalle-arbitraje.component';
import { CreateEtapaComponent } from './create-etapa/create-etapa.component';
import { CreateArbitrajeComponent } from './create-arbitraje/create-arbitraje.component';
 
const routes: Routes = [
	{
		path: '',
		component: ListadoArbitrajeComponent,
	},
	{
		path: 'detalle-arbitraje',
		component: DetalleArbitrajeComponent
	},
	{
		path: 'create-etapa',
		component: CreateEtapaComponent
	},
	{
		path: 'create-arbitraje',
		component: CreateArbitrajeComponent	
	}
];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule]
})
export class ArbitrajeRoutingModule { }