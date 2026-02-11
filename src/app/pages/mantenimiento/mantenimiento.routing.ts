import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MantTablasComponent } from './mant-tablas/mant-tablas.component';
 
const routes: Routes = [
	{
		path: '',
		component: MantTablasComponent,
	},
    {
		path: 'mant-tablas',
		component: MantTablasComponent
	} 
];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule]
})
export class MantenimientoRoutingModule { }