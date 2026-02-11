import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SeguimientoConRequestModel } from 'src/app/core/model/conciliacion/seguimientoconrequest.model';
import { AlertHelper } from 'src/app/core/utils/alert.helper';
import { ConciliacionService } from 'src/app/services/conciliacion/conciliacion.service';
import { CreateActaComponent } from '../create-acta/create-acta.component';
import { MatDialog, MatTableDataSource } from '@angular/material';
import { Audiencia } from 'src/app/core/model/conciliacion/audiencia.model';
import { Acta } from 'src/app/core/model/conciliacion/acta.models';
import { AudienciaRequestModel } from 'src/app/core/model/conciliacion/audienciarequest.model';
import { ActaRequestModel } from 'src/app/core/model/conciliacion/actarequest.model';
import { DetalleConciliacion } from 'src/app/core/model/conciliacion/detalle-conciliacion.model';
import { ArchivoService } from 'src/app/services/archivo/archivo.service';
@Component({
  selector: 'app-detallecon-seguimiento',
  templateUrl: './detallecon-seguimiento.component.html',
  styleUrls: ['./detallecon-seguimiento.component.css']
})
export class DetalleconSeguimientoComponent implements OnInit {

  constructor(private router: Router,
    private route: ActivatedRoute,
    private conciService: ConciliacionService,
    private dialog: MatDialog,
    private alertService: AlertHelper,
    private archivoService: ArchivoService,) { }

  conciliacionForm: FormGroup;
  ActaForm: FormGroup;
  isLoadingResults = false;
  totalRows: number = 0;
  currentPage: number = 0;
  pageSize: number = 5;
  public AudienciaSource = new MatTableDataSource<Audiencia>([]);
  public ActaSource = new MatTableDataSource<Acta>([]);
  
  displayedColumns: string[] = ['tipoAudiencia', 'nroInvitacion', 'numExpedienteConciliacion', 'fechaNotificacion','fechaAudiencia','remitente', 'actions'];
  
  displayedColumnsActas: string[] = ['fechaActa', 'resultado', 'observaciones','archivo','actions'];
  registro: string;
  anio: string;
  codPerfil: any;
  condicionParaHabilitarBoton: boolean = false;
  ngOnInit() {
    this.codPerfil = sessionStorage.getItem('USER_DATA');
    const objeto = JSON.parse(this.codPerfil);
    console.log(objeto.codPerfil);
    if(objeto.codPerfil == this.conciService.codPerfil){
      console.log(objeto.codPerfil);
      console.log(this.conciService.codPerfil);
      this.condicionParaHabilitarBoton = true;
    }
    this.conciliacionForm = new FormGroup({
      nroConciliacion: new FormControl(''),
      fechaIngreso: new FormControl(''),
      contratista: new FormControl(''),
      invitado: new FormControl(''),
      abogado: new FormControl(''),
      solicitante: new FormControl(''),
      contrato: new FormControl(''),
      monto: new FormControl(''),
      pretension: new FormControl(''),
      estado: new FormControl(''),
      arbitraje: new FormControl(''),
    });
    this.route.queryParams.subscribe(params => {
      this.registro = params['registro'];
      this.anio = params["anio"];
      this.BuscarConciliacion(this.registro, this.anio);
    });
    this.filtrarAudiencias(0, 0);
    this.filtrarActas(0,0);
  }

  BuscarConciliacion(registro: string, anio: string) {
    const request: SeguimientoConRequestModel = {
      registro: registro,
      anio: anio
    };
    console.log(request);
    this.conciService.ListarDetalleConciliacion(request)
      .subscribe(req => {
        if (!req) {
          console.log(req);
          this.alertService.BottonCenter("No se pudo obtener datos del requerimientos buscado", "warning");
          return;
        }
        const { nroConciliacion, fechaIngreso, contratista, invitado, abogado, solicitante, contrato, monto,
      pretension, estado, arbitraje } = req.data;
        const fechaIngresiSolicitudFormateada = this.formatFecha(fechaIngreso);
        console.log(req.data);
      this.conciliacionForm.patchValue({
        nroConciliacion, fechaIngreso: fechaIngresiSolicitudFormateada, contratista, invitado, abogado, solicitante, contrato, monto,
      pretension, estado, arbitraje
      });
        console.log(req.data);
        
      });
  }

  public crearAudiencia(registro: string, anio: string) {
    this.router.navigate(['conciliacion/create-audiencia'], {
      queryParams: {
        registro: registro,
        anio: anio,
      }
    });
    
  }

