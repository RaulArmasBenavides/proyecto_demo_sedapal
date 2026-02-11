import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from 'src/app/shared/shared.module';
import { ListadoConciliacionComponent } from './listado-conciliacion/listado-conciliacion.component';
import { ConciliacionRoutingModule } from './conciliacion.routing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CreateConciliacionComponent } from './create-conciliacion/create-conciliacion.component';
import { DetalleconSeguimientoComponent } from './detallecon-seguimiento/detallecon-seguimiento.component';
import { CreateAudienciaComponent } from './create-audiencia/create-audiencia.component';
import { CreateSesionComponent } from './create-sesion/create-sesion.component';
import { DetalleSesionesComponent } from './detalle-sesiones/detalle-sesiones.component';
import { DetalleAudienciaComponent } from './detalle-audiencia/detalle-audiencia.component';
import { CreateActaComponent } from './create-acta/create-acta.component';

@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    ConciliacionRoutingModule
  ],
  entryComponents: [
    CreateActaComponent,
    CreateSesionComponent,
  ],
  declarations: [ListadoConciliacionComponent, CreateConciliacionComponent, DetalleconSeguimientoComponent, CreateAudienciaComponent, CreateSesionComponent, DetalleSesionesComponent, DetalleAudienciaComponent, CreateActaComponent]
})
export class ConciliacionModule { }
