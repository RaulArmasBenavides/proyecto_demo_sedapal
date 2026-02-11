import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Audiencia } from 'src/app/core/model/conciliacion/audiencia.model';
import { ConciliacionService } from 'src/app/services/conciliacion/conciliacion.service';
import { MatDialog, MatTableDataSource } from '@angular/material';
import { SesionRequestModel } from 'src/app/core/model/conciliacion/sesionrequest.model';
import { Sesion } from 'src/app/core/model/conciliacion/sesion.model';
import { CreateSesionComponent } from '../create-sesion/create-sesion.component';
import { createSesion } from 'src/app/core/model/conciliacion/createSesion.model';
import { ArchivoService } from 'src/app/services/archivo/archivo.service';

@Component({
  selector: 'app-detalle-sesiones',
  templateUrl: './detalle-sesiones.component.html',
  styleUrls: ['./detalle-sesiones.component.css']
})
export class DetalleSesionesComponent implements OnInit {

  constructor(private route: ActivatedRoute, private conService: ConciliacionService,private router: Router,
    private dialog: MatDialog,
    private archivoService: ArchivoService,) { }
  sesionForm: FormGroup;
  registro: number;
  anio: number;
  idAudienciaConciliacion: number;
  audiencia: Audiencia;
  displayedColumns: string[] = ['nroSesion', 'fechaSesion', 'observaciones', 'actions'];
  isLoadingResults = false;
  totalRows: number = 0;
  currentPage: number = 0;
  pageSize: number = 5;
  public SesionSource = new MatTableDataSource<Sesion>([]);
  numConciliacion: string;
  codPerfil: any;
  condicionParaHabilitarBoton: boolean = false;
  ngOnInit() {
    this.codPerfil = sessionStorage.getItem('USER_DATA');
    const objeto = JSON.parse(this.codPerfil);
    console.log(objeto.codPerfil);
    if(objeto.codPerfil == this.conService.codPerfil){
      console.log(objeto.codPerfil);
      console.log(this.conService.codPerfil);
      this.condicionParaHabilitarBoton = true;
    }
    this.sesionForm = new FormGroup({
      nroInvitacion: new FormControl(''),
      fechaNotificacion: new FormControl(''),
      remitente: new FormControl(''),
      numExpedienteNotificacion: new FormControl(''),
      fechaAudiencia: new FormControl(''),
    });
    this.route.queryParams.subscribe(params => {
      this.registro = params['registro'];
      this.anio = params["anio"];
      this.idAudienciaConciliacion = params["idAudienciaConciliacion"];
      this.BuscarSesion(this.registro, this.anio, this.idAudienciaConciliacion);
    });
    this.filtrarSesion(0,0);
  }
  BuscarSesion(registro: number, anio: number, idAudienciaConciliacion: number) {
    // Utiliza tu servicio para cargar la audiencia desde la base de datos
    this.conService.CargarAudiencia(registro, anio, idAudienciaConciliacion).subscribe(
      (response) => {
        this.audiencia = response.data[0]; // Asigna la audiencia al componente
        console.log(this.audiencia);
        this.numConciliacion = this.audiencia.numExpedienteConciliacion;
        console.log(this.numConciliacion);
        console.log(response.data.registro);
        // Parsear la fecha manualmente
        // Utiliza patchValue para asignar los valores al formulario
        this.sesionForm.patchValue({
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
  private formatFecha(fecha: string): string {
    const parts = fecha.split('/');
    console.log(parts);
    if (parts.length === 3) {
      return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
    console.log(fecha);
    return fecha; // Devuelve la fecha sin cambios si el formato no es válido
  }
  public filtrarSesion(numeroFilas: number = 0, numeroPaginaActual: number = 0) {
    this.currentPage = numeroPaginaActual;
    this.pageSize = numeroFilas;
    const request = this.crearRequestSesion();
    this.isLoadingResults = true;
    console.log(request);
    this.conService.ListarSesiones(request).subscribe({
      next: (response) => this.procesarRespuestaSesion(response),
      error: (error) => console.log(`CargaListaSolicitud.Error ${JSON.stringify(error)}`)
    });
  }

  private procesarRespuestaSesion(response: any): void {
    console.log(response.data);
    if (response.data) {
      let responsedata = response.data as Sesion[];
      // this.detnotificaciones = responsedata;
      this.SesionSource.data = responsedata; // Asignar los datos a la propiedad data
      this.totalRows = responsedata.length;
    } else {
      this.SesionSource.data = [];
      this.totalRows = 0;
    }
  }

  private crearRequestSesion(): SesionRequestModel {
    return new SesionRequestModel({
      registro: this.registro,
      anio: this.anio,
    });
  }
  goBack(): void {
    const parametros = {
      registro: this.registro,
      anio: this.anio
    };

    this.router.navigate(['/conciliacion/detalle-seguimiento'], { queryParams: parametros });
  }

  crearSesion() {
    this.dialog.open(CreateSesionComponent, {
      width: '49rem',
      height: '40rem',
    });
  }

  editarSesion(elemento: createSesion): void {
    console.log(elemento);
    // Puedes abrir el diálogo de edición aquí y pasar el elemento como datos iniciales
    const dialogRef = this.dialog.open(CreateSesionComponent, {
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
