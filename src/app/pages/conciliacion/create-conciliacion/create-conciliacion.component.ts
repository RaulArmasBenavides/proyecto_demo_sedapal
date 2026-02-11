import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Conciliacion } from 'src/app/core/model/conciliacion/conciliacion.model';
import { AlertHelper } from 'src/app/core/utils/alert.helper';
import { Alerts } from 'src/app/core/utils/alerts';
import { ConciliacionService } from 'src/app/services/conciliacion/conciliacion.service';
import { Router } from '@angular/router';
import { resolve } from 'url';
import { TiposCombos } from 'src/app/core/utils/constants';
import { AdministracionService } from 'src/app/services/administracion/administracion.service';

@Component({
  selector: 'app-create-conciliacion',
  templateUrl: './create-conciliacion.component.html',
  styleUrls: ['./create-conciliacion.component.css']
})
export class CreateConciliacionComponent implements OnInit {

  constructor(private conciService: ConciliacionService,
    private alertService: AlertHelper, private router: Router,
    private administracionService: AdministracionService,) { }
  conciliacionForm: FormGroup;
  private idDeConciliacionEncontrada: number;
  mostrarCampos: boolean = false;
  mostrarCamosCheckSI: boolean = false;
  mostrarCamosCheckNO: boolean = false;
  formSubmitted = false;
  isSearchFailed: boolean = false;
  showValidationMessage: boolean = false;
  listEstados: any;
  requiredFieldsValid: boolean = false;
  requiredFieldsValidSI: boolean = false;
  ngOnInit() {

    this.conciliacionForm = new FormGroup({
      registro: new FormControl('', Validators.required),
      ano: new FormControl('', Validators.required),
      nroConciliacion: new FormControl('', Validators.required),
      fechaIngreso: new FormControl('', Validators.required),
      contratista: new FormControl('', Validators.required),
      invitado: new FormControl('', Validators.required),
      abogado: new FormControl('', Validators.required),
      arbitraje: new FormControl('', Validators.required),
      solicitante: new FormControl('', Validators.required),
      contrato: new FormControl('', Validators.required),
      monto: new FormControl('', [Validators.required, Validators.pattern('^[0-9]+(\.[0-9]{1,2})?$')]),
      pretension: new FormControl('', Validators.required),
      procesoSeleccion: new FormControl('', Validators.required),
      estado: new FormControl('', Validators.required),
      demandante: new FormControl('', Validators.required),
    });
    this.loadEstado();

  }
  verCamposSI(){
    this.mostrarCampos = false;
  }
  verCamposNO(){
    this.mostrarCampos = true;
    this.conciliacionForm.patchValue({
      arbitraje: "",
      estado: ""
    });
  }
  validateInputMonto(event: any) {
    const input = event.target.value;
    // Permite números y hasta 2 decimales, y hasta 4 dígitos antes del punto
    if (!/^\d{0,4}(\.\d{0,2})?$/.test(input)) {
      this.conciliacionForm.patchValue({
        monto: input.replace(/[^\d.]/g, '').substring(0, 4) // Elimina caracteres no numéricos excepto el punto
      });
    }
  }
  validateInputRegistro(event: any) {
    const input = event.target.value;
  
    // Solo permite números
    if (!/^[0-9]+$/.test(input)) {
      this.conciliacionForm.patchValue({
        registro: input.replace(/[^0-9]/g, '') // Elimina caracteres no numéricos
      });
    }
  }

  validateInputAno(event: any) {
    const input = event.target.value;
  
    // Solo permite números
    if (!/^[0-9]+$/.test(input)) {
      this.conciliacionForm.patchValue({
        ano: input.replace(/[^0-9]/g, '') // Elimina caracteres no numéricos
      });
    }
  }

  crearConciliacion(form: Conciliacion) {
    const {
      id,
      nroConciliacion,
      registro,
      ano,
      solicitante,
      fechaIngreso,
      contrato,
      proceso,
      arbitraje,
      estado,
      codProceso,
      procesoSeleccion,
      contratista,
      monto,
      invitado,
      pretension,
      abogado,
      demandante,
      
    } = this.conciliacionForm!.value;

    const objReq = {
      id: this.idDeConciliacionEncontrada,
      nroConciliacion: nroConciliacion,
      registro: registro,
      ano: ano,
      solicitante: solicitante,
      fechaIngreso: fechaIngreso,
      contrato: contrato,
      proceso: proceso,
      arbitraje: arbitraje,
      estado: estado,
      codProceso: codProceso,
      procesoSeleccion: procesoSeleccion,
      contratista: contratista,
      monto: monto,
      invitado: invitado,
      pretension: pretension,
      abogado: abogado,
      demandante: demandante,
    };
    console.log(objReq);
    this.conciService.CreateConciliacion(objReq)
      .subscribe({
        next: (response: any) => {
          console.log(response);
          this.alertService.BottonCenter("Se registró la conciliación con éxito", "success");

          this.router.navigate(['/conciliacion']);
        },
        error: (e) => {
          this.alertService.BottonCenter("Ocurrió un error al crear conciliación", "warning");
          console.error(`crearConciliación.error ${JSON.stringify(e)}`);
        }
      });
  }

