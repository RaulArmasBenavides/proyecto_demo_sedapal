import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MantTablasComponent } from './mant-tablas/mant-tablas.component';
import { MantenimientoRoutingModule } from './mantenimiento.routing';
import { SharedModule } from 'src/app/shared/shared.module';
import { FormsModule } from '@angular/forms';

@NgModule({
  imports: [
    CommonModule,
    MantenimientoRoutingModule,
    FormsModule,
    SharedModule
  ],
  declarations: [MantTablasComponent]
})
export class MantenimientoModule { }
