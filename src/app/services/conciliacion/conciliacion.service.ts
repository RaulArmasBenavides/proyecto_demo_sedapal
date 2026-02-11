import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ActaRequestModel } from 'src/app/core/model/conciliacion/actarequest.model';
import { AudienciaRequestModel } from 'src/app/core/model/conciliacion/audienciarequest.model';
import { Conciliacion } from 'src/app/core/model/conciliacion/conciliacion.model';
import { ConciliacionRequestModel } from 'src/app/core/model/conciliacion/conciliacionrequest.model';
import { SeguimientoConRequestModel } from 'src/app/core/model/conciliacion/seguimientoconrequest.model';
import { SesionRequestModel } from 'src/app/core/model/conciliacion/sesionrequest.model';
import { environment } from 'src/environments/environment';
import { LoginService } from '../auth/login.service';
const base_url = environment.apiURL;
const codPefil = environment.codPerfCon;
@Injectable({
  providedIn: 'root'
})

export class ConciliacionService {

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
  url: string = "";
  codPerfil = codPefil;
  ListarConciliaciones(request: ConciliacionRequestModel): Observable<any> {
    const params = new HttpParams()
      .set('nroConciliacion', request.nroConciliacion ? request.nroConciliacion.toString() : "")
      .set('solicitante', request.solicitante ? request.solicitante.toString() : "")
      .set('estado', request.estado !== null && request.estado !== undefined ? request.estado.toString() : "")
      .set('fechaIngresoDesde', request.fechaIngresoDesde)
      .set('fechaIngresoHasta', request.fechaIngresoHasta);
    const headers = this.createHeaders();
    return this.http.get(base_url + '/conciliacion/getListadoSolicitudConciliacion', { params, headers });
  }

  Exportar(request: ConciliacionRequestModel) {
    const params = new HttpParams()
      .set('numeroExpediente', request.nroConciliacion ? request.nroConciliacion.toString() : "")
      .set('solicitante', request.solicitante ? request.solicitante.toString() : "")
      .set('estado', request.estado !== null && request.estado !== undefined ? request.estado.toString() : "");
      const headers = this.createHeaders();
    return this.http.post(base_url + '/conciliacion/exportarListConciliacion', params, { headers, responseType: 'blob' });
  }

  ListarDetalleConciliacion(request: SeguimientoConRequestModel): Observable<any> {
    const params = new HttpParams()
      .set('registro', request.registro ? request.registro : "")
      .set('ano', request.anio ? request.anio : "");
    const headers = this.createHeaders();
    return this.http.get(base_url + '/conciliacion/verDetalleConciliacion', { params, headers });
  }

  ListarAudiencias(request: AudienciaRequestModel): Observable<any> {
    const params = new HttpParams()
      .set('registro', request.registro ? request.registro.toString() : "")
      .set('ano', request.ano ? request.ano.toString() : "");
    const headers = this.createHeaders();
    return this.http.get(base_url + '/conciliacion/verAudienciasConciliacion', { params, headers });
  }

  ListarActas(request: ActaRequestModel): Observable<any> {
    const params = new HttpParams()
      .set('registro', request.registro ? request.registro.toString() : "")
      .set('ano', request.ano ? request.ano.toString() : "");
    const headers = this.createHeaders();
    return this.http.get(base_url + '/conciliacion/verActasConciliacion', { params, headers });
  }

  ListarSesiones(request: SesionRequestModel): Observable<any> {
    const params = new HttpParams()
      .set('registro', request.registro ? request.registro.toString() : "")
      .set('anio', request.anio ? request.anio.toString() : "");
    const headers = this.createHeaders();
    return this.http.get(base_url + '/conciliacion/listarSesiones', { params, headers });
  }
  ListarCombos(codigo: string) {
    const params = new HttpParams()
      .set('tipoCombo', codigo)
    const headers = this.createHeaders();
    return this.http.get(base_url + '/administracion/listarCombo', { params, headers });
  }
  BuscarConciliacion(RegistroNotificacion: number, anio: number): Observable<any> {
    const params = new HttpParams()
      .set('registro', RegistroNotificacion.toString() || "")
      .set('anio', anio.toString() || "");
    const headers = this.createHeaders();
    return this.http.get(base_url + '/conciliacion/buscarConciliacion', { params, headers });
  }

  BuscarAudiencia(tipoAudiencia: string, RegistroNotificacion: number, anio: number): Observable<any> {
    const params = new HttpParams()
      .set('tipoAudiencia', tipoAudiencia.toString() || "")
      .set('registro', RegistroNotificacion.toString() || "")
      .set('anio', anio.toString() || "");
    const headers = this.createHeaders();
    return this.http.get(base_url + '/conciliacion/buscarAudienciaConciliacion', { params, headers });
  }
  CargarAudiencia(RegistroNotificacion: number, anio: number, idAudienciaConciliacion: number): Observable<any> {
    const params = new HttpParams()
      .set('registro', RegistroNotificacion.toString() || "")
      .set('anio', anio.toString() || "")
      .set('idAudienciaConciliacion', idAudienciaConciliacion.toString() || "");
    const headers = this.createHeaders();
    return this.http.get(base_url + '/conciliacion/consultarAudiencia', { params, headers });
  }
  CreateConciliacion(formulario: Conciliacion): Observable<any> {
    const headers = this.createHeaders();
    return this.http.post(base_url + '/conciliacion/guardarConciliacion', formulario, { headers });
  }
  CreateActa(formulario: any): Observable<any> {
    const headers = this.createHeaders();
    return this.http.post(base_url + '/conciliacion/guardarActaConciliacion', formulario, { headers });
  }

  CreateAudiencia(formulario: any): Observable<any> {
    const headers = this.createHeaders();
    return this.http.post(base_url + '/conciliacion/guardarAudienciaConciliacion  ', formulario, { headers });
  }
  CreateSesion(formulario: any): Observable<any> {
    const headers = this.createHeaders();
    return this.http.post(base_url + '/conciliacion/guardarSesiones', formulario, { headers });
  }

}