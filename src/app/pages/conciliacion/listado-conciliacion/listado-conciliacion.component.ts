import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { Conciliacion } from 'src/app/core/model/conciliacion/conciliacion.model';
import { ConciliacionRequestModel } from 'src/app/core/model/conciliacion/conciliacionrequest.model';
import { SeguimientoConRequestModel } from 'src/app/core/model/conciliacion/seguimientoconrequest.model';
import { SeguimientoRequestModel } from 'src/app/core/model/notificaciones/seguimientorequest.model';
import { AlertHelper } from 'src/app/core/utils/alert.helper';
import { TiposCombos } from 'src/app/core/utils/constants';
import { AdministracionService } from 'src/app/services/administracion/administracion.service';
import { ConciliacionService } from 'src/app/services/conciliacion/conciliacion.service';
import { saveAs } from 'src/app/shared/helpers/file.helper';

@Component({
  selector: 'app-listado-conciliacion',
  templateUrl: './listado-conciliacion.component.html',
  styleUrls: ['./listado-conciliacion.component.css']
})
export class ListadoConciliacionComponent implements OnInit {
  public notifBusqueda :FormGroup;

  isLoadingResults = false;
  cantidadRegistros: number = 0;
  currentPage: number = 0;
  pageSize: number = 5;
  totalRows = 0;
  filtroRegistro: string = '';
  filtroNumeroNotificacion: string = '';
  filtroRemitente: string = '';
  filtroFechaRecepcion: string = '';
  filtroEstado: string = '';
  public notificacionesSource = new MatTableDataSource<Conciliacion>([]);
  notificaciones: Conciliacion[] = [];
  codPerfil: any;
  condicionParaHabilitarBoton: boolean = false;
  listEstados: any;
  constructor(private router: Router,
    private formBuilder: FormBuilder,
    private conciService :  ConciliacionService,
    private alertService : AlertHelper,
    private administracionService: AdministracionService) { }
    displayedColumns: string[] = ['nroConciliacion','solicitante','fechaIngreso', 'contrato', 'estado','proceso', 'arbitraje','actions'];
  ngOnInit() {
    this.codPerfil = sessionStorage.getItem('USER_DATA');
    const objeto = JSON.parse(this.codPerfil);
    console.log(objeto.codPerfil);
    if(objeto.codPerfil == this.conciService.codPerfil){
      console.log(objeto.codPerfil);
      console.log(this.conciService.codPerfil);
      this.condicionParaHabilitarBoton = true;
    }
    this.notifBusqueda = this.formBuilder.group({
      nroConciliacion: [''],
      solicitante: [''],
      fechaIngresoDesde : [this.obtenerFechaActual()],
      fechaIngresoHasta  : [this.obtenerFechaActual()],
      estado: [''],
      arbitraje: [''],
      Estado : ['']
    });
    this.loadEstado();
    this.filtrarConciliaciones(0,0);
   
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
  validateInputSolicitante(event: any) {
    const input = event.target.value;
  
    // Permite letras y números, hasta un máximo de 20 caracteres
    if (!/^[a-zA-Z0-9]{0,20}$/.test(input)) {
      this.notifBusqueda.patchValue({
        solicitante: input.replace(/[^a-zA-Z0-9]/g, '').substring(0, 20)
      });
    }
  }
  private crearRequestListaConciliaciones(): ConciliacionRequestModel {
    const filtros = this.notifBusqueda.value;
    return new ConciliacionRequestModel({
      nroConciliacion: filtros.nroConciliacion,
      solicitante: filtros.solicitante,
      estado: filtros.estado,
      fechaIngresoDesde : filtros.fechaIngresoDesde,
      fechaIngresoHasta : filtros.fechaIngresoHasta,
      arbitraje :filtros.arbitraje
    });
  }
  public filtrarConciliaciones(numeroFilas: number = 0, numeroPaginaActual: number = 0) {
    this.currentPage = numeroPaginaActual;  
    this.pageSize = numeroFilas;
    const request = this.crearRequestListaConciliaciones();
    this.isLoadingResults = true;
    this.conciService.ListarConciliaciones(request).subscribe({
      next: (response) => this.procesarRespuesta(response),
      error: (error) =>  console.log(`CargaListaSolicitud.Error ${JSON.stringify(error)}`) //this.manejarErrorCargaListaSolicitud(error)
    });
  }

  private procesarRespuesta(response: any): void {
    if (response.data) {
      let responsedata = response.data  as Conciliacion[];
      this.notificaciones = responsedata;
      this.notificacionesSource.data = responsedata;
      this.totalRows = responsedata.length;
    } else {
      this.notificaciones= [];
      this.cantidadRegistros = 0;
    }
  }

 
  limpiarFiltros() {
    this.notifBusqueda.reset({
      nroConciliacion: [''],
      solicitante: [''],
      Estado: [''],
      fechaIngresoDesde: this.obtenerFechaActual(),
      fechaIngresoHasta: this.obtenerFechaActual(),
    });
    this.filtrarConciliaciones();
  }

  crearNotificiacion(){
    this.router.navigate(['conciliacion/create-conciliacion'] );
  }

  public verDetalleConciliacion(registro: number, anio: number) {
    this.router.navigate(['conciliacion/detalle-seguimiento'], {
      queryParams: {
        registro: registro,
        anio: anio
      }
    });
  }

  verTrazabilidad(){
    this.router.navigate(['notificaciones/detalle-trazabilidad'] );
  }

  Exportar(){
    const request = this.crearRequestListaConciliaciones();
    this.isLoadingResults = true;
    this.conciService.Exportar(request).subscribe({
    next: (response) => this.procesarRespuestaExcel(response),
    error: (error) =>  this.alertService.BottonCenter(`filtrarNotificaciones.Error ${JSON.stringify(error)}`,"warning") //this.manejarErrorCargaListaSolicitud(error)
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
    saveAs(blob, `ReporteBandejaConciliaciones.xlsx`);
  }

  obtenerFechaActual(): string {
    const fechaActual = new Date();
    const formatoFecha = fechaActual.toISOString().split('T')[0];
    return formatoFecha;
  }
}