  onSubmit() {
    this.formSubmitted = true;
  
    // Check only the required fields for validity
    this.requiredFieldsValid =
      this.conciliacionForm.get('registro').valid &&
      this.conciliacionForm.get('ano').valid &&
      this.conciliacionForm.get('nroConciliacion').valid &&
      this.conciliacionForm.get('fechaIngreso').valid &&
      this.conciliacionForm.get('contratista').valid &&
      this.conciliacionForm.get('invitado').valid &&
      this.conciliacionForm.get('abogado').valid &&
      this.conciliacionForm.get('solicitante').valid &&
      this.conciliacionForm.get('contrato').valid &&
      this.conciliacionForm.get('monto').valid &&
      this.conciliacionForm.get('pretension').valid &&
      this.conciliacionForm.get('procesoSeleccion').valid &&
      this.conciliacionForm.get('demandante').valid;
  
    // Solo si está seleccionado "Sí" en el radiobutton, entonces validamos estos campos adicionales
    if (this.mostrarCamosCheckSI) {
      console.log(this.requiredFieldsValid);
      console.log("SI");
      this.requiredFieldsValid =
        this.requiredFieldsValid &&
        this.conciliacionForm.get('arbitraje').valid &&
        this.conciliacionForm.get('estado').valid;
    }else if(this.mostrarCamosCheckNO){
      console.log(this.requiredFieldsValid);
      console.log("NO");
      this.requiredFieldsValid = this.requiredFieldsValid;
    }
  
    if (this.requiredFieldsValid) {
      this.crearConciliacion(this.conciliacionForm.value);
    } else {
      this.showValidationMessage = true;
      this.alertService.BottonCenter('Complete los campos obligatorios correctamente', 'warning');
    }
  }
  
  
  

  goBack(): void {
    this.router.navigate(['/conciliacion']);
  }

  BuscarConciliacion() {
    let registro = Number(this.conciliacionForm.controls.registro.value);
    let anio = Number(this.conciliacionForm.controls.ano.value);
    if (!registro || !anio) {
      this.alertService.BottonCenter('Por favor, ingresa valores en Registro y Año para realizar la búsqueda.', 'warning');
      return;
    }
    console.log(registro);
    this.limpiarFormulario();
    this.conciService.BuscarConciliacion(registro, anio).subscribe({
      next: (response) => this.procesarRespuesta(response),
      error: (error) => this.alertService.BottonCenter(`CargaListaSolicitud.Error ${JSON.stringify(error)}`, "warning")
    });
    
  }

  procesarRespuesta(respuesta: any) {
    console.log(respuesta);
    if (!respuesta.data) {
      this.alertService.BottonCenter("No se pudo obtener datos de la notificación buscada", "warning");
      return;
    }

    const {
      id,
      nroConciliacion,
      registro,
      ano,
      solicitante,
      fechaIngreso,
      contrato,
      proceso,
      arbitraje,
      estado,
      codProceso,
      procesoSeleccion,
      contratista,
      monto,
      invitado,
      pretension,
      abogado,
      demandante,
    } = respuesta.data;
    this.idDeConciliacionEncontrada = id;
    console.log(respuesta.data);
    if(respuesta.data.demandante === 1){
      console.log("Ver Check");
      console.log(respuesta.data);
      console.log(this.mostrarCamosCheckSI);
      this.mostrarCamosCheckSI = true;
      this.mostrarCampos = false;
    }else{
      this.mostrarCamosCheckNO = true;
    }
    const fechaDeIngreso = fechaIngreso.split('/');
    const año = fechaDeIngreso[2].length === 2 ? '20' + fechaDeIngreso[2] : fechaDeIngreso[2];
    const mes = fechaDeIngreso[1] - 1;
    const dia = fechaDeIngreso[0];
    const fechaIngresoFormateada = new Date(Number(año), mes, dia);
   
    this.conciliacionForm.patchValue({
      nroConciliacion,
      registro,
      ano,
      solicitante,
      fechaIngreso: fechaIngresoFormateada.toISOString().split('T')[0],
      contrato,
      proceso,
      arbitraje,
      estado,
      codProceso,
      procesoSeleccion,
      contratista,
      monto,
      invitado,
      pretension,
      abogado,
      demandante,
    });
    
  }

  limpiarFormulario() {
    this.conciliacionForm.reset({
      registro: this.conciliacionForm.controls.registro.value,
      ano: this.conciliacionForm.controls.ano.value,
    });
    this.isSearchFailed = false; // Reiniciar el estado de la búsqueda
  }
  private loadEstado() {
    this.administracionService.ListarCombos(TiposCombos.ESTADOS)
      .subscribe({
        next: (res: any) => {
          this.listEstados = res.data;
        },
        error: (error) => console.error(error)
      });
  }
}
