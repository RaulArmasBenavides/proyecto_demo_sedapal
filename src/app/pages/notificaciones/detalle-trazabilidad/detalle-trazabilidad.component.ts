import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { NotificacionService } from 'src/app/services/notificaciones/notificacion.service';
import { MatDialog, MatTableDataSource } from '@angular/material';
import { DetalleNotificacion } from 'src/app/core/model/notificaciones/detalle-notificacion.model';
import { SeguimientoRequestModel } from 'src/app/core/model/notificaciones/seguimientorequest.model';
import { TrazabilidadRequestModel } from 'src/app/core/model/notificaciones/trazabilidad.model';
import { AlertHelper } from 'src/app/core/utils/alert.helper';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
interface EtapaProceso {
  id: number;
  title: string;
  completed: boolean;
  icon: string;
  codPlazo: string;
  estadoEtapa: boolean;
}

@Component({
  selector: 'app-detalle-trazabilidad',
  templateUrl: './detalle-trazabilidad.component.html',
  styleUrls: ['./detalle-trazabilidad.component.css']
})
export class DetalleTrazabilidadComponent implements OnInit {
  detnotificaciones: DetalleNotificacion[] = [];
  detallNotificaciones: DetalleNotificacion[] = [];
  public detallesSource = new MatTableDataSource<DetalleNotificacion>([]);
  currentPage: number = 0;
  pageSize: number = 5;
  displayedColumns: string[] = ['nroPas', 'procedimiento', 'fechaPas', 'fechaRecepcion', 'fechaVencimiento', 'estado'];
  registro: number;
  ano: number;
  isLoadingResults = false;
  totalRows: number = 0;
  codPlazo: string;
  notificacionForm: FormGroup;
  estadoEtapa: boolean = false;
  steps: EtapaProceso[] = [
    { id: 1, title: 'Notificación Preventiva', completed: true, icon: 'bi-file-earmark-check', codPlazo: 'PLZ0', estadoEtapa: false },
    { id: 2, title: 'Informe Final de Instrucción', completed: false, icon: 'bi-file-earmark-bar-graph', codPlazo: 'PLZ2', estadoEtapa: false },
    { id: 3, title: 'Resolución de Sanción', completed: false, icon: 'bi-file-earmark-ruled', codPlazo: 'PLZ3', estadoEtapa: false },
    { id: 4, title: 'Resolución Gerencial', completed: false, icon: 'bi-file-earmark-check', codPlazo: 'PLZ6', estadoEtapa: false }
  ];
  constructor(
    private router: Router,
    private notifService: NotificacionService,
    private route: ActivatedRoute,
    private alertService: AlertHelper) { }

  ngOnInit(): void {
    this.notificacionForm = new FormGroup({
      monto: new FormControl(''),
      tipologiaDeInfraccion: new FormControl(''),
      remitente: new FormControl(''),
    });
    this.route.queryParams.subscribe(params => {
      this.registro = params['registro'];
      this.ano = params['ano'];

      // Resto del código, puedes usar this.numeroNotificacion y this.ano en este punto
      this.BuscarNotificacion(this.registro, this.ano);
    });
    console.log("Ver seguimiento");
    this.filtrarSeguimientoInicial(0, 0);
  }

  

  currentStep: EtapaProceso = this.steps[0];

  selectStep(step: EtapaProceso) {
    if(!step.estadoEtapa){
      this.currentStep = step;
      this.filtrarSeguimiento(this.pageSize, this.currentPage);
    }
      
    // Additional logic to handle step selection
  }

  private crearRequestListaSolicitud(): TrazabilidadRequestModel {
    console.log(this.currentStep.codPlazo);
    console.log(this.ano);
    return new TrazabilidadRequestModel({
      registro: this.registro,
      anio: this.ano,
      codPlazo: this.currentStep.codPlazo,
    });
  }

  private crearRequestListaSolicitudInicial(): TrazabilidadRequestModel {
    console.log(this.currentStep.codPlazo);
    console.log(this.ano);
    return new TrazabilidadRequestModel({
      registro: this.registro,
      anio: this.ano,
    });
  }
  public filtrarSeguimiento(numeroFilas: number = 0, numeroPaginaActual: number = 0) {
    this.currentPage = numeroPaginaActual;
    this.pageSize = numeroFilas;
    const request = this.crearRequestListaSolicitud();
    this.isLoadingResults = true;
    this.notifService.ObtenerTrazabilidadPorPlazos(request).subscribe({
      next: (response) => this.procesarRespuesta(response),
      error: (error) => console.log(`CargaListaSolicitud.Error ${JSON.stringify(error)}`)
    });
  }

  public filtrarSeguimientoInicial(numeroFilas: number = 0, numeroPaginaActual: number = 0) {
    this.currentPage = numeroPaginaActual;
    this.pageSize = numeroFilas;
    const request = this.crearRequestListaSolicitudInicial();
    this.isLoadingResults = true;
    this.notifService.ObtenerTrazabilidadPorPlazos(request).subscribe({
      next: (response) => this.procesarRespuestaInicial(response),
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
  private procesarRespuestaInicial(response: any): void {
    console.log(response.data);
    if (response.data) {
      let stepNuevo: string[] = ['PLZ0','PLZ2','PLZ3','PLZ6'];
      let responsedata = response.data as DetalleNotificacion[];
      let responsedata1: DetalleNotificacion[] = [];
      
      this.validaEtapa(responsedata);
      this.detnotificaciones = responsedata;
      const detnotif = this.detnotificaciones.filter(x => stepNuevo.includes(x.codPlazo)).sort((a,b)=> a.codPlazo.localeCompare(b.codPlazo));
      const step = detnotif[0].codPlazo;
      const stepSeleccion = this.steps.filter(item => item.codPlazo.includes(step));
      console.log(detnotif[0]);
      responsedata1.push(detnotif[0]);
      this.detallesSource.data = responsedata1; // Asignar los datos a la propiedad data
      this.totalRows = responsedata1.length;
      this.selectStep(this.steps[stepSeleccion[0].id - 1]);
    } else {
      this.detnotificaciones = [];
      this.totalRows = 0;
    }
  }

  validaEtapa(response: DetalleNotificacion[]) {
    console.log(this.steps);
    const steplocal = this.steps;
    this.steps.forEach(function (obj){
      console.log(obj.codPlazo);
//      console.log("response: "+response.toString());
      obj.estadoEtapa = !response.some(x=> x.codPlazo == obj.codPlazo);
      console.log(obj.estadoEtapa);
    });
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
        const { monto, tipologiaDeInfraccion, remitente } = req.data;

        console.log(req.data);
        this.notificacionForm.patchValue({
          monto, tipologiaDeInfraccion, remitente
        });
      });
  }
  goBack(): void {
    this.router.navigate(['/notificaciones']); // Puedes cambiar '/' a la ruta a la que deseas retroceder
  }
}
