import { Component, OnInit } from '@angular/core';
import { DetalleNotificacion } from 'src/app/core/model/notificaciones/detalle-notificacion.model';
// Importar funciones de Bootstrap
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NotificacionService } from 'src/app/services/notificaciones/notificacion.service';
import { SeguimientoRequestModel } from 'src/app/core/model/notificaciones/seguimientorequest.model';
import { MatDialog, MatTableDataSource } from '@angular/material';
import { CreateSeguimientoComponent } from '../create-seguimiento/create-seguimiento.component';
import { CreateAtencionComponent } from '../create-atencion/create-atencion.component';
import { AlertHelper } from 'src/app/core/utils/alert.helper';
import { MatDateFormats } from '@angular/material';
import { CreateDescargoComponent } from '../create-descargo/create-descargo.component'; 
import { ListadoDocumentoComponent } from '../listado-documento/listado-documento.component';

@Component({
  selector: 'app-detalle-seguimiento',
  templateUrl: './detalle-seguimiento.component.html',
  styleUrls: ['./detalle-seguimiento.component.css'],
})
export class DetalleSeguimientoComponent implements OnInit {
  detnotificaciones: DetalleNotificacion[] = [];
  public detallesSource = new MatTableDataSource<DetalleNotificacion>([]);
  notificacionForm: FormGroup;
  isLoadingResults = false;
  totalRows: number = 0;
  currentPage: number = 0;
  pageSize: number = 5;
  displayedColumns: string[] = ['nroPas', 'procedimiento', 'fechaPas', 'fechaRecepcion', 'fechaVencimiento', 'estado', 'actions'];
  registro: number;
  ano: number;
  codPerfil: any;
  codPerfilArea: any;
  condicionParaHabilitarBoton: boolean = false;
  condicionParaHabilitarBotonArea: boolean = false;
  constructor(
    private router: Router,
    private dialog: MatDialog,
    private notifService: NotificacionService,
    private alertService: AlertHelper,
    private route: ActivatedRoute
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
    this.codPerfilArea = sessionStorage.getItem('USER_DATA');
    const objeto = JSON.parse(this.codPerfil);
    console.log(objeto.codPerfil);
    if(objeto.codPerfil === this.notifService.codPerfil){
      console.log(objeto.codPerfil);
      console.log(this.notifService.codPerfil);
      this.condicionParaHabilitarBoton = true;
    }

    if(objeto.codPerfil === this.notifService.codArea){
      console.log(this.notifService.codArea);
      this.condicionParaHabilitarBotonArea = true;
    }

    this.notificacionForm = new FormGroup({
      numeroDeNotificacion: new FormControl(''),
      ano: new FormControl(''),
      fechaDeRecepcion: new FormControl(''),
      ccseOrigen: new FormControl(''),
      monto: new FormControl(''),
      registro: new FormControl(''),
      tipologiaDeInfraccion: new FormControl(''),
      remitente: new FormControl(''),
      fechaDeNotificacion: new FormControl(''),
      estado: new FormControl(''),
      fechaPas: new FormControl(''),
    });


    this.route.queryParams.subscribe(params => {
      this.registro = params['registro'];
      this.ano = params['ano'];

      // Resto del código, puedes usar this.numeroNotificacion y this.ano en este punto
      this.BuscarNotificacion(this.registro, this.ano);
    });
    this.filtrarSeguimiento(0, 0);
  }

  BuscarNotificacion(registro: number, ano: number) {
    const request: SeguimientoRequestModel = {
      registro: registro,
      ano: ano,
      // ... otros campos del modelo según sea necesario
    };
    console.log(request);
    this.notifService.DetalleNotificaciones(request)
      .subscribe(req => {
        if (!req) {
          console.log(req);
          this.alertService.BottonCenter("No se pudo obtener datos del requerimientos buscado", "warning");
          return;
        }
        const { numeroDeNotificacion, ano, fechaDeRecepcion, ccseOrigen, monto, registro, fec_reg, tipologiaDeInfraccion,
          remitente, fechaDeNotificacion, estado } = req.data;
        const fechaRecepcionFormateada = this.formatFecha(fechaDeRecepcion);
        const fechaNotificacionFormateada = this.formatFecha(fechaDeNotificacion);
        console.log(req.data);
        this.notificacionForm.patchValue({
          numeroDeNotificacion,
          ano, fechaDeRecepcion: fechaRecepcionFormateada, ccseOrigen, monto, registro, fec_reg, tipologiaDeInfraccion, remitente, fechaDeNotificacion: fechaNotificacionFormateada, estado
        });
      });
  }

  crearAtencion() {
    this.dialog.open(CreateAtencionComponent, {
      width: '49rem',
      height: '40rem',
    });
  }
  crearSeguimiento() {
    this.dialog.open(CreateSeguimientoComponent, {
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

    
  verDescargo(idSeguimiento: number): void {
    // Puedes abrir el diálogo de edición aquí y pasar el elemento como datos iniciales
    this.dialog.open(ListadoDocumentoComponent, {
      width: '49rem',
      height: '40rem',
      data: { idSeguimiento: idSeguimiento }
    });
  }
  editarSeguimiento() {
    this.dialog.open(CreateSeguimientoComponent, {
      width: '49rem',
      height: '40rem',
    })
  }

  goBack(): void {
    this.router.navigate(['/notificaciones']); // Puedes cambiar '/' a la ruta a la que deseas retroceder
  }
  private crearRequestListaSolicitud(): SeguimientoRequestModel {
    return new SeguimientoRequestModel({
      registro: this.registro,
      ano: this.ano,
    });
  }
  public filtrarSeguimiento(numeroFilas: number = 0, numeroPaginaActual: number = 0) {
    this.currentPage = numeroPaginaActual;
    this.pageSize = numeroFilas;
    const request = this.crearRequestListaSolicitud();
    this.isLoadingResults = true;
    this.notifService.ListarDetalleSeguimiento(request).subscribe({
      next: (response) => this.procesarRespuesta(response),
      error: (error) => console.log(`CargaListaSolicitud.Error ${JSON.stringify(error)}`)
    });
  }

  private procesarRespuesta(response: any): void {
    console.log(response.data);
    if (response.data) {
      let responsedata = response.data as DetalleNotificacion[];
      this.detnotificaciones = responsedata;
      this.detallesSource.data = responsedata; // Asignar los datos a la propiedad data
      
      this.totalRows = responsedata.length;
    } else {
      this.detnotificaciones = [];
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
  editarSerguimiento(elemento: DetalleNotificacion): void {
    console.log(elemento);
    // Puedes abrir el diálogo de edición aquí y pasar el elemento como datos iniciales
    const dialogRef = this.dialog.open(CreateSeguimientoComponent, {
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
}