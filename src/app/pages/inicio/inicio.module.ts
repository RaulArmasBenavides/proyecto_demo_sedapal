import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificacionRoutingModule } from './inicio.routing';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { InicioComponent } from './incio/inicio.component';
@NgModule({
  imports: [
    CommonModule,
    NotificacionRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule
  ],
  entryComponents: [
  
    InicioComponent
  ] ,
  declarations: [InicioComponent]
})
export class InicioModule { }
