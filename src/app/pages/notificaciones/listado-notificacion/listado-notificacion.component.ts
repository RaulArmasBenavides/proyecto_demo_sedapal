import { Component, OnInit } from '@angular/core';
import { Notificacion } from 'src/app/core/model/notificaciones/notificacion.model';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NotificacionService } from 'src/app/services/notificaciones/notificacion.service';
import { NotificacionRequestModel } from 'src/app/core/model/notificaciones/notificacionrequest.model';
import { saveAs } from 'src/app/shared/helpers/file.helper';
import { AlertHelper } from 'src/app/core/utils/alert.helper';
import { MatTableDataSource } from '@angular/material';
import { SeguimientoRequestModel } from 'src/app/core/model/notificaciones/seguimientorequest.model';
import { AdministracionService } from 'src/app/services/administracion/administracion.service';
import { TiposCombos } from 'src/app/core/utils/constants';
@Component({
  selector: 'app-listado-notificacion',
  templateUrl: './listado-notificacion.component.html',
  styleUrls: ['./listado-notificacion.component.css']
})
export class ListadoNotificacionComponent implements OnInit {


  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private notifService: NotificacionService,
    private alertService: AlertHelper,
    private administracionService: AdministracionService) { }

  public notifBusqueda: FormGroup;

  isLoadingResults = false;
  cantidadRegistros: number = 0;
  currentPage: number = 0;
  pageSize: number = 5;
  totalRows = 0;
  public notificacionesSource = new MatTableDataSource<Notificacion>([]);
  notificaciones: Notificacion[] = [];
  displayedColumns: string[] = ['registro', 'ano', 'numeroDeNotificacion', 'remitente', 'fechaDeRecepcion', 'fechaDeNotificacion', 'ccseOrigen', 'monto', 'tipologiaDeInfraccion', 'estado', 'actions', 'trazabilidad'];
  codPerfil: any;
  condicionParaHabilitarBoton: boolean = false;
  listEstados: any;
  ngOnInit() {
    this.codPerfil = sessionStorage.getItem('USER_DATA');
    const objeto = JSON.parse(this.codPerfil);
    console.log(objeto.codPerfil);
    if (objeto.codPerfil == this.notifService.codPerfil) {
      console.log(objeto.codPerfil);
      console.log(this.notifService.codPerfil);
      this.condicionParaHabilitarBoton = true;
    }
    this.notifBusqueda = this.formBuilder.group({
      NumeroNotificacion: [''],
      Remitente: [''],
      Estado: [''],
      FechaRecepcionDesde: [this.obtenerFechaActual(), [Validators.required]],
      FechaRecepcionHasta: [this.obtenerFechaActual(), [Validators.required]],
    });

    this.loadEstado();
    this.filtrarNotificaciones();
  }
  validateInputRemitente(event: any) {
    const input = event.target.value;

    // Permite letras y números, hasta un máximo de 20 caracteres
    if (!/^[a-zA-Z0-9]{0,20}$/.test(input)) {
      this.notifBusqueda.patchValue({
        Remitente: input.replace(/[^a-zA-Z0-9]/g, '').substring(0, 20)
      });
    }
  }
  private crearRequestListaSolicitud(): NotificacionRequestModel {
    const filtros = this.notifBusqueda.value;
    return new NotificacionRequestModel({
      p_intStartIndex: this.currentPage,
      p_intPageSize: this.pageSize,
      NumeroNotificacion: filtros.NumeroNotificacion,
      Remitente: filtros.Remitente,
      Estado: filtros.Estado,
      FechaRecepcionDesde: filtros.FechaRecepcionDesde,
      FechaRecepcionHasta: filtros.FechaRecepcionHasta
    });
  }
  public filtrarNotificaciones(numeroFilas: number = 0, numeroPaginaActual: number = 0) {
    this.currentPage = numeroPaginaActual; // pageIndex comienza en 0
    this.pageSize = numeroFilas;
    const request = this.crearRequestListaSolicitud();
    this.isLoadingResults = true;
    this.notifService.ListarNotificacion(request).subscribe({
      next: (response) => this.procesarRespuesta(response),
      error: (error) => console.log(`filtrarNotificaciones.Error ${JSON.stringify(error)}`) //this.manejarErrorCargaListaSolicitud(error)
    });

  }

  private procesarRespuesta(response: any): void {
    console.log(response.data);
    if (response.data) {
      let responsedata = response.data as Notificacion[];
      this.notificaciones = responsedata;
      this.notificacionesSource.data = responsedata;
      this.totalRows = responsedata.length;
      console.log(this.notificacionesSource.data);
    } else {
      this.notificaciones = [];
      this.cantidadRegistros = 0;
    }
  }


  obtenerFechaActual(): string {
    const fechaActual = new Date();
    console.log(fechaActual);
    const formatoFecha = fechaActual.toISOString().split('T')[0];
    console.log(formatoFecha);
    return formatoFecha;
  }

  limpiarFiltros() {
    this.notifBusqueda.reset({
      NumeroNotificacion: [''],
      Remitente: [''],
      Estado: [''],
      FechaRecepcionDesde: this.obtenerFechaActual(),
      FechaRecepcionHasta: this.obtenerFechaActual(),
    });
  }

  crearNotificiacion() {
    this.router.navigate(['notificaciones/create-notificacion']);
  }

  /*verSeguimiento(){
    this.router.navigate(['notificaciones/detalle-seguimiento'] );
  }*/

  verTrazabilidad() {
    this.router.navigate(['notificaciones/detalle-trazabilidad']);
  }

  Exportar() {
    const request = this.crearRequestListaSolicitud();
    this.isLoadingResults = true;
    this.notifService.Exportar(request).subscribe({
      next: (response) => this.procesarRespuestaExcel(response),
      error: (error) => console.log(`filtrarNotificaciones.Error ${JSON.stringify(error)}`) //this.manejarErrorCargaListaSolicitud(error)
    });
  }

  private procesarRespuestaExcel(response: any): void {
    if (response) {
      this.downloadFile(response);
      this.alertService.BottonCenter("Se descargó el archivo con éxito", "success");
    }
  }

  downloadFile(data: any) {
    const blob = new Blob([data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    saveAs(blob, `ReporteBandejaNotificaciones.xlsx`);
  }

  public verDetalleSeguimiento(registro: number, ano: number) {

    // Navegar a la página 'notificaciones/detalle-seguimiento' con parámetros
    this.router.navigate(['notificaciones/detalle-seguimiento'], {
      queryParams: {
        registro: registro,
        ano: ano,
      }
    });

  }

  public verDetalleTrazabilidad(registro: number, ano: number) {

    // Navegar a la página 'notificaciones/detalle-seguimiento' con parámetros
    this.router.navigate(['notificaciones/detalle-trazabilidad'], {
      queryParams: {
        registro: registro,
        ano: ano,
      }
    });

  }

  selectRow(notificacion: Notificacion) {
    // Lógica para seleccionar la fila
    console.log('Fila seleccionada:', notificacion);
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