  crearActa() {
    this.dialog.open(CreateActaComponent, {
      width: '49rem',
      height: '40rem',
    });
  }
  editarActa(elemento: DetalleConciliacion): void {
    console.log(elemento);
    // Puedes abrir el diálogo de edición aquí y pasar el elemento como datos iniciales
    const dialogRef = this.dialog.open(CreateActaComponent, {
      width: '49rem',
      height: '40rem',
      data: { modoEdicion: true, elemento: elemento }
    });
  
    dialogRef.afterClosed().subscribe(result => {
      // Aquí puedes manejar el resultado después de cerrar el diálogo de edición si es necesario
      if (result) {
        console.log('Edición completada:', result);
        // Puedes realizar acciones adicionales si es necesario
      }
    });
  }

  editarAudiencia(element: Audiencia) {
    this.router.navigate(['conciliacion/create-audiencia'], {
      queryParams: {
        registro: this.registro,
        anio: this.anio,
        idAudienciaConciliacion: element.idAudienciaConciliacion // Supongamos que hay un identificador único para la audiencia
      }
    });
  }

  verSesiones(element: any, event: Event) {
    this.router.navigate(['conciliacion/detalle-sesiones'], {
      queryParams: {
        registro: this.registro,
        anio: this.anio,
        idAudienciaConciliacion: element.idAudienciaConciliacion // Supongamos que hay un identificador único para la audiencia
      }
    });
  }

  private crearRequestAudiencias(): AudienciaRequestModel {
    return new AudienciaRequestModel({
      registro: this.registro,
      ano: this.anio,
    });
  }
  private crearRequestActa(): ActaRequestModel {
    return new ActaRequestModel({
      registro: this.registro,
      ano: this.anio,
    });
  }
  public filtrarAudiencias(numeroFilas: number = 0, numeroPaginaActual: number = 0) {
    this.currentPage = numeroPaginaActual;
    this.pageSize = numeroFilas;
    const request = this.crearRequestAudiencias();
    this.isLoadingResults = true;
    console.log(request);
    this.conciService.ListarAudiencias(request).subscribe({
      next: (response) => this.procesarRespuestaAudiencia(response),
      error: (error) => console.log(`CargaListaSolicitud.Error ${JSON.stringify(error)}`)
    });
  }

  private procesarRespuestaAudiencia(response: any): void {
    console.log(response.data);
    if (response.data) {
      let responsedata = response.data as Audiencia[];
      // this.detnotificaciones = responsedata;
      this.AudienciaSource.data = responsedata; // Asignar los datos a la propiedad data
      this.totalRows = responsedata.length;
    } else {
      this.AudienciaSource.data = [];
      this.totalRows = 0;
    }
  }
  public filtrarActas(numeroFilas: number = 0, numeroPaginaActual: number = 0) {
    this.currentPage = numeroPaginaActual;
    this.pageSize = numeroFilas;
    const request = this.crearRequestActa();
    this.isLoadingResults = true;
    console.log(request);
    this.conciService.ListarActas(request).subscribe({
      next: (response) => this.procesarRespuestaActas(response),
      error: (error) => console.log(`CargaListaSolicitud.Error ${JSON.stringify(error)}`)
    });
  }

  private procesarRespuestaActas(response: any): void {
    console.log(response.data);
    if (response.data) {
      let responsedata = response.data as Acta[];
      // this.detnotificaciones = responsedata;
      this.ActaSource.data = responsedata; // Asignar los datos a la propiedad data
      this.totalRows = responsedata.length;
    } else {
      this.ActaSource.data = [];
      this.totalRows = 0;
    }
  }

  goBack(): void {
    this.router.navigate(['/conciliacion']); // Puedes cambiar '/' a la ruta a la que deseas retroceder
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

  descargarPDF(nombreArchivo: string): void {
    console.log(nombreArchivo);
    this.archivoService.descargarArchivo(nombreArchivo)
      .subscribe(
        (blob: Blob) => {
          // Crea un objeto URL para el blob y crea un enlace para descargar el archivo
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          document.body.appendChild(a);
          a.href = url;
          a.download = nombreArchivo; // Puedes cambiar el nombre del archivo si lo deseas
          a.click();
          window.URL.revokeObjectURL(url); // Liberar el objeto URL cuando ya no sea necesario
        },
        error => {
          console.error('Error al descargar el archivo', error);
          // Manejar el error según sea necesario
        }
      );
  }
}