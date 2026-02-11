import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Notificacion } from 'src/app/core/model/notificaciones/notificacion.model';
import { AlertHelper } from 'src/app/core/utils/alert.helper';
// import { TypeAlert } from 'src/app/core/utils/constants';
import { NotificacionService } from 'src/app/services/notificaciones/notificacion.service';
import { Router } from '@angular/router';
import { resolve } from 'url';
@Component({
  selector: 'app-create-notificacion',
  templateUrl: './create-notificacion.component.html',
  styleUrls: ['./create-notificacion.component.css']
})
export class CreateNotificacionComponent implements OnInit {

  constructor( private notifService : NotificacionService,
  private alertService: AlertHelper, private router: Router) { }
  notificacionForm: FormGroup;
  tipologiaInfraccion: string[] = [];
  private idDeNotificacionEncontrada: number;
  fechaRecepcionGuardar: string;
  fechaNotificacionGuardar: string;
  formSubmitted = false;
  isSearchFailed: boolean = false;
  showValidationMessage: boolean = false;
  ngOnInit() {
    this.notificacionForm = new FormGroup({
      id: new FormControl(0),
      registro: new FormControl(''),
      ano: new FormControl(''),
      numeroDeNotificacion: new FormControl(''),
      fechaDeRecepcion : new FormControl(''),
      ccseOrigen : new FormControl(''),
      tipologiaDeInfraccion: new FormControl(''),
      remitente:new FormControl(''),
      fechaDeNotificacion: new FormControl(new Date().toISOString().split('T')[0], [Validators.required]),
      monto: new FormControl('', [Validators.required, Validators.pattern('^[0-9]+(\.[0-9]{1,2})?$')]),
    });
    this.loadTipologiaInfraccion();
  }

  goBack(): void {
    this.router.navigate(['/inicio']); // Puedes cambiar '/' a la ruta a la que deseas retroceder
  }

  validateInputMonto(event: any) {
    const input = event.target.value;
    // Permite números y hasta 2 decimales, y hasta 4 dígitos antes del punto
    if (!/^\d{0,4}(\.\d{0,2})?$/.test(input)) {
      this.notificacionForm.patchValue({
        monto: input.replace(/[^\d.]/g, '').substring(0, 4) // Elimina caracteres no numéricos excepto el punto
      });
    }
  }

  validateInputRegistro(event: any) {
    const input = event.target.value;
  
    // Solo permite números
    if (!/^[0-9]+$/.test(input)) {
      this.notificacionForm.patchValue({
        registro: input.replace(/[^0-9]/g, '') // Elimina caracteres no numéricos
      });
    }
  }

  validateInputAno(event: any) {
    const input = event.target.value;
  
    // Solo permite números
    if (!/^[0-9]+$/.test(input)) {
      this.notificacionForm.patchValue({
        ano: input.replace(/[^0-9]/g, '') // Elimina caracteres no numéricos
      });
    }
  }
  
  validateInputCcseOrigen(event: any) {
    const input = event.target.value;
  
    // Permite letras y números, hasta un máximo de 20 caracteres
    if (!/^[a-zA-Z0-9]{0,20}$/.test(input)) {
      this.notificacionForm.patchValue({
        ccseOrigen: input.replace(/[^a-zA-Z0-9]/g, '').substring(0, 20)
      });
    }
  }
  crearNotificacion(form: Notificacion) {
    console.log('ver id antes de guardar');
    console.log(this.idDeNotificacionEncontrada);
    const { id,registro,ano,numeroDeNotificacion,fechaDeRecepcion,ccseOrigen,tipologiaDeInfraccion,remitente,fechaDeNotificacion,monto } = this.notificacionForm!.value;
    
    const objReq  = {
        id: this.idDeNotificacionEncontrada,
        registro:registro,
        ano:ano,
        numeroDeNotificacion:numeroDeNotificacion,
        fechaDeNotificacion : fechaDeNotificacion,
        fechaDeRecepcion :this.fechaRecepcionGuardar,
        tipologiaDeInfraccion : tipologiaDeInfraccion,
        ccseOrigen: ccseOrigen,
        remitente:remitente,
        monto : monto,
    };
    console.log(objReq);
    this.notifService.CreateNotificacion(objReq)
      .subscribe({
        next: (response:any) => {
          console.log(response);
          this.alertService.BottonCenter("Se registró la notificación con éxito","success");
          
          this.router.navigate(['/notificaciones']);
        },
        error: (e) => {
          this.alertService.BottonCenter("Ocurrió un error al registrar la notificación","warning");
          console.log(`CreateNotificacion.error ${JSON.stringify(e)}`);
        } 
      });
  }
  onSubmit() {
    this.formSubmitted = true;
    if (this.notificacionForm.valid) {
      this.crearNotificacion(this.notificacionForm.value);
    } else {
      this.showValidationMessage = true;
      this.alertService.BottonCenter('Complete los campos obligatorios correctamente', 'warning');
    }
  }
  

