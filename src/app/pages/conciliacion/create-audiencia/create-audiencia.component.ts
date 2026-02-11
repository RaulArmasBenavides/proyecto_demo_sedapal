import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Audiencia } from 'src/app/core/model/conciliacion/audiencia.model';
import { AlertHelper } from 'src/app/core/utils/alert.helper';
import { ConciliacionService } from 'src/app/services/conciliacion/conciliacion.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AdministracionService } from 'src/app/services/administracion/administracion.service';
import { TiposCombos } from 'src/app/core/utils/constants';

@Component({
  selector: 'app-create-audiencia',
  templateUrl: './create-audiencia.component.html',
  styleUrls: ['./create-audiencia.component.css']
})
export class CreateAudienciaComponent implements OnInit {

  constructor(private conService: ConciliacionService,
    private alertService: AlertHelper, private router: Router, private route: ActivatedRoute,
    private administracionService: AdministracionService) { }
  audienciaForm: FormGroup;
  registro: number;
  anio: number;
  idDeAudienciaEncontrada: number;
  audiencia: Audiencia;
  listAudiencia: any;
  isSearchFailed: boolean = false;
  ngOnInit() {
    this.audienciaForm = new FormGroup({
      tipoAudiencia: new FormControl(''),
      registro: new FormControl(''),
      anio: new FormControl(''),
      nroInvitacion: new FormControl(''),
      remitente: new FormControl(''),
      numExpedienteNotificacion: new FormControl(''),
      fechaNotificacion: new FormControl(''),
      fechaAudiencia: new FormControl(''),
    });
    this.route.queryParams.subscribe(params => {
      this.registro = params['registro'];
      this.anio = params["anio"];
      this.idDeAudienciaEncontrada = params["idAudienciaConciliacion"];
      console.log(this.registro);
      if (this.idDeAudienciaEncontrada) {
        this.audienciaForm.patchValue({
          registro: this.registro,
          anio: this.anio,
        });
        this.cargarAudiencia(this.registro, this.anio, this.idDeAudienciaEncontrada);
      }
    });
    this.audienciaForm.patchValue({
      registro: this.registro,
      anio: this.anio,
    });
    this.loadAudiencia();
  }


  cargarAudiencia(registro: number, anio: number, idAudienciaConciliacion: number) {
    // Utiliza tu servicio para cargar la audiencia desde la base de datos
    this.conService.CargarAudiencia(registro, anio, idAudienciaConciliacion).subscribe(
      (response) => {
        this.audiencia = response.data[0]; // Asigna la audiencia al componente
        console.log(this.audiencia);
        console.log(response.data.registro);
        // Parsear la fecha manualmente
        // Utiliza patchValue para asignar los valores al formulario
        this.audienciaForm.patchValue({
          tipoAudiencia: this.audiencia.tipoAudiencia, // Ajusta con el nombre correcto de la propiedad
          registro: this.audiencia.registro,
          anio: this.audiencia.anio,
          nroInvitacion: this.audiencia.nroInvitacion,
          remitente: this.audiencia.remitente,
          numExpedienteNotificacion: this.audiencia.numExpedienteNotificacion,
          fechaNotificacion: this.formatFecha(this.audiencia.fechaNotificacion),
          fechaAudiencia: this.formatFecha(this.audiencia.fechaAudiencia),
        });
      },
      (error) => {
        console.error(`Error al cargar la audiencia: ${error}`);
      }
    );
  }

