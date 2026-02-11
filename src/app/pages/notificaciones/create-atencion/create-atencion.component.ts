import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NotificacionService } from '../../../services/notificaciones/notificacion.service';
import { AlertHelper } from 'src/app/core/utils/alert.helper';
import { CreateAtencion } from 'src/app/core/model/notificaciones/createAtencion.model';
 
@Component({
  selector: 'app-create-atencion',
  templateUrl: './create-atencion.component.html',
  styleUrls: ['./create-atencion.component.css']
})
export class CreateAtencionComponent implements OnInit {

  constructor( private notifService: NotificacionService ,
    private alertService: AlertHelper) { }
    areas = [
      { id: 'procedimiento1', nombre: 'Procedimiento 1' },
      { id: 'procedimiento2', nombre: 'Procedimiento 2' },
      { id: 'procedimiento3', nombre: 'Procedimiento 3' }
  ];
  AtencionForm: FormGroup;
  ngOnInit() {
    this.AtencionForm = new FormGroup({
      area: new FormControl(null, Validators.required),
      fechaDocumento: new FormControl(null, Validators.required),
      comentarios: new FormControl(null, Validators.required),
    });

    this.ListarCombo();
  }

  onSubmitAtencion(){
    this.crearAtencion(this.AtencionForm.value);
  }

  crearAtencion(form: CreateAtencion) {
    const { fechaDocumento,comentarios } = this.AtencionForm.value;
    const objReq  = {
      fechaDocumento: fechaDocumento,
      comentarios:comentarios
    };
    this.notifService.CreateAtencion(objReq)
      .subscribe({
        next: (response:any) => {
          console.log(response);
          this.alertService.BottonCenter("Se registró la notificación con éxito","success");
        },
        error: (e) => {
          this.alertService.BottonCenter("Ocurrió un error al registrar la notificación","warning");
          console.log(`CreateNotificacion.error ${JSON.stringify(e)}`);
        } 
      });
  }

  ListarCombo(){
    this.notifService.ListarCombos("AREA").subscribe((res:any)=>{
      this.areas = res;
    })
  
}
}