  BuscarNotificacion() {
    let registro = Number(this.notificacionForm.controls.registro.value);
    let anio = Number(this.notificacionForm.controls.ano.value);
    if (!registro || !anio) {
      this.alertService.BottonCenter('Por favor, ingresa valores en Registro y Año para realizar la búsqueda.', 'warning');
      return;
    }
    this.limpiarFormulario();
    this.notifService.BuscarNotificacion(registro,anio).subscribe({
    next: (response) => this.procesarRespuesta(response),
    error: (error) =>  this.alertService.BottonCenter(`CargaListaSolicitud.Error ${JSON.stringify(error)}`,"warning")  
  });
  }

  procesarRespuesta(respuesta: any) {
    console.log(respuesta.data);
    if (!respuesta.data) {
      this.alertService.BottonCenter("No se pudo obtener datos de la notificación buscada", "warning");
      return;
    }
  
    const {
      numeroDeNotificacion,
      ano,
      fechaDeRecepcion,
      ccseOrigen,
      monto,
      registro,
      fechaDeNotificacion,
      tipologiaDeInfraccion,
      remitente,
      id,
    } = respuesta.data;
    this.idDeNotificacionEncontrada = id;
    this.fechaRecepcionGuardar = fechaDeRecepcion;
    this.fechaNotificacionGuardar = fechaDeNotificacion;
  
    // Parsear la fecha manualmente
    const fechaRecepcion = fechaDeRecepcion.split('/');
    const año = fechaRecepcion[2].length === 2 ? '20' + fechaRecepcion[2] : fechaRecepcion[2];
    const mes = fechaRecepcion[1] - 1;
    const dia = fechaRecepcion[0];
    const fechaRecepcionFormateada = new Date(Number(año), mes, dia);
  
    if (fechaDeNotificacion) {
      const fechaNotificacion = fechaDeNotificacion.split('/');
      const anio = fechaNotificacion[2].length === 2 ? '20' + fechaNotificacion[2] : fechaNotificacion[2];
      const mess = fechaNotificacion[1] - 1;
      const diaa = fechaNotificacion[0];
      const fechaNotificacionFormateada = new Date(Number(anio), mess, diaa);
  
      // Utiliza patchValue para actualizar solo los campos necesarios
      this.notificacionForm.patchValue({
        numeroDeNotificacion,
        ano,
        fechaDeRecepcion: fechaRecepcionFormateada.toISOString().split('T')[0],
        ccseOrigen,
        monto,
        registro,
        fechaDeNotificacion: fechaNotificacionFormateada.toISOString().split('T')[0],
        tipologiaDeInfraccion,
        remitente,
      });
    } else {
      // Utiliza patchValue para actualizar solo los campos necesarios
      this.notificacionForm.patchValue({
        numeroDeNotificacion,
        ano,
        fechaDeRecepcion: fechaRecepcionFormateada.toISOString().split('T')[0],
        ccseOrigen,
        monto,
        registro,
        tipologiaDeInfraccion,
        remitente,
      });
    }
    this.notificacionForm.get('tipologiaDeInfraccion').setValue(tipologiaDeInfraccion);
  }
  
  
  private loadTipologiaInfraccion(): void {
    this.notifService.ListarCombos('TIPOLOGIA').subscribe({
      next: (data: any) => {
        console.log('Ver datos TIPOLOGIA');
        console.log(data);
        this.tipologiaInfraccion = data.data.map(item => item.descripcion);
      },
      error: (error) => console.error(error)
    });
  }
  
  limpiarFormulario() {
    this.notificacionForm.reset({
      registro: this.notificacionForm.controls.registro.value,
      ano: this.notificacionForm.controls.ano.value,
    });
    this.isSearchFailed = false; // Reiniciar el estado de la búsqueda
  }
}