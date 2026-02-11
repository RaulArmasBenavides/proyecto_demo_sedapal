import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DescargoRequestModel } from 'src/app/core/model/notificaciones/descargorequest.model';
import { NotificacionRequestModel } from 'src/app/core/model/notificaciones/notificacionrequest.model';
import { SeguimientoRequestModel } from 'src/app/core/model/notificaciones/seguimientorequest.model';
import { TrazabilidadRequestModel } from 'src/app/core/model/notificaciones/trazabilidad.model';
import { environment } from 'src/environments/environment';
import { LoginService } from '../auth/login.service';
const base_url = environment.apiURL;
@Injectable({
    providedIn: 'root'
})
export class ArchivoService {

    constructor(private http: HttpClient, private loginService: LoginService) {
        // super(http,`${environment.apiURL}/notificacion/solicitud`);
    }
    guardarDescargoConArchivo(formulario: FormData): Observable<any> {
        // Obtiene el token desde el servicio LoginService
        const authToken = this.loginService.getToken();

        // Configura los encabezados con el token
        const headers = new HttpHeaders({
            'Authorization': `Bearer ${authToken}`
        });
        return this.http.post(base_url + '/archivo/subirArchivo', formulario, { headers });
    }

    descargarArchivo(nombreArchivo: string): Observable<Blob> {
        const url = base_url + '/archivo/descargarArchivo'; // Reemplaza con la ruta correcta para descargar el archivo
        // Obtiene el token desde el servicio LoginService
        const authToken = this.loginService.getToken();

        // Configura los encabezados con el token
        const headers = new HttpHeaders({
            'Authorization': `Bearer ${authToken}`
        });
        const params = new HttpParams()
            .set('nombreArchivo', nombreArchivo || "");

        return this.http.get(url, {
            responseType: 'blob',
            params,
            headers
        });
    }
}