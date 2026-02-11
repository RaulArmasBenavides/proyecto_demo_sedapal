import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { MatDateFormats, MatDialog, MatTableDataSource } from '@angular/material';
import { Router, ActivatedRoute } from '@angular/router';
import { SeguimientoArbRequestModel } from 'src/app/core/model/arbitrajes/seguimientoarbrequest.model';
import { DetalleNotificacion } from 'src/app/core/model/notificaciones/detalle-notificacion.model';
import { AlertHelper } from 'src/app/core/utils/alert.helper';
import { ArbitrajeService } from 'src/app/services/arbitrajes/arbitraje.service';
import { NotificacionService } from 'src/app/services/notificaciones/notificacion.service';
import { CreateDescargoComponent } from '../../notificaciones/create-descargo/create-descargo.component';
import { ListadoDocumentoComponent } from '../../notificaciones/listado-documento/listado-documento.component';
import { CreateSeguimientoComponent } from '../../notificaciones/create-seguimiento/create-seguimiento.component';
import { SeguimientoRequestModel } from 'src/app/core/model/notificaciones/seguimientorequest.model';
import { CreateAtencionComponent } from '../../notificaciones/create-atencion/create-atencion.component';
import { CreateEtapaComponent } from '../create-etapa/create-etapa.component';
import { DetalleArbitrajeRequestModel } from 'src/app/core/model/arbitrajes/detalleArbitrajeRequest.model';
import { DetalleEtapaArbitraje } from 'src/app/core/model/arbitrajes/detalleetaparequest.model';
import { ArchivoService } from 'src/app/services/archivo/archivo.service';

@Component({
  selector: 'app-detalle-arbitraje',
  templateUrl: './detalle-arbitraje.component.html',
  styleUrls: ['./detalle-arbitraje.component.css']
})
export class DetalleArbitrajeComponent implements OnInit {
  detTipoEtapa: DetalleEtapaArbitraje[] = [];
  public detallesSource = new MatTableDataSource<DetalleEtapaArbitraje>([]);
  solicitudForm: FormGroup;
  isLoadingResults = false;
  totalRows: number = 0;
  currentPage: number = 0;
  pageSize: number = 5;
  displayedColumns: string[] = [
    'tipoEtapa',
    'actions'];
  registro: number;
  anio: number;
  nroExpedienteArbitral: number;
  id: number;
  codPerfil: any;
  condicionParaHabilitarBoton: boolean = false;
  constructor(
    private router: Router,
    private dialog: MatDialog,
    private arbitrajeService: ArbitrajeService,
    private notifService: NotificacionService,
    private alertService: AlertHelper,
    private route: ActivatedRoute,
    private archivoService: ArchivoService,
  ) { }
  public dateFormats: MatDateFormats = {
    parse: {
      dateInput: 'DD/MM/YYYY',
    },
    display: {
      dateInput: 'DD/MM/YYYY',
      monthYearLabel: 'MMMM YYYY',
      dateA11yLabel: 'DD/MM/YYYY',
      monthYearA11yLabel: 'MMMM YYYY',
    },
  };

  ngOnInit() {
    this.codPerfil = sessionStorage.getItem('USER_DATA');
    const objeto = JSON.parse(this.codPerfil);
    console.log(objeto.codPerfil);
    if(objeto.codPerfil == this.arbitrajeService.codPerfil){
      console.log(objeto.codPerfil);
      console.log(this.arbitrajeService.codPerfil);
      this.condicionParaHabilitarBoton = true;
    }
    this.solicitudForm = new FormGroup({
      nroExpedienteArbitral: new FormControl(''),
      centroArbitraje: new FormControl(''),
      tipoArbitraje: new FormControl(''),
      abogado: new FormControl(''),
      procesoSeleccion: new FormControl(''),
      fechaSolicitud: new FormControl(''),
      numeroConciliacion: new FormControl(''),
      contratista: new FormControl(''),
      contingencia: new FormControl(''),
      estado: new FormControl('')
    });


    this.route.queryParams.subscribe(params => {
      this.registro = params['registro'];
      this.anio = params['anio'];
      this.id = params['id'];

      this.BuscarSolicitud(this.registro, this.anio);
    });
    this.filtrarSeguimiento(0, 0);
  }

