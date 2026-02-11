import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material';
import { CreateSeguimiento } from 'src/app/core/model/notificaciones/createSeguimiento.model';
import { AlertHelper } from 'src/app/core/utils/alert.helper';
import { LoginService } from 'src/app/services/auth/login.service';
import { NotificacionService } from 'src/app/services/notificaciones/notificacion.service';
import { Router, ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-create-seguimiento',
  templateUrl: './create-seguimiento.component.html',
  styleUrls: ['./create-seguimiento.component.css'],
  providers: [
    // ... otros proveedores
    DatePipe,
  ],
})
export class CreateSeguimientoComponent implements OnInit {

  constructor(
    private fb: FormBuilder,
    private dialog: MatDialog,
    public dialogRef: MatDialogRef<CreateSeguimientoComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private login: LoginService,
    private notifService: NotificacionService,
    private alertService: AlertHelper,
    private route: ActivatedRoute,
    private router: Router,
    private datePipe: DatePipe,
  ) { }
  tipologiaDescripcion: string[] = [];
  codProcedimiento: any[] = [];
  seguimientoForm: FormGroup;
  registro: number;
  ano: number;
  formSubmitted = false;
  condicionParaHabilitarBotonArea: boolean = false;
  codPerfilArea: any;
  objeto: any;
  ngOnInit() {
    this.codPerfilArea = sessionStorage.getItem('USER_DATA');
    this.objeto = JSON.parse(this.codPerfilArea);
    console.log(this.objeto.codPerfil);
    
    this.seguimientoForm = new FormGroup({
      idSeguimiento: new FormControl(null, Validators.required),
      registro: new FormControl(null, Validators.required),
      anio: new FormControl(null, Validators.required),
      fechaPas: new FormControl(null, Validators.required),
      fechaRecepcion: new FormControl(null, Validators.required),
      nroPas: new FormControl(null, Validators.required),
      codProcedimiento: new FormControl([null], Validators.required),
    });
    if (this.data != null) {
      console.log(this.data.elemento);
      console.log(this.data.elemento.procedimiento);
      this.seguimientoForm.patchValue({
        idSeguimiento: this.data.elemento.idSeguimiento,
        registro: this.data.elemento.registro,
        anio: this.data.elemento.ano,
        fechaPas: this.formatFecha(this.data.elemento.fechaPas),
        fechaRecepcion: this.formatFecha(this.data.elemento.fechaRecepcion),
        nroPas: this.data.elemento.nroPas,
        codProcedimiento: this.data.elemento.codProcedimiento,
      });

      console.log(this.data);


    }
    this.route.queryParams.subscribe(params => {
      this.registro = params['registro'];
      this.ano = params['ano'];
      console.log(this.registro, this.ano);
      this.seguimientoForm.patchValue({
        registro: this.registro,
        anio: this.ano,
      });
      // Resto del código, puedes usar this.numeroNotificacion y this.ano en este punto

    });
    this.ListarCombo();
  }

  createSeguimiento(form: CreateSeguimiento) {
    console.log(this.seguimientoForm);

    const { idSeguimiento, registro, anio, fechaPas, fechaRecepcion, nroPas, codProcedimiento } = this.seguimientoForm!.value;
    
    if (!registro || !anio || !fechaPas || !fechaRecepcion || !nroPas || !codProcedimiento) {
      this.alertService.BottonCenter("Completa todos los campos obligatorios", "warning");
      return;
    }
    const objReq = {
      idSeguimiento: idSeguimiento,
      registro: registro,
      anio: anio,
      nroPas: nroPas,
      fechaPas: fechaPas,
      fechaRecepcion: fechaRecepcion,
      codProcedimiento: codProcedimiento,
    };
    console.log(objReq);
    this.notifService.CreateSeguimiento(objReq)
      .subscribe({
        next: (response: any) => {
          console.log(response);
          this.alertService.BottonCenter("Se registró seguimiento con éxito", "success");
          //this.router.navigate(['/']);
          this.dialogRef.close();
          window.location.reload();
        },
        error: (e) => {
          this.alertService.BottonCenter("Ocurrió un error al seguimiento de la notificación", "warning");
          console.log(`CreateNotificacion.error ${JSON.stringify(e)}`);
        }
      });
  }

  onSubmitSeguimiento() {
    this.formSubmitted = true;
    this.createSeguimiento(this.seguimientoForm.value);
  }

  ListarCombo() {
    console.log(this.objeto.codPerfil);
    if(this.objeto.codPerfil === 3){
      this.notifService.ListarCombosPerfil('PLAZOS')
      .subscribe({
        next: (res: any) => {
          console.log(res.data);
          this.codProcedimiento = res.data;  // Asigna el arreglo completo
          console.log(this.codProcedimiento);
        },
        error: (error) => console.error(error)
      });
    }else{
      this.notifService.ListarCombos('PLAZOS')
      .subscribe({
        next: (res: any) => {
          console.log(res.data);
          this.codProcedimiento = res.data;  // Asigna el arreglo completo
          console.log(this.codProcedimiento);
        },
        error: (error) => console.error(error)
      });
    }
    
  }


  cerrarModal() {
    // Puedes agregar lógica adicional aquí antes de cerrar el modal si es necesario
    this.dialogRef.close();
  }

  BuscarSeguimiento() {
    let registro = Number(this.seguimientoForm.controls.registro.value);
    let anio = Number(this.seguimientoForm.controls.anio.value);
    if (!registro || !anio) {
      this.alertService.BottonCenter('Por favor, ingresa valores en Registro y Año para realizar la búsqueda.', 'warning');
      return;
    }
    console.log(registro);
    console.log(anio);
    this.notifService.BuscarSeguimiento(registro, anio).subscribe({
      next: (response) => this.procesarRespuesta(response),
      error: (error) => this.alertService.BottonCenter(`CargaListaSolicitud.Error ${JSON.stringify(error)}`, "warning")
    });
  }
  procesarRespuesta(respuesta: any) {
    console.log(respuesta);
    if (!respuesta.data || !respuesta.data.fechaRecepcion) {
      this.alertService.BottonCenter("No se pudo obtener datos de la notificación buscada", "warning");
      return;
    }

    const {
      nroPas,
      fechaPas,
      fechaRecepcion,
      codProcedimiento,
    } = respuesta.data;
    console.log(respuesta.data);


    const fechaPasFormateada = this.formatFecha(fechaPas);
    const fechaRecepcionFormateada = this.formatFecha(fechaRecepcion);

    console.log(fechaPasFormateada);

    // Utiliza patchValue para actualizar solo los campos necesarios
    this.seguimientoForm.patchValue({
      nroPas,
      fechaPas: fechaPasFormateada,
      fechaRecepcion: fechaRecepcionFormateada,
    });
    this.seguimientoForm.get('codProcedimiento').setValue(codProcedimiento);
  }

  private formatFecha(fecha: string): string {
    const parts = fecha.split('/');
    if (parts.length === 3) {
      return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
    return fecha; // Devuelve la fecha sin cambios si el formato no es válido
  }
}
