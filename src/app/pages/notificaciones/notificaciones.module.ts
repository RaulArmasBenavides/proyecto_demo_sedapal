import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListadoNotificacionComponent } from './listado-notificacion/listado-notificacion.component';
import { CreateNotificacionComponent } from './create-notificacion/create-notificacion.component';
import { NotificacionRoutingModule } from './notificaciones.routing';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { DetalleSeguimientoComponent } from './detalle-seguimiento/detalle-seguimiento.component';
import { DetalleTrazabilidadComponent } from './detalle-trazabilidad/detalle-trazabilidad.component';
import { CreateAtencionComponent } from './create-atencion/create-atencion.component';
import { CreateSeguimientoComponent } from './create-seguimiento/create-seguimiento.component';
import { CreateDescargoComponent } from './create-descargo/create-descargo.component';
import { ListadoDocumentoComponent } from './listado-documento/listado-documento.component';
@NgModule({
  imports: [
    CommonModule,
    NotificacionRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule
  ],
  entryComponents: [
    CreateSeguimientoComponent,
    CreateAtencionComponent,
    CreateDescargoComponent,
    ListadoDocumentoComponent
  ] ,
  declarations: [ListadoNotificacionComponent, CreateNotificacionComponent, DetalleSeguimientoComponent, 
    DetalleTrazabilidadComponent, CreateAtencionComponent, CreateSeguimientoComponent, CreateDescargoComponent, ListadoDocumentoComponent]
})
export class NotificacionesModule { }
