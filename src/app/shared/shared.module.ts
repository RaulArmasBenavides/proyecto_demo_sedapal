import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavComponent } from './nav/nav.component';
import { MaterialModule } from './material/material.module';
import { NavbarCardComponent } from './nav/navbar-card/navbar-card.component';

@NgModule({
  imports: [
    CommonModule,
    RouterModule,
    MaterialModule
  ],
  declarations: [
    NavComponent,
    NavbarCardComponent
  ],
  exports:[
    NavComponent,
    MaterialModule
  ]
})
export class SharedModule { }
