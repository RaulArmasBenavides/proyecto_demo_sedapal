import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Arbitraje } from 'src/app/core/model/arbitrajes/arbitraje.model';
import { ArbitrajeRequestModel } from 'src/app/core/model/arbitrajes/arbitrajerequest.model';
import { DetalleArbitrajeRequestModel } from 'src/app/core/model/arbitrajes/detalleArbitrajeRequest.model';
import { SeguimientoArbRequestModel } from 'src/app/core/model/arbitrajes/seguimientoarbrequest.model';
import { ConciliacionRequestModel } from 'src/app/core/model/conciliacion/conciliacionrequest.model';
import { environment } from 'src/environments/environment';
import { LoginService } from '../auth/login.service';
const base_url=  environment.apiURL;
const codPefil = environment.codPerfCon;
@Injectable({
  providedIn: 'root'
})

export class ArbitrajeService {

  constructor(private http: HttpClient, private loginService: LoginService) { }
  private get authToken(): string {
    return this.loginService.getToken();
  }

  private createHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.authToken}`
    });
  }
  url:string ="";
  codPerfil = codPefil;
  ListarArbitrajes(request: ArbitrajeRequestModel): Observable<any> {
    const params = new HttpParams()
         .set('numExpedienteLaboral', request.numExpedienteLaboral ? request.numExpedienteLaboral.toString() : "")
         .set('contratista', request.contratista ? request.contratista.toString() : "")
         .set('fechaSolicitudDesde', request.fechaSolicitudDesde ? request.fechaSolicitudDesde.toString() : "")
         .set('fechaSolicitudHasta', request.fechaSolicitudHasta ? request.fechaSolicitudHasta.toString() : "")
         .set('nroContrato', request.nroContrato ? request.nroContrato.toString() : "")
         .set('estado', request.estado !== null && request.estado !== undefined ? request.estado.toString() : "");
         const headers = this.createHeaders();
    return this.http.get( base_url+'/arbitraje/getListadoSolicitudArbitraje', { params, headers });
   }
  //  api/arbitraje/getListadoSolicitudArbitraje?numExpedienteLaboral=1234&contratista=&fechaSolicitudDesde=fechaSolicitudHasta=&nroContrato=&montoCuantia=
  ListarEtapa(request: DetalleArbitrajeRequestModel): Observable<any> {
    const params = new HttpParams()
        .set('registro', request.registro ? request.registro.toString(): "")
        .set('anio', request.anio ? request.anio.toString(): "");
        const headers = this.createHeaders();
    return this.http.get(base_url + '/arbitraje/listadoEtapas', { params, headers });
   }
  DetalleArbitraje(request: DetalleArbitrajeRequestModel): Observable<any> {
    const params = new HttpParams()
      .set('registro', request.registro ? request.registro.toString() : "")
      .set('ano', request.anio ? request.anio.toString() : "");
      const headers = this.createHeaders();
    return this.http.get(base_url + '/arbitraje/verDetalleSolicitudArbitraje', { params, headers });
  }

   ListarDetalleArbitraje(request: SeguimientoArbRequestModel): Observable<any> {
    const params = new HttpParams()
        .set('registro', request.registro ? request.registro : "")
        .set('ano', request.anio ? request.anio:"");
        const headers = this.createHeaders();
    return this.http.get(base_url + '/verDetalleSolicitudArbitraje', { params, headers });
   }

   Exportar(request: ArbitrajeRequestModel){
    const params = new HttpParams()
    .set('numExpedienteLaboral', request.numExpedienteLaboral ? request.numExpedienteLaboral.toString() : "")
    .set('contratista', request.contratista ? request.contratista.toString() : "")
    .set('fechaSolicitudDesde', request.fechaSolicitudDesde ? request.fechaSolicitudDesde.toString() : "")
    .set('fechaSolicitudHasta', request.fechaSolicitudHasta ? request.fechaSolicitudHasta.toString() : "")
    .set('nroContrato', request.nroContrato ? request.nroContrato.toString() : "")
    .set('estado', request.estado !== null && request.estado !== undefined ? request.estado.toString() : "");
    const headers = this.createHeaders();
    return this.http.post(base_url + '/arbitraje/exportarListArbitraje', params, { headers, responseType: 'blob' });
  }
  crearArbitraje(formulario: any): Observable<any> {
    const headers = this.createHeaders();
    return this.http.post(base_url + '/arbitraje/guardarSolicitudArbitraje',formulario,{headers});
  }

  crearEtapa(formulario: any): Observable<any> {
    const headers = this.createHeaders();
    return this.http.post(base_url + '/arbitraje/guardarEtapaArbitraje',formulario,{headers});
  }
  BuscarArbitraje(RegistroNotificacion: number, anio:number):Observable<any>{
    const params = new HttpParams()
    .set('registro', RegistroNotificacion.toString() || "")
    .set('anio', anio.toString() || "");
    const headers = this.createHeaders();
    return this.http.get( base_url + '/arbitraje/buscarArbitraje', { params, headers });
    }
}