  BuscarSolicitud(registro: number, anio: number) {
    const request: DetalleArbitrajeRequestModel = {
      registro: registro,
      anio: anio,
    };
    this.arbitrajeService.DetalleArbitraje(request)
      .subscribe(req => {
        if (!req) {
          this.alertService.BottonCenter("No se pudo obtener datos del arbitraje buscado", "warning");
          return;
        }
        var data = req.data;
        const { nroExpedienteArbitral,
        centroArbitraje,
        tipoArbitraje,
        abogado,
        procesoSeleccion,
        fechaSolicitud,
        numeroConciliacion,
        contratista,
        contingencia,
        estado } = data;
        console.log(req.data.estado);
        //const fechaSolicitudFormateada = this.formatFecha(fechaSolicitud);
        console.log(data);
        this.solicitudForm.patchValue({
          nroExpedienteArbitral,
        centroArbitraje,
        tipoArbitraje,
        abogado: abogado || 'SIN DATOS',
        procesoSeleccion,
        fechaSolicitud,
        numeroConciliacion,
        contratista: contratista ||  'SIN DATOS',
        contingencia,
        estado
        });
      });
  }

  crearAtencion() {
    this.dialog.open(CreateAtencionComponent, {
      width: '49rem',
      height: '40rem',
    });
  }
  crearEtapa() {
    this.dialog.open(CreateEtapaComponent, {
      width: '49rem',
      height: '40rem',
      panelClass: 'cdk-overlay-container',
    });
  }

  crearDescargo(idSeguimiento: number): void {
    // Puedes abrir el diálogo de creación de descargo aquí y pasar el idSeguimiento como dato inicial
    const dialogRef = this.dialog.open(CreateDescargoComponent, {
      width: '49rem',
      height: '40rem',
      data: { idSeguimiento: idSeguimiento }
    });

    dialogRef.afterClosed().subscribe(result => {
      // Aquí puedes manejar el resultado después de cerrar el diálogo de creación de descargo si es necesario
      if (result) {
        console.log('Creación de Descargo completada:', result);
        // Puedes realizar acciones adicionales si es necesario
      }
    });
  }


  verDescargo(): void {
    // Puedes abrir el diálogo de edición aquí y pasar el elemento como datos iniciales
    this.dialog.open(ListadoDocumentoComponent, {
      width: '49rem',
      height: '40rem',
    });
  }
  editarSeguimiento() {
    this.dialog.open(CreateSeguimientoComponent, {
      width: '49rem',
      height: '40rem',
    })
  }

  goBack(): void {
    this.router.navigate(['/arbitrajes']);
  }
  private crearRequestListaSolicitud(): DetalleArbitrajeRequestModel {
    return new DetalleArbitrajeRequestModel({
      registro: this.registro,
      anio: this.anio,
    });
  }
  public filtrarSeguimiento(numeroFilas: number = 0, numeroPaginaActual: number = 0) {
    this.currentPage = numeroPaginaActual;
    this.pageSize = numeroFilas;
    const request = this.crearRequestListaSolicitud();
    this.isLoadingResults = true;
    this.arbitrajeService.ListarEtapa(request).subscribe({
      next: (response) => this.procesarRespuesta(response),
      error: (error) => console.log(`CargaListaSolicitud.Error ${JSON.stringify(error)}`)
    });
  }

  private procesarRespuesta(response: any): void {
    console.log(response.data);
    if (response.data) {
      let responsedata = response.data as DetalleEtapaArbitraje[];
      this.detTipoEtapa = responsedata;
      this.detallesSource.data = responsedata;
      this.totalRows = responsedata.length;
    } else {
      this.detTipoEtapa = [];
      this.totalRows = 0;
    }
  }

  verTrazabilidad(registro: number, ano: number) {
    // Navegar a la página 'notificaciones/detalle-seguimiento' con parámetros
    this.router.navigate(['notificaciones/detalle-trazabilidad'], {
      queryParams: {
        registro: registro,
        ano: ano,
      }
    });
  }
  editarSerguimiento(elemento: DetalleArbitrajeComponent): void {
    console.log(elemento);
    // Puedes abrir el diálogo de edición aquí y pasar el elemento como datos iniciales
    const dialogRef = this.dialog.open(CreateEtapaComponent, {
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
