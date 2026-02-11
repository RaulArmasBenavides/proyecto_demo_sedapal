import { Component, OnInit, Inject } from '@angular/core';
import { Notificacion } from 'src/app/core/model/notificaciones/notificacion.model';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NotificacionService } from 'src/app/services/notificaciones/notificacion.service';
import { NotificacionRequestModel } from 'src/app/core/model/notificaciones/notificacionrequest.model';
import { saveAs } from 'src/app/shared/helpers/file.helper';
import { AlertHelper } from 'src/app/core/utils/alert.helper';
import { MatTableDataSource } from '@angular/material';
import { SeguimientoRequestModel } from 'src/app/core/model/notificaciones/seguimientorequest.model';
import { DescargoRequestModel } from 'src/app/core/model/notificaciones/descargorequest.model';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material';
import { Descargo } from 'src/app/core/model/notificaciones/descargo.model';
import { ArchivoService } from 'src/app/services/archivo/archivo.service';

@Component({
  selector: 'app-listado-notificacion',
  templateUrl: './listado-documento.component.html',
  styleUrls: ['./listado-documento.component.css']
})
export class ListadoDocumentoComponent implements OnInit {


  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private notifService: NotificacionService,
    private archivoService: ArchivoService,
    private alertService: AlertHelper,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<ListadoDocumentoComponent>,) { }

  public descargoBusqueda: FormGroup;

  isLoadingResults = false;
  cantidadRegistros: number = 0;
  currentPage: number = 0;
  pageSize: number = 5;
  totalRows = 0;
  public notificacionesSource = new MatTableDataSource<Descargo>([]);
  notificaciones: Descargo[] = [];
  displayedColumns: string[] = ['codArea', 'fechaRespuesta', 'comentarios', 'actions'];
  idSeguimiento: number;
  ngOnInit() {

    this.descargoBusqueda = this.formBuilder.group({
      idSeguimiento: this.idSeguimiento,
    });
    console.log(this.descargoBusqueda);
    console.log(this.data.idSeguimiento);
    this.idSeguimiento = this.data.idSeguimiento;
    console.log(this.idSeguimiento);
    this.filtrarNotificaciones();
  }

  private crearRequestListaSolicitud(): DescargoRequestModel {
    const filtros = this.descargoBusqueda.value;
    return new DescargoRequestModel({
      p_intStartIndex: this.currentPage,
      p_intPageSize: this.pageSize,
      idSeguimiento: this.idSeguimiento,
    });
  }
  public filtrarNotificaciones(numeroFilas: number = 0, numeroPaginaActual: number = 0) {
    this.currentPage = numeroPaginaActual; // pageIndex comienza en 0
    this.pageSize = numeroFilas;
    const request = this.crearRequestListaSolicitud();
    this.isLoadingResults = true;
    this.notifService.ListarDescargo(request).subscribe({
      next: (response) => this.procesarRespuesta(response),
      error: (error) => console.log(`filtrarNotificaciones.Error ${JSON.stringify(error)}`) //this.manejarErrorCargaListaSolicitud(error)
    });

  }

  private procesarRespuesta(response: any): void {
    console.log(response.data);
    if (response.data) {
      let responsedata = response.data as Descargo[];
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
    const formatoFecha = fechaActual.toISOString().split('T')[0];
    return formatoFecha;
  }

  limpiarFiltros() {
    this.descargoBusqueda.reset({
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

  /*Exportar(){
    const request = this.crearRequestListaSolicitud();
    this.isLoadingResults = true;
    this.notifService.Exportar(request).subscribe({
    next: (response) => this.procesarRespuestaExcel(response),
    error: (error) =>  console.log(`filtrarNotificaciones.Error ${JSON.stringify(error)}`) //this.manejarErrorCargaListaSolicitud(error)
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
  }*/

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

  cerrarModal() {
    // Puedes agregar lógica adicional aquí antes de cerrar el modal si es necesario
    this.dialogRef.close();
  }
}