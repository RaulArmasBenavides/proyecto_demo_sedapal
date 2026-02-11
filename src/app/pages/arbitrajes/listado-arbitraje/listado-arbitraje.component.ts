import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatTableDataSource } from '@angular/material';
import { Router } from '@angular/router';
import { Arbitraje } from 'src/app/core/model/arbitrajes/arbitraje.model';
import { ArbitrajeRequestModel } from 'src/app/core/model/arbitrajes/arbitrajerequest.model';
import { SeguimientoArbRequestModel } from 'src/app/core/model/arbitrajes/seguimientoarbrequest.model';
import { AlertHelper } from 'src/app/core/utils/alert.helper';
import { TiposCombos } from 'src/app/core/utils/constants';
import { AdministracionService } from 'src/app/services/administracion/administracion.service';
import { ArbitrajeService } from 'src/app/services/arbitrajes/arbitraje.service';
import { MantenimientoService } from 'src/app/services/mantenimiento/mantenimiento.service';
import { saveAs } from 'src/app/shared/helpers/file.helper';

@Component({
  selector: 'app-listado-arbitraje',
  templateUrl: './listado-arbitraje.component.html',
  styleUrls: ['./listado-arbitraje.component.css']
})
export class ListadoArbitrajeComponent implements OnInit {
  public ArbitrajeSource = new MatTableDataSource<Arbitraje>([]);
  public notifBusqueda: FormGroup;
  notificaciones: Arbitraje[] = [];
  isLoadingResults = false;
  totalRows: number = 0;
  currentPage: number = 0;
  pageSize: number = 5;
  listTipoArbitraje: any;
  codPerfil: any;
  condicionParaHabilitarBoton: boolean = false;
  listEstados: any;
  constructor(private router: Router,
    private formBuilder: FormBuilder,
    private arbitrajeService: ArbitrajeService,
    private administracionService: AdministracionService,
    private alertService: AlertHelper,) { }
  displayedColumns: string[] = [
    //  'nro',
    'numeroExpediente',
    'fechaIngreso',
    'centroArbitraje',
    'conciliacionExtrajudicial',
    'proceso',
    'contrato',
    'estado',
    'actions'];

  ngOnInit() {
    this.codPerfil = sessionStorage.getItem('USER_DATA');
    const objeto = JSON.parse(this.codPerfil);
    console.log(objeto.codPerfil);
    if (objeto.codPerfil == this.arbitrajeService.codPerfil) {
      console.log(objeto.codPerfil);
      console.log(this.arbitrajeService.codPerfil);
      this.condicionParaHabilitarBoton = true;
    }
    this.notifBusqueda = this.formBuilder.group({
      numExpedienteLaboral: [''],
      contratista: [''],
      fechaSolicitudDesde: [this.obtenerFechaActual()],
      fechaSolicitudHasta: [this.obtenerFechaActual()],
      nroContrato: [''],
      tipoArbitraje: [''],
      estado: [],
    });
    this.filtrarArbitrajes(0, 0);
    this.ListarCombo();
    this.loadEstado();
  }

  ListarCombo() {
    this.administracionService.ListarCombos(TiposCombos.TIPO_ARBITRAJE)
      .subscribe({
        next: (res: any) => {
          this.listTipoArbitraje = res.data;
        },
        error: (error) => console.error(error)
      });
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
  private crearRequestListaSolicitud(): ArbitrajeRequestModel {
    const filtros = this.notifBusqueda.value;
    return new ArbitrajeRequestModel({
      numExpedienteLaboral: filtros.numExpedienteLaboral,
      contratista: filtros.contratista,
      fechaSolicitudDesde: filtros.fechaSolicitudDesde,
      fechaSolicitudHasta: filtros.fechaSolicitudHasta,
      nroContrato: filtros.nroContrato,
      estado: filtros.estado
    });
  }
  public filtrarArbitrajes(numeroFilas: number = 0, numeroPaginaActual: number = 0) {
    this.currentPage = numeroPaginaActual;
    this.pageSize = numeroFilas;
    const request = this.crearRequestListaSolicitud();
    this.isLoadingResults = true;
    this.arbitrajeService.ListarArbitrajes(request).subscribe({
      next: (response) => this.procesarRespuesta(response),
      error: (error) => console.log(`CargaListaSolicitud.Error ${JSON.stringify(error)}`) //this.manejarErrorCargaListaSolicitud(error)
    });
  }

  private procesarRespuesta(response: any): void {
    if (response.data) {
      let responsedata = response.data as Arbitraje[];
      this.notificaciones = responsedata;
      this.ArbitrajeSource.data = responsedata;
      this.totalRows = responsedata.length;
    } else {
      this.notificaciones = [];
      this.totalRows = 0;
    }
  }

  limpiarFiltros() {
    this.notifBusqueda.reset({
      numExpedienteLaboral: [''],
      contratista: [''],
      fechaSolicitudDesde: [this.obtenerFechaActual()],
      fechaSolicitudHasta: [this.obtenerFechaActual()],
      nroContrato: [''],
      tipoArbitraje: [''],
      estado: [''],
    });
    this.filtrarArbitrajes();
  }

  crearArbitraje() {
    this.router.navigate(['arbitrajes/create-arbitraje']);
  }

  verDetalle(registro: number, anio: number, idArbitraje: number) {
    this.router.navigate(['arbitrajes/detalle-arbitraje'], {
      queryParams: {
        registro: registro,
        anio: anio,
        idArbitraje: idArbitraje,
      }
    });
  }

  Exportar() {
    const request = this.crearRequestListaSolicitud();
    this.isLoadingResults = true;
    this.arbitrajeService.Exportar(request).subscribe({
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
    saveAs(blob, `ReporteBandejaArbitrajes.xlsx`);
  }

  public verDetalleArbitraje(numeroExpediente: number, anio: number) {
    this.router.navigate(['arbitraje/detalle-seguimiento'], {
      queryParams: {
        numeroExpediente: numeroExpediente,
        anio: anio.toString()
      }
    });
  }

  obtenerFechaActual(): string {
    const fechaActual = new Date();
    const formatoFecha = fechaActual.toISOString().split('T')[0];
    return formatoFecha;
  }

}