  crearAudiencia(form: Audiencia) {
    const parametros = {
      registro: this.registro,
      anio: this.anio
    };

    if(!this.audienciaForm.value.tipoAudiencia){
      this.alertService.BottonCenter("Ingrese Tipo de Audiencia","warning");
      return;
    }
    const { tipoAudiencia,registro, anio, nroInvitacion, remitente, numExpedienteNotificacion, fechaAudiencia, fechaNotificacion } = this.audienciaForm!.value;
    const objReq = {
      tipoAudiencia,
      registro,
      anio,
      nroInvitacion,
      remitente,
      numExpedienteNotificacion,
      fechaNotificacion,
      fechaAudiencia,
      idAudienciaConciliacion: this.idDeAudienciaEncontrada,
    };
    console.log(objReq);
    this.conService.CreateAudiencia(objReq)
      .subscribe({
        next: (response: any) => {
          console.log(response);
          this.alertService.BottonCenter("Se registró la audiencia con éxito", "success");
          this.router.navigate(['/conciliacion/detalle-seguimiento'], { queryParams: parametros });
        },
        error: (e) => {
          this.alertService.BottonCenter("Ocurrió un error al crear audiencia", "warning");
          console.error(`crearaudiencia.error ${JSON.stringify(e)}`);
        }
      });
  }
  onSubmit() {
    this.crearAudiencia(this.audienciaForm.value);
  }

  goBack(): void {
    const parametros = {
      registro: this.registro,
      anio: this.anio
    };

    this.router.navigate(['/conciliacion/detalle-seguimiento'], { queryParams: parametros });
  }

  BuscarNotificacion() {
    let tipoAudiencia = this.audienciaForm.controls.tipoAudiencia.value;
    let registro = Number(this.audienciaForm.controls.registro.value);
    let anio = Number(this.audienciaForm.controls.anio.value);
    
    if (!tipoAudiencia || !registro || !anio) {
      this.alertService.BottonCenter('Por favor, ingresa valores en Registro y Año para realizar la búsqueda.', 'warning');
      return;
    }
    this.limpiarFormulario();
    this.conService.BuscarAudiencia(tipoAudiencia, registro, anio).subscribe({
      next: (response) => this.procesarRespuesta(response),
      error: (error) => this.alertService.BottonCenter(`CargaListaSolicitud.Error ${JSON.stringify(error)}`, "warning")
    });
  }

  procesarRespuesta(respuesta: any) {
    console.log(respuesta)
    if (!respuesta || !respuesta.data) {
      this.alertService.BottonCenter("No se encuentran información con el registro y año ingresados", "warning");
      return;
    }

    const {
      nroInvitacion,
      remitente,
      numExpedienteNotificacion,
      fechaNotificacion,
      fechaAudiencia,
      idAudienciaConciliacion,
    } = respuesta.data;
    this.idDeAudienciaEncontrada = idAudienciaConciliacion;
    console.log(respuesta.data);
    //this.fechaRecepcionGuardar = fechaDeRecepcion;
    //this.fechaNotificacionGuardar = fechaDeNotificacion;

    // Parsear la fecha manualmente
    const fechaDeNotificacion = fechaNotificacion.split('/');
    const año = fechaDeNotificacion[2].length === 2 ? '20' + fechaDeNotificacion[2] : fechaDeNotificacion[2];
    const mes = fechaDeNotificacion[1] - 1;
    const dia = fechaDeNotificacion[0];
    const fechaDeNotificacionFormateada = new Date(Number(año), mes, dia);

    // Utiliza patchValue para actualizar solo los campos necesarios
    this.audienciaForm.patchValue({
      nroInvitacion,
      remitente,
      numExpedienteNotificacion,
      fechaNotificacion: fechaDeNotificacionFormateada.toISOString().split('T')[0],
      fechaAudiencia,
      idAudienciaConciliacion,
    });

  }

  private formatFecha(fecha: string): string {
    const parts = fecha.split('/');
    console.log(parts);
    if (parts.length === 3) {
      return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
    console.log(fecha);
    return fecha; // Devuelve la fecha sin cambios si el formato no es válido
  }

  private loadAudiencia() {
    this.administracionService.ListarCombos(TiposCombos.TIPO_AUDIENCIA)
      .subscribe({
        next: (res: any) => {
          this.listAudiencia = res.data;
        },
        error: (error) => console.error(error)
      });
  }
  limpiarFormulario() {
    this.audienciaForm.reset({
      tipoAudiencia: this.audienciaForm.controls.tipoAudiencia.value,
      registro: this.audienciaForm.controls.registro.value,
      anio: this.audienciaForm.controls.anio.value,
    });
    this.isSearchFailed = false; // Reiniciar el estado de la búsqueda
  }
}
