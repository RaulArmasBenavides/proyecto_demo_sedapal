import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-detalle-audiencia',
  templateUrl: './detalle-audiencia.component.html',
  styleUrls: ['./detalle-audiencia.component.css']
})
export class DetalleAudienciaComponent implements OnInit {

  constructor() { }

  notificacionForm: FormGroup;
  sesionForm :FormGroup;
  ngOnInit() {
  }



  crearSesion(){

  }



  onSubmitSesion(){
    
  }
  
}
