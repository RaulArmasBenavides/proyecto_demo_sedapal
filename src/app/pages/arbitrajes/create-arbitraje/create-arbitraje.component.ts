import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Arbitraje } from 'src/app/core/model/arbitrajes/arbitraje.model';
import { AlertHelper } from 'src/app/core/utils/alert.helper';
import { TiposCombos } from 'src/app/core/utils/constants';
import { AdministracionService } from 'src/app/services/administracion/administracion.service';
import { ArbitrajeService } from 'src/app/services/arbitrajes/arbitraje.service';
import { ArchivoService } from 'src/app/services/archivo/archivo.service';

@Component({
  selector: 'app-create-arbitraje',
  templateUrl: './create-arbitraje.component.html',
  styleUrls: ['./create-arbitraje.component.css']
})
export class CreateArbitrajeComponent implements OnInit {

  constructor(
    private administracionService: AdministracionService,
    private arbitrajeService: ArbitrajeService,
    private alertService: AlertHelper,
    private router: Router,
    private archivoService: ArchivoService,) { }
  solicitudForm: FormGroup;
  tipologiaInfraccion: string[] = [];
  listTipoArbitraje: any;
  listContingencia: any;
  private idArbitrajeEncontrado: number;
  fechaRecepcionGuardar: string;
  fechaNotificacionGuardar: string;
  formSubmitted = false;
  isSearchFailed: boolean = false;
  public selectedFile: File | null = null;
  nombreArchivo: string = '';
  listEstados: any;
  ngOnInit() {
    this.solicitudForm = new FormGroup({
      id: new FormControl(0),
      registro: new FormControl('', Validators.required),
      anio: new FormControl('', Validators.required),
      nroExpedienteArbitral: new FormControl('', Validators.required),
      centroArbitraje: new FormControl('', Validators.required),
      contingencia: new FormControl('', Validators.required),
      numeroContrato: new FormControl('', Validators.required),
      fechaSolicitud: new FormControl('', Validators.required),
      numeroConciliacion: new FormControl('', Validators.required),
      tipoArbitraje: new FormControl('', Validators.required),
      procesoSeleccion: new FormControl('', Validators.required),
      contrato: new FormControl('', Validators.required),
      file: new FormControl('', Validators.required),
      estado: new FormControl('', Validators.required),
      //fechaDeNotificacion: new FormControl(new Date().toISOString().split('T')[0], [Validators.required]),
      //monto: new FormControl('', [Validators.required, Validators.pattern('^[0-9]+(\.[0-9]{1,2})?$')]),
    });

    this.loadTipoArbitraje();
    this.loadEstado();
    this.loadContingencia();
  }

  goBack(): void {
    this.router.navigate(['/arbitrajes']);
  }

  // validateInputMonto(event: any) {
  //   const input = event.target.value;
  //   // Permite números y decimales
  //   if (!/^\d+(\.\d{0,2})?$/.test(input)) {
  //     this.notificacionForm.patchValue({
  //       monto: input.replace(/[^0-9.]/g, '')
  //     });
  //   }
  // }

  validateInputRegistro(event: any) {
    const input = event.target.value;

    // Solo permite números
    if (!/^[0-9]+$/.test(input)) {
      this.solicitudForm.patchValue({
        registro: input.replace(/[^0-9]/g, '') // Elimina caracteres no numéricos
      });
    }
  }

  validateInputAno(event: any) {
    const input = event.target.value;

    // Solo permite números
    if (!/^[0-9]+$/.test(input)) {
      this.solicitudForm.patchValue({
        anio: input.replace(/[^0-9]/g, '') // Elimina caracteres no numéricos
      });
    }
  }

  crearSolicitud(form: Arbitraje) {
    console.log('ver id antes de guardar');
    console.log(this.idArbitrajeEncontrado);
    const {
      nroExpedienteArbitral,
      contratista,
      contingencia,
      fechaSolicitud,
      fechaSolicitudDesde,
      fechaSolicitudHasta,
      contrato,
      montoCuantia,
      estado,
      centroArbitraje,
      numeroConciliacion,
      tipoArbitraje,
      numeroContrato,
      procesoSeleccion,
      abogado,
      registro,
      anio, } = this.solicitudForm!.value;

    const objReq = {
      // id: this.idArbitrajeEncontrado,
      // registro:this.solicitudForm.controls['registro'].value,
      //ano:Number(this.solicitudForm.controls['ano'].value),
      idArbitraje: this.idArbitrajeEncontrado,
      nroExpedienteArbitral,
      contratista,
      contingencia,
      fechaSolicitud,
      fechaSolicitudDesde,
      fechaSolicitudHasta,
      contrato,
      montoCuantia,
      estado,
      centroArbitraje,
      numeroConciliacion,
      tipoArbitraje,
      numeroContrato,
      procesoSeleccion,
      abogado,
      registro,
      anio,
      nombreArchivo: this.selectedFile !=null ? this.selectedFile.name : this.BuscarNotificacion(),
    };
    console.log(objReq);
    this.arbitrajeService.crearArbitraje(objReq)
      .subscribe({
        next: (response: any) => {
          console.log(response);
          this.alertService.BottonCenter("Se registró la solicitud con éxito", "success");
          if(this.selectedFile!=null){
            this.subirArchivo();
          }
          this.router.navigate(['/arbitrajes']);
        },
        error: (e) => {
          this.alertService.BottonCenter("Ocurrió un error al registrar la solicitud", "warning");
          console.log(`CreateArbitraje.error ${JSON.stringify(e)}`);
        }
      });
  }
  onSubmit() {
    this.formSubmitted = true;
    if (this.solicitudForm.valid) {
      this.crearSolicitud(this.solicitudForm.value);
    } else {
      this.alertService.BottonCenter('Complete los campos obligatorios correctamente', 'warning');
    }
  }

  BuscarNotificacion() {
    let registro = Number(this.solicitudForm.controls.registro.value);
    let anio = Number(this.solicitudForm.controls.anio.value);
    if (!registro || !anio) {
      this.alertService.BottonCenter('Por favor, ingresa valores en Registro y Año para realizar la búsqueda.', 'warning');
      return;
    }
    this.limpiarFormulario();
    this.arbitrajeService.BuscarArbitraje(registro, anio).subscribe({
      next: (response) => this.procesarRespuesta(response),
      error: (error) => this.alertService.BottonCenter(`CargaListaSolicitud.Error ${JSON.stringify(error)}`, "warning")
    });
  }

  procesarRespuesta(respuesta: any) {
    if (!respuesta.data) {
      this.alertService.BottonCenter("No se pudo obtener datos de la notificación buscada", "warning");
      return;
    }

    const {
      idArbitraje,
      nroExpedienteArbitral,
      contratista,
      contingencia,
      fechaSolicitud,
      contrato,
      montoCuantia,
      estado,
      centroArbitraje,
      numeroConciliacion,
      tipoArbitraje,
      numeroContrato,
      procesoSeleccion,
      abogado,
      registro,
      anio,
    } = respuesta.data;
    this.idArbitrajeEncontrado = idArbitraje;
    console.log(respuesta.data);
    //this.fechaRecepcionGuardar = fechaDeRecepcion;
    //this.fechaNotificacionGuardar = fechaDeNotificacion;

    // Parsear la fecha manualmente
    const fechaRecepcion = fechaSolicitud.split('/');
    const año = fechaRecepcion[2].length === 2 ? '20' + fechaRecepcion[2] : fechaRecepcion[2];
    const mes = fechaRecepcion[1] - 1;
    const dia = fechaRecepcion[0];
    const fechaSolicitudFormateada = new Date(Number(año), mes, dia);
    console.log(año);
    console.log(mes);
    console.log(dia)
    console.log(fechaSolicitudFormateada)

    // Utiliza patchValue para actualizar solo los campos necesarios
    this.solicitudForm.patchValue({
      idArbitraje,
      nroExpedienteArbitral,
      contratista: contratista || '',
      contingencia,
      fechaSolicitud: fechaSolicitudFormateada.toISOString().split('T')[0],
      contrato,
      montoCuantia: montoCuantia || 0,
      estado,
      centroArbitraje,
      numeroConciliacion,
      tipoArbitraje,
      numeroContrato,
      procesoSeleccion,
      abogado: abogado || '',
      registro,
      anio,
      nombreArchivo: this.nombreArchivo,
    });

  }

  private loadTipoArbitraje() {
    this.administracionService.ListarCombos(TiposCombos.TIPO_ARBITRAJE)
      .subscribe({
        next: (res: any) => {
          this.listTipoArbitraje = res.data;
        },
        error: (error) => console.error(error)
      });
  }

  private loadContingencia() {
    this.administracionService.ListarCombos(TiposCombos.TIPO_ARBITRAJE)
      .subscribe({
        next: (res: any) => {
          this.listContingencia = res.data;
        },
        error: (error) => console.error(error)
      });
  }

  onFileChange(event: any) {
    const fileInput = event.target;
    console.log(fileInput.files)
    if (fileInput.files.length > 0) {
      // Almacena el archivo seleccionado en la propiedad selectedFile
      this.selectedFile = fileInput.files[0];
      console.log(fileInput)
      console.log(this.selectedFile);
      const formData = new FormData();
      formData.append("file", fileInput.files[0]);
      console.log(formData);
      
    }
  }

  subirArchivo() {
    // Asegúrate de preparar los datos necesarios para el método guardarDescargo
  
    const formData = new FormData();
    formData.append('file', this.selectedFile); // Asegúrate de tener el archivo correcto aquí
    console.log(this.selectedFile);
    console.log(formData);
    this.archivoService.guardarDescargoConArchivo(formData)
      .subscribe({
        next: (response: any) => {
          console.log(response);
          this.alertService.BottonCenter("Se subió el archivo con éxito", "success");
        },
        error: (e) => {
          this.alertService.BottonCenter("Ocurrió un error al subir el archivo", "warning");
          console.log(`guardarDescargoConArchivo.error ${JSON.stringify(e)}`);
        }
      });
  }

  validateInput(fieldName: string, event: any) {
    const input = event.target.value;
  
    // Permitir solo letras y números
    if (!/^[a-zA-Z0-9]+$/.test(input)) {
      this.solicitudForm.patchValue({
        [fieldName]: input.replace(/[^a-zA-Z0-9]/g, '') // Eliminar caracteres no permitidos
      });
    }
  }

  limpiarFormulario() {
    this.solicitudForm.reset({
      registro: this.solicitudForm.controls.registro.value,
      anio: this.solicitudForm.controls.anio.value,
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
