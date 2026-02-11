import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DescargoRequestModel } from 'src/app/core/model/notificaciones/descargorequest.model';
import { NotificacionRequestModel } from 'src/app/core/model/notificaciones/notificacionrequest.model';
import { SeguimientoRequestModel } from 'src/app/core/model/notificaciones/seguimientorequest.model';
import { TrazabilidadRequestModel } from 'src/app/core/model/notificaciones/trazabilidad.model';
import { environment } from 'src/environments/environment';
import { LoginService } from '../auth/login.service';
const base_url=  environment.apiURL;
const codPefil = environment.codPerfCon;
const codArea = environment.codPerfArea;
@Injectable({
  providedIn: 'root'
})

export class NotificacionService   {
  constructor(private http: HttpClient, private loginService: LoginService ) {
    // super(http,`${environment.apiURL}/notificacion/solicitud`);
  }

  private get authToken(): string {
    console.log(this.loginService.getToken());
    return this.loginService.getToken();
  }
  
  private createHeaders(): HttpHeaders {
    console.log('Entrar el headers')
    console.log(this.authToken);
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.authToken}`
    });
  }

  url:string = "";
  codPerfil = codPefil;
  codArea = codArea;
  ListarNotificacion(request: NotificacionRequestModel): Observable<any> {
    const params = new HttpParams()
        .set('NumeroNotificacion', request.NumeroNotificacion ? request.NumeroNotificacion.toString() : "")
        .set('Remitente', request.Remitente ? request.Remitente.toString() : "")
        .set('Estado', request.Estado !== null && request.Estado !== undefined ? request.Estado.toString() : "")
        .set('FechaRecepcionDesde',request.FechaRecepcionDesde )
        .set('FechaRecepcionHasta',request.FechaRecepcionHasta);
        console.log('VER TOKEN GUARDADO');
        console.log(this.authToken);
        const headers = this.createHeaders();
    return this.http.get( base_url + '/getBandejaNotificacion', { params,headers });
   }

   BuscarNotificacion(RegistroNotificacion: number, anio:number):Observable<any>{
    const params = new HttpParams()
    .set('registro', RegistroNotificacion.toString() || "")
    .set('anio', anio.toString() || "");
    console.log('VER TOKEN GUARDADO');
        console.log(this.authToken);
        const headers = this.createHeaders();
    return this.http.get( base_url + '/buscarNotificacion', { params,headers });
    }

    BuscarSeguimiento(RegistroNotificacion: number, anio:number):Observable<any>{
      const params = new HttpParams()
      .set('registro', RegistroNotificacion.toString() || "")
      .set('anio', anio.toString() || "");
      console.log('VER TOKEN GUARDADO');
        console.log(this.authToken);
        const headers = this.createHeaders();
      return this.http.get( base_url + '/buscarSeguimiento', { params,headers });
      }

    DetalleNotificaciones(request: SeguimientoRequestModel): Observable<any> {
      const params = new HttpParams()
        .set('registro', request.registro ? request.registro.toString() : "")
        .set('ano', request.ano ? request.ano.toString() : "");
        console.log('VER TOKEN GUARDADO');
        console.log(this.authToken);
        const headers = this.createHeaders();
      return this.http.get(base_url + '/detalleNotificaciones', { params,headers });
    }
    
    ListarDetalleSeguimiento(request: SeguimientoRequestModel): Observable<any> {
      const params = new HttpParams()
        .set('registro', request.registro ? request.registro.toString() : "")
        .set('ano', request.ano ? request.ano.toString() : "");
        console.log('VER TOKEN GUARDADO');
        console.log(this.authToken);
        const headers = this.createHeaders();
      return this.http.get(base_url + '/detalleSeguimiento', { params,headers });
    }

    ListarEtapa(request: SeguimientoRequestModel): Observable<any> {
      const params = new HttpParams()
        .set('registro', request.registro ? request.registro.toString() : "")
        .set('ano', request.ano ? request.ano.toString() : "");
        console.log('VER TOKEN GUARDADO');
        console.log(this.authToken);
        const headers = this.createHeaders();
      return this.http.get(base_url + '/detalleSeguimiento', { params,headers });
    }

    ListarDescargo(request: DescargoRequestModel): Observable<any> {
      const params = new HttpParams()
        .set('idSeguimiento', request.idSeguimiento ? request.idSeguimiento.toString() : "");
        console.log('VER TOKEN GUARDADO');
        console.log(this.authToken);
        const headers = this.createHeaders();
      return this.http.get(base_url + '/listarDescargo', { params,headers });
    }
    

    ObtenerTrazabilidadPorPlazos(request: TrazabilidadRequestModel): Observable<any> {
      const params = new HttpParams()
        .set('registro', request.registro ? request.registro.toString() : "")
        .set('anio', request.anio ? request.anio.toString() : "")
        .set('codPlazo', request.codPlazo ? request.codPlazo.toString() : "");
        console.log('VER TOKEN GUARDADO');
        console.log(this.authToken);
        const headers = this.createHeaders();
      return this.http.get(base_url + '/obtenerTrazabilidadPorPlazo', { params,headers });
    }
    Exportar(request: NotificacionRequestModel){
      const params = new HttpParams()
      .set('NumeroNotificacion', request.NumeroNotificacion ? request.NumeroNotificacion.toString() : "")
      .set('Remitente', request.Remitente ? request.Remitente.toString() : "")
      .set('Estado', request.Estado !== null && request.Estado !== undefined ? request.Estado.toString() : "")
      .set('FechaRecepcionDesde',request.FechaRecepcionDesde )
      .set('FechaRecepcionHasta',request.FechaRecepcionHasta);
      console.log('VER TOKEN GUARDADO');
        console.log(this.authToken);
        const headers = this.createHeaders();
      return this.http.post(base_url + '/exportarBandNotifica', params, { headers ,responseType: 'blob' });
    }

    ListarCombos(codigo :string){
      const params = new HttpParams()
      .set('tipoCombo', codigo)
      console.log('VER TOKEN GUARDADO');
        console.log(this.authToken);
        const headers = this.createHeaders();
       return this.http.get( base_url + '/administracion/listarCombo', { params,headers });
    }

    ListarCombosPerfil(codigo :string){
      const params = new HttpParams()
      .set('tipoCombo', codigo)
      console.log('VER TOKEN GUARDADO');
        console.log(this.authToken);
        const headers = this.createHeaders();
       return this.http.get( base_url + '/administracion/listarComboConPerfil', { params,headers });
    }
    // ListarCombos(){
    //   const params = new HttpParams()
    //   .set('tipoCombo', 'PROCEDIMIENTO')
    //    return this.http.get( base_url + 'api/listarCombo', { params });
    // }
   CreateNotificacion(formulario: any): Observable<any> {
    console.log('VER TOKEN GUARDADO');
        console.log(this.authToken);
        const headers = this.createHeaders();
    return this.http.post(base_url+ '/guardarNotificacion', formulario,{headers});
   }
 
  CreateSeguimiento(formulario: any): Observable<any> {
    console.log('VER TOKEN GUARDADO');
        console.log(this.authToken);
        const headers = this.createHeaders();
    return this.http.post(base_url + '/guardarSeguimiento', formulario,{headers});
  }
 
  CreateAtencion(formulario: any): Observable<any> {
    console.log('VER TOKEN GUARDADO');
        console.log(this.authToken);
        const headers = this.createHeaders();
    return this.http.post(base_url + '/guardarAtencion', formulario,{headers});
  }

  CreateDescargo(formulario: any): Observable<any> {
    // Asegúrate de que `formulario` es un objeto JSON antes de enviarlo
    //const headers = new HttpHeaders({ 'Content-Type': 'multipart/form-data' });
    console.log(formulario);
    //console.log(headers);
    console.log(formulario);
    console.log('VER TOKEN GUARDADO');
        console.log(this.authToken);
        const headers = this.createHeaders();
    // Asegúrate de que el servidor pueda manejar la solicitud de tipo POST
    return this.http.post(base_url + '/guardarDescargo', formulario,{headers});
  }
  
}