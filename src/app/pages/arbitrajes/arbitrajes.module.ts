import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from 'src/app/shared/shared.module';
import { ListadoArbitrajeComponent } from './listado-arbitraje/listado-arbitraje.component';
import { ArbitrajeRoutingModule } from './arbitraje.routing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CreateEtapaComponent } from './create-etapa/create-etapa.component';
import { DetalleArbitrajeComponent } from './detalle-arbitraje/detalle-arbitraje.component';
import { CreateArbitrajeComponent } from './create-arbitraje/create-arbitraje.component';

@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    ArbitrajeRoutingModule
  ],
  declarations: [ListadoArbitrajeComponent, CreateEtapaComponent, DetalleArbitrajeComponent, CreateArbitrajeComponent]
})
export class ArbitrajesModule